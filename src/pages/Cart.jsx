import React from 'react';
import { useCart } from '../context/CartContext.jsx';
import CartItem from '../components/CartItem.jsx';
import { Link } from 'react-router-dom';
import { FaShoppingBag, FaArrowLeft, FaCreditCard, FaSmile } from 'react-icons/fa';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-6 lg:py-8">
      <div className="container mx-auto px-3 sm:px-4">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="p-2 sm:p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl shadow-lg">
              <FaShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent">
              Shopping Cart
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
            Review your items and proceed to checkout
          </p>
        </div>

        {cart.length === 0 ? (
          /* Empty Cart State */
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-xl border border-gray-100 p-6 sm:p-8 lg:p-12 text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 lg:mb-8">
                <FaSmile className="w-8 h-8 sm:w-10 sm:h-10 lg:w-16 lg:h-16 text-blue-400" />
              </div>
              
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-2 sm:mb-3 lg:mb-4">
                Your cart is empty
              </h3>
              
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg mb-4 sm:mb-6 lg:mb-8 max-w-md mx-auto">
                Looks like you haven't added any items to your cart yet. Start shopping to discover amazing products!
              </p>

              <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center">
                <Link 
                  to="/" 
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg sm:rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
                >
                  <FaShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                  Start Shopping
                </Link>
                
                <Link 
                  to="/" 
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 border border-gray-300 text-gray-700 rounded-lg sm:rounded-xl hover:border-blue-500 hover:text-blue-600 transition-all duration-300 font-semibold hover:bg-blue-50 text-sm sm:text-base"
                >
                  <FaArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Cart with Items */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-lg border border-gray-100 p-4 sm:p-5 lg:p-6">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">
                    Cart Items ({totalItems})
                  </h2>
                  <span className="px-2 sm:px-3 lg:px-4 py-1 sm:py-2 bg-blue-100 text-blue-800 rounded-full font-semibold text-xs sm:text-sm">
                    {cart.length} {cart.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  {cart.map(item => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onRemove={removeFromCart}
                      onQtyChange={(id, qty) => updateQuantity(id, qty)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-lg border border-gray-100 p-4 sm:p-5 lg:p-6 sticky top-4 sm:top-6 lg:top-8">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                  Order Summary
                </h3>

                {/* Summary Details */}
                <div className="space-y-2 sm:space-y-3 lg:space-y-4 mb-4 sm:mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Items ({totalItems})</span>
                    <span className="font-semibold text-gray-800 text-sm sm:text-base">${totalPrice.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Shipping</span>
                    <span className="font-semibold text-green-600 text-sm sm:text-base">FREE</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Tax</span>
                    <span className="font-semibold text-gray-800 text-sm sm:text-base">${(totalPrice * 0.1).toFixed(2)}</span>
                  </div>

                  <div className="border-t border-gray-200 pt-3 sm:pt-4 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-base sm:text-lg font-bold text-gray-800">Total</span>
                      <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        ${(totalPrice * 1.1).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 text-right mt-1">
                      including tax
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 sm:space-y-4">
                  <Link 
                    to="/checkout" 
                    className="w-full inline-flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-5 lg:px-6 py-2 sm:py-3 lg:py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg sm:rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
                  >
                    <FaCreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                    Proceed to Checkout
                  </Link>
                  
                  <Link 
                    to="/" 
                    className="w-full inline-flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-5 lg:px-6 py-2 sm:py-3 lg:py-4 border border-gray-300 text-gray-700 rounded-lg sm:rounded-xl hover:border-blue-500 hover:text-blue-600 transition-all duration-300 font-semibold hover:bg-blue-50 text-sm sm:text-base"
                  >
                    <FaArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                    Continue Shopping
                  </Link>
                </div>

                {/* Additional Info */}
                <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-blue-50 rounded-lg sm:rounded-xl border border-blue-200">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-blue-800 font-medium">
                        Free shipping on orders over $50
                      </p>
                      <p className="text-xs text-blue-600 mt-0.5 sm:mt-1">
                        Your order qualifies for free shipping!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}