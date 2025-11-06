import React, { useState } from 'react';

const ProductCard = ({ product, onAdd, onClick }) => {
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e) => {
    e.stopPropagation(); // Prevent card click
    setAdding(true);
    await onAdd(product.id);
    setAdding(false);
  };

  return (
    <div 
      onClick={() => onClick(product)}
      className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group border border-gray-100"
    >
      {/* Image Container with Zoom Effect */}
      <div className="relative h-72 overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/500x500?text=Product';
          }}
        />
        
        {/* Rating Badge */}
        {product.rating && (
          <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
            ⭐ {product.rating}/5
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
          {product.name}
        </h3>
        
        {/* Price & Rating */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-2xl font-black text-black">
              ₹{product.price.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Add Button */}
        <button
          onClick={handleAddToCart}
          disabled={adding}
          className="w-full bg-black text-white px-5 py-3 rounded-full hover:bg-gray-800 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold"
        >
          {adding ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Adding...
            </>
          ) : (
            <>
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
