import React from 'react';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';

export default function CartItem({ item, onRemove, onQtyChange }) {
  const subtotal = (item.price * item.qty).toFixed(2);

  return (
    <div className="group bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg hover:shadow-lg sm:hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 overflow-hidden">
      <div className="flex items-center p-3 sm:p-4 md:p-6">
        {/* Product Image */}
        <div className="relative flex-shrink-0">
          <img 
            src={item.image} 
            alt={item.title} 
            className="w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 object-contain rounded-lg sm:rounded-xl bg-gray-50 p-1 sm:p-2 group-hover:scale-105 transition-transform duration-300"
          />
          {/* Quantity indicator on image */}
          <div className="absolute -top-1 -right-1 xs:-top-2 xs:-right-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-[10px] xs:text-xs font-bold rounded-full h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 flex items-center justify-center border border-white xs:border-2 shadow-sm sm:shadow-md">
            {item.qty}
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-grow ml-3 xs:ml-4 sm:ml-6">
          {/* Title and Price Row */}
          <div className="flex items-start justify-between mb-2 xs:mb-3">
            <h3 className="text-sm xs:text-base sm:text-lg font-medium xs:font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200 leading-tight pr-2">
              {item.title}
            </h3>
            <div className="text-right ml-2 min-w-[80px] xs:min-w-[100px]">
              <p className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-900">${subtotal}</p>
              <p className="text-xs xs:text-sm text-gray-500">${item.price} each</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 xs:gap-0">
            {/* Quantity Controls */}
            <div className="flex items-center space-x-2 xs:space-x-3">
              <div className="flex items-center bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200 overflow-hidden">
                <button 
                  onClick={() => onQtyChange(item.id, item.qty - 1)}
                  className="p-1.5 xs:p-2 sm:p-3 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                  disabled={item.qty <= 1}
                >
                  <FaMinus className="w-2 h-2 xs:w-3 xs:h-3" />
                </button>
                
                <span className="px-2 xs:px-3 sm:px-4 py-1 xs:py-2 text-sm xs:text-base sm:text-lg font-semibold text-gray-900 min-w-8 xs:min-w-10 sm:min-w-12 text-center bg-white mx-0.5 xs:mx-1 rounded border xs:rounded-lg border-gray-200">
                  {item.qty}
                </span>
                
                <button 
                  onClick={() => onQtyChange(item.id, item.qty + 1)}
                  className="p-1.5 xs:p-2 sm:p-3 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200"
                >
                  <FaPlus className="w-2 h-2 xs:w-3 xs:h-3" />
                </button>
              </div>

              {/* Remove Button */}
              <button 
                onClick={() => onRemove(item.id)}
                className="flex items-center gap-1 xs:gap-2 px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 text-red-600 hover:bg-red-50 rounded-lg sm:rounded-xl transition-all duration-200 group/remove font-medium text-xs xs:text-sm"
              >
                <FaTrash className="w-3 h-3 xs:w-4 xs:h-4 group-hover/remove:scale-110 transition-transform duration-200" />
                <span className="hidden xs:inline">Remove</span>
              </button>
            </div>

            {/* Mobile Subtotal */}
            <div className="xs:hidden text-right">
              <p className="text-sm font-bold text-gray-900">${subtotal}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar Effect */}
      <div className="h-0.5 sm:h-1 bg-gradient-to-r from-blue-500 to-purple-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </div>
  ); 
}