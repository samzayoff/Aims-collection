import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { FaCreditCard, FaShippingFast, FaUser, FaEnvelope, FaMapMarkerAlt, FaCity, FaMapPin, FaLock, FaCheckCircle, FaMoneyBillWave, FaTruck } from 'react-icons/fa';

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    address: '', 
    city: '', 
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!form.name || !form.email || !form.address) {
      alert('Please fill all required fields');
      return;
    }

    // For card payments, validate card details
    if (paymentMethod === 'card' && (!form.cardNumber || !form.expiry || !form.cvv)) {
      alert('Please fill all card details');
      return;
    }

    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      alert(`Order placed successfully! ${paymentMethod === 'cod' ? 'You will pay when your order arrives.' : 'Payment processed successfully.'}`);
      clearCart();
      setIsProcessing(false);
      navigate('/');
    }, 2000);
  };

  const subtotal = totalPrice;
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-4 sm:py-6 lg:py-8">
      <div className="container mx-auto px-3 sm:px-4">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="p-2 sm:p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl sm:rounded-2xl shadow-lg">
              <FaCreditCard className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text text-transparent">
              Checkout
            </h1>
          </div>
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
            Complete your purchase with secure checkout
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {/* Left Column - Forms */}
          <div className="space-y-4 sm:space-y-6">
            {/* Shipping Information */}
            <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-lg sm:shadow-xl border border-gray-100 p-4 sm:p-5 lg:p-6">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg">
                  <FaShippingFast className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                </div>
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">Shipping Information</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                    <FaUser className="inline w-3 h-3 sm:w-4 sm:h-4 mr-1 text-blue-600" />
                    Full Name *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                    <FaEnvelope className="inline w-3 h-3 sm:w-4 sm:h-4 mr-1 text-blue-600" />
                    Email Address *
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                    <FaMapMarkerAlt className="inline w-3 h-3 sm:w-4 sm:h-4 mr-1 text-blue-600" />
                    Street Address *
                  </label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                    placeholder="123 Main Street"
                    required
                  />
                </div>

                {/* City & ZIP */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                      <FaCity className="inline w-3 h-3 sm:w-4 sm:h-4 mr-1 text-blue-600" />
                      City
                    </label>
                    <input
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                      placeholder="Your city"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                      <FaMapPin className="inline w-3 h-3 sm:w-4 sm:h-4 mr-1 text-blue-600" />
                      ZIP Code
                    </label>
                    <input
                      name="zip"
                      value={form.zip}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                      placeholder="12345"
                    />
                  </div>
                </div>

                {/* Payment Method Selection */}
                <div className="pt-4 sm:pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className="p-1.5 sm:p-2 bg-green-100 rounded-lg">
                      <FaLock className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                    </div>
                    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">Payment Method</h2>
                  </div>

                  {/* Payment Method Options */}
                  <div className="grid grid-cols-1 gap-3 sm:gap-4 mb-4 sm:mb-6">
                    {/* Credit Card Option */}
                    <div
                      className={`p-3 sm:p-4 border-2 rounded-lg sm:rounded-xl cursor-pointer transition-all duration-200 ${
                        paymentMethod === 'card'
                          ? 'border-blue-500 bg-blue-50 shadow-md'
                          : 'border-gray-300 bg-gray-50 hover:border-gray-400'
                      }`}
                      onClick={() => setPaymentMethod('card')}
                    >
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className={`p-1.5 sm:p-2 rounded-lg ${
                          paymentMethod === 'card' ? 'bg-blue-500' : 'bg-gray-400'
                        }`}>
                          <FaCreditCard className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800 text-sm sm:text-base">Credit Card</h4>
                          <p className="text-xs sm:text-sm text-gray-600">Pay with your card</p>
                        </div>
                      </div>
                    </div>

                    {/* Cash on Delivery Option */}
                    <div
                      className={`p-3 sm:p-4 border-2 rounded-lg sm:rounded-xl cursor-pointer transition-all duration-200 ${
                        paymentMethod === 'cod'
                          ? 'border-green-500 bg-green-50 shadow-md'
                          : 'border-gray-300 bg-gray-50 hover:border-gray-400'
                      }`}
                      onClick={() => setPaymentMethod('cod')}
                    >
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className={`p-1.5 sm:p-2 rounded-lg ${
                          paymentMethod === 'cod' ? 'bg-green-500' : 'bg-gray-400'
                        }`}>
                          <FaMoneyBillWave className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800 text-sm sm:text-base">Cash on Delivery</h4>
                          <p className="text-xs sm:text-sm text-gray-600">Pay when you receive</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Details - Only show if card is selected */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-3 sm:space-y-4 bg-blue-50 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-blue-200">
                      <h4 className="font-semibold text-gray-800 text-sm sm:text-base mb-3 sm:mb-4">Card Details</h4>
                      
                      {/* Card Number */}
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                          Card Number *
                        </label>
                        <input
                          name="cardNumber"
                          value={form.cardNumber}
                          onChange={handleChange}
                          className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                          placeholder="1234 5678 9012 3456"
                          maxLength="19"
                          required
                        />
                      </div>

                      {/* Expiry & CVV */}
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div>
                          <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                            Expiry Date *
                          </label>
                          <input
                            name="expiry"
                            value={form.expiry}
                            onChange={handleChange}
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                            placeholder="MM/YY"
                            maxLength="5"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
                            CVV *
                          </label>
                          <input
                            name="cvv"
                            value={form.cvv}
                            onChange={handleChange}
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                            placeholder="123"
                            maxLength="3"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* COD Message - Only show if COD is selected */}
                  {paymentMethod === 'cod' && (
                    <div className="bg-green-50 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-green-200">
                      <div className="flex items-start gap-2 sm:gap-3">
                        <FaTruck className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-green-800 text-sm sm:text-base mb-1 sm:mb-2">Cash on Delivery</h4>
                          <p className="text-xs sm:text-sm text-green-700">
                            You'll pay ${total.toFixed(2)} in cash when your order arrives. 
                            Our delivery executive will collect the payment at your doorstep.
                          </p>
                          <p className="text-xs text-green-600 mt-1 sm:mt-2">
                            No extra charges for COD. Delivery within 3-5 business days.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isProcessing || cart.length === 0}
                  className="w-full mt-4 sm:mt-6 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg sm:rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-lg text-sm sm:text-base"
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center gap-2 sm:gap-3">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {paymentMethod === 'cod' ? 'Placing Order...' : 'Processing Payment...'}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 sm:gap-3">
                      <FaCheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                      {paymentMethod === 'cod' ? `Place Order - $${total.toFixed(2)}` : `Pay Now - $${total.toFixed(2)}`}
                    </div>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-lg sm:shadow-xl border border-gray-100 p-4 sm:p-5 lg:p-6 sticky top-4 sm:top-6 lg:top-8">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Order Summary</h2>

              {cart.length === 0 ? (
                <div className="text-center py-6 sm:py-8">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <FaCreditCard className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600 text-sm sm:text-base">Your cart is empty</p>
                </div>
              ) : (
                <>
                  {/* Order Items */}
                  <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6 max-h-64 sm:max-h-80 lg:max-h-96 overflow-y-auto">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 object-contain rounded-lg bg-white p-1"
                        />
                        <div className="flex-grow">
                          <h4 className="font-semibold text-gray-800 text-xs sm:text-sm line-clamp-2">
                            {item.title}
                          </h4>
                          <div className="flex items-center justify-between mt-1 sm:mt-2">
                            <span className="text-gray-600 text-xs sm:text-sm">Qty: {item.qty}</span>
                            <span className="font-bold text-gray-800 text-sm sm:text-base">
                              ${(item.price * item.qty).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-2 sm:space-y-3 border-t border-gray-200 pt-4 sm:pt-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">Subtotal</span>
                      <span className="font-semibold text-gray-800 text-sm sm:text-base">${subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">Shipping</span>
                      <span className={`font-semibold text-sm sm:text-base ${shipping === 0 ? 'text-green-600' : 'text-gray-800'}`}>
                        {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">Tax (10%)</span>
                      <span className="font-semibold text-gray-800 text-sm sm:text-base">${tax.toFixed(2)}</span>
                    </div>

                    <div className="border-t border-gray-200 pt-3 sm:pt-4 mt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-base sm:text-lg font-bold text-gray-800">Total</span>
                        <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                          ${total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Selected Payment Method Display */}
                  <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-blue-50 rounded-lg sm:rounded-xl border border-blue-200">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <span className="text-xs sm:text-sm font-semibold text-blue-800">Payment Method:</span>
                      <span className="text-xs sm:text-sm text-blue-700 capitalize">
                        {paymentMethod === 'card' ? 'Credit Card' : 'Cash on Delivery'}
                      </span>
                    </div>
                  </div>

                  {/* Security Badge */}
                  <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-green-50 rounded-lg sm:rounded-xl border border-green-200">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <FaLock className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 flex-shrink-0" />
                      <div>
                        <p className="text-xs sm:text-sm text-green-800 font-medium">
                          {paymentMethod === 'card' ? 'Secure payment' : 'Safe delivery'}
                        </p>
                        <p className="text-xs text-green-600">
                          {paymentMethod === 'card' 
                            ? 'Your payment information is encrypted and secure'
                            : 'Pay securely when your order arrives'
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}