const { Product } = require('../db');

async function getProducts(req, res, next) {
  try {
    const products = await Product.findAll({
      attributes: ['id', 'name', 'price', 'image', 'description', 'category', 'rating'],
      order: [['id', 'ASC']],
    });

    // Ensure price is a number with two decimals
    const formatted = products.map((p) => ({
      id: p.id,
      name: p.name,
      price: Number(parseFloat(p.price).toFixed(2)),
      image: p.image,
      description: p.description,
      category: p.category,
      rating: p.rating ? Number(parseFloat(p.rating).toFixed(1)) : 4.5,
    }));

    res.json(formatted);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getProducts,
};
