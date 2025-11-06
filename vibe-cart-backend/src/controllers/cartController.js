const { CartItem, Product } = require('../db');

/**
 * Helper to format cart items and total
 */
async function getCartPayload() {
  const itemsRaw = await CartItem.findAll({
    include: [{ model: Product }],
    order: [['id', 'ASC']],
  });

  const items = itemsRaw.map((ci) => {
    const price = parseFloat(ci.Product.price);
    const qty = ci.quantity;
    const subtotal = Number((price * qty).toFixed(2));
    return {
      id: ci.id,
      productId: ci.productId,
      name: ci.Product.name,
      price: Number(price.toFixed(2)),
      qty,
      subtotal,
    };
  });

  const totalNumber = items.reduce((sum, it) => sum + it.subtotal, 0);
  const total = totalNumber.toFixed(2); // string per requirements

  return { items, total };
}

async function addToCart(req, res, next) {
  try {
    const { productId, qty } = req.body;
    const quantityToAdd = Number.isInteger(qty) && qty > 0 ? qty : 1;

    if (!productId || typeof productId !== 'number') {
      return res.status(400).json({ error: 'productId (number) is required' });
    }

    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if cart item for this product already exists
    let cartItem = await CartItem.findOne({ where: { productId } });
    if (cartItem) {
      cartItem.quantity = cartItem.quantity + quantityToAdd;
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({ productId, quantity: quantityToAdd });
    }

    const payload = await getCartPayload();
    res.json(payload);
  } catch (err) {
    next(err);
  }
}

async function updateCartItem(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { quantity } = req.body;

    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Invalid cart item id' });
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: 'Quantity must be a positive integer' });
    }

    const cartItem = await CartItem.findByPk(id);
    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    cartItem.quantity = quantity;
    await cartItem.save();

    const payload = await getCartPayload();
    res.json(payload);
  } catch (err) {
    next(err);
  }
}

async function deleteCartItem(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Invalid cart item id' });
    }

    const found = await CartItem.findByPk(id);
    if (!found) {
      // If item not found, return current cart (idempotent)
      const payload = await getCartPayload();
      return res.json(payload);
    }

    await found.destroy();

    const payload = await getCartPayload();
    res.json(payload);
  } catch (err) {
    next(err);
  }
}

async function getCart(req, res, next) {
  try {
    const payload = await getCartPayload();
    res.json(payload);
  } catch (err) {
    next(err);
  }
}

async function checkout(req, res, next) {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'name and email are required' });
    }

    const payload = await getCartPayload();

    if (!payload.items || payload.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const timestamp = new Date();
    const receiptId = 'REC' + timestamp.getTime();

    const receipt = {
      receiptId,
      name,
      email,
      items: payload.items,
      total: payload.total,
      timestamp: timestamp.toISOString(),
    };

    // Clear cart
    await CartItem.destroy({ where: {} });

    res.json(receipt);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  addToCart,
  updateCartItem,
  deleteCartItem,
  getCart,
  checkout,
};
