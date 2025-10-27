import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext"; 
import { FaHeart, FaRegHeart, FaShoppingCart, FaStar } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="group bg-white rounded-lg sm:rounded-xl md:rounded-2xl shadow-md sm:shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200">
      {/* Image Container with Wishlist Button */}
      <div className="relative overflow-hidden">
        <Link to={`/products/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-32 xs:h-36 sm:h-40 md:h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300" 
          />
        </Link>
        
        {/* Wishlist Button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-1.5 right-1.5 xs:top-2 xs:right-2 sm:top-2.5 sm:right-2.5 p-1 xs:p-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white hover:scale-110 transition-all duration-200"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isWishlisted ? (
            <FaHeart className="text-red-500 text-xs xs:text-sm sm:text-base" />
          ) : (
            <FaRegHeart className="text-gray-500 text-xs xs:text-sm sm:text-base hover:text-red-400" />
          )}
        </button>

        {/* Rating Badge */}
        <div className="absolute bottom-1.5 left-1.5 xs:bottom-2 xs:left-2 flex items-center gap-0.5 xs:gap-1 bg-black/70 text-white px-1 xs:px-1.5 py-0.5 rounded-full text-[10px] xs:text-xs sm:text-sm backdrop-blur-sm">
          <FaStar className="text-yellow-400 text-[10px] xs:text-xs sm:text-sm" />
          <span>4.5</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-2 xs:p-3 sm:p-4 md:p-5">
        <Link to={`/products/${product.id}`}>
          <h2 className="text-xs xs:text-sm sm:text-base font-medium xs:font-semibold text-gray-900 mb-1 xs:mb-1.5 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200 leading-tight min-h-[2rem] xs:min-h-[2.5rem]">
            {product.title}
          </h2>
        </Link>
        
        <div className="flex items-center justify-between mb-2 xs:mb-3">
          <p className="text-sm xs:text-base sm:text-lg md:text-xl font-bold text-gray-900">${product.price}</p>
          <span className="text-[10px] xs:text-xs sm:text-sm text-gray-500 line-through">${(product.price * 1.2).toFixed(2)}</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => addToCart(product)}
          className="w-full flex items-center justify-center gap-1.5 xs:gap-2 bg-gradient-to-r from-gray-800 to-black text-white px-2 xs:px-3 py-1.5 xs:py-2 rounded-md xs:rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-300 shadow-sm xs:shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] font-medium text-xs xs:text-sm"
        >
          <FaShoppingCart className="text-xs xs:text-sm" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;