import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import CheckoutModal from '../components/CheckoutModal';
import ReceiptModal from '../components/ReceiptModal';

const CartPage = () => {
  const { cart, total, loading, itemCount, updateQty, removeFromCart, checkout } = useCart();
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [checkoutError, setCheckoutError] = useState(null);

  const handleUpdateQty = async (id, newQty) => {
    await updateQty(id, newQty);
  };

  const handleRemove = async (id) => {
    await removeFromCart(id);
  };

  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }
    setShowCheckoutModal(true);
    setCheckoutError(null);
  };

  const handleCheckoutSubmit = async (name, email) => {
    const result = await checkout(name, email);
    
    if (result.success) {
      setReceipt(result.receipt);
      setShowCheckoutModal(false);
      setShowReceiptModal(true);
    } else {
      setCheckoutError(result.error);
      alert(result.error || 'Checkout failed. Please try again.');
    }
    
    return result;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-3xl md:text-4xl font-black tracking-tight">
              YUQI.CO
            </Link>
            <Link
              to="/"
              className="bg-gray-100 text-black px-6 py-3 rounded-full hover:bg-gray-200 transition-colors font-semibold"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-black mb-2">YOUR CART</h1>
        <p className="text-gray-600 mb-8">
          {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
        </p>

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="spinner"></div>
          </div>
        )}

        {!loading && cart.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">
              Add some products to get started!
            </p>
            <Link
              to="/"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
            >
              Browse Products
            </Link>
          </div>
        )}

        {!loading && cart.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Cart Items
              </h2>
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdate={handleUpdateQty}
                  onRemove={handleRemove}
                />
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Order Summary
                </h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({itemCount} items)</span>
                    <span>₹{total}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-gray-800">Total</span>
                      <span className="text-3xl font-bold text-primary">
                        ₹{total}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCheckoutClick}
                  disabled={cart.length === 0}
                  className="w-full bg-black text-white py-4 rounded-full hover:bg-gray-800 transition-colors font-bold text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Proceed to Checkout
                </button>

                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 text-center">
                    🔒 Secure checkout guaranteed
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <CheckoutModal
        isOpen={showCheckoutModal}
        onClose={() => setShowCheckoutModal(false)}
        onSubmit={handleCheckoutSubmit}
        total={total}
      />

      <ReceiptModal
        isOpen={showReceiptModal}
        onClose={() => setShowReceiptModal(false)}
        receipt={receipt}
      />
    </div>
  );
};

export default CartPage;
