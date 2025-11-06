import React from 'react';

const CartItem = ({ item, onUpdate, onRemove }) => {
  const handleDecrease = () => {
    if (item.qty > 1) {
      onUpdate(item.id, item.qty - 1);
    }
  };

  const handleIncrease = () => {
    onUpdate(item.id, item.qty + 1);
  };

  const handleRemove = () => {
    onRemove(item.id);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4 hover:shadow-lg transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Product Icon */}
        <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-3xl">🛍️</span>
        </div>

        {/* Product Info */}
        <div className="flex-grow">
          <h3 className="text-lg font-semibold text-gray-800 mb-1">
            {item.name}
          </h3>
          <p className="text-gray-600">
            ₹{item.price.toFixed(2)} each
          </p>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleDecrease}
            disabled={item.qty <= 1}
            className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed flex items-center justify-center font-bold text-gray-700 transition-colors"
          >
            −
          </button>
          <span className="w-12 text-center font-semibold text-gray-800">
            {item.qty}
          </span>
          <button
            onClick={handleIncrease}
            className="w-8 h-8 rounded-full bg-primary hover:bg-blue-600 text-white flex items-center justify-center font-bold transition-colors"
          >
            +
          </button>
        </div>

        {/* Subtotal */}
        <div className="text-right sm:w-24">
          <p className="text-sm text-gray-600">Subtotal</p>
          <p className="text-xl font-bold text-gray-800">
            ₹{item.subtotal.toFixed(2)}
          </p>
        </div>

        {/* Remove Button */}
        <button
          onClick={handleRemove}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors self-start sm:self-center"
          title="Remove item"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CartItem;
