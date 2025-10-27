import React, { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import { FaSearch, FaFilter, FaSpinner, FaTags, FaDollarSign, FaTimes, FaSlidersH } from 'react-icons/fa';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [priceFilter, setPriceFilter] = useState(1000);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('all');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    Promise.all([
      fetch('https://fakestoreapi.com/products').then(r => r.json()),
      fetch('https://fakestoreapi.com/products/categories').then(r => r.json())
    ])
      .then(([prods, cats]) => {
        if (!mounted) return;
        setProducts(prods);
        setCategories(['all', ...cats]);
        const maxP = Math.ceil(Math.max(...prods.map(p => p.price)));
        setMaxPrice(maxP);
        setPriceFilter(maxP);
      })
      .catch(err => console.error(err))
      .finally(() => { if (mounted) setLoading(false); });

    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    return products.filter(p => {
      if (selectedCat !== 'all' && p.category !== selectedCat) return false;
      if (p.price > priceFilter) return false;
      if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [products, priceFilter, search, selectedCat]);

  const clearAllFilters = () => {
    setSearch('');
    setSelectedCat('all');
    setPriceFilter(maxPrice);
    setShowMobileFilters(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-3 sm:py-6">
      <div className="container mx-auto px-2 sm:px-4">
        {/* Header Section */}
        <div className="text-center mb-6 sm:mb-10 px-2">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent mb-2 sm:mb-3">
            Discover Amazing Products
          </h1>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
            Explore our curated collection of high-quality products with exclusive deals and fast shipping.
          </p>
        </div>

        {/* Mobile Filter Toggle Button */}
        <div className="lg:hidden mb-3">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 font-medium text-gray-700 text-sm"
          >
            <FaSlidersH className="text-blue-600 text-sm" />
            {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
            {(search || selectedCat !== 'all' || priceFilter < maxPrice) && (
              <span className="ml-1 px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full">
                Active
              </span>
            )}
          </button>
        </div>

        {/* Filters Section */}
        <div className={`bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg border border-gray-100 p-3 sm:p-4 mb-4 sm:mb-6 transition-all duration-300 ${
          showMobileFilters ? 'block' : 'hidden lg:block'
        }`}>
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <FaFilter className="text-blue-600 text-sm" />
              <h2 className="text-base font-semibold text-gray-800">Filters</h2>
            </div>
            <button
              onClick={() => setShowMobileFilters(false)}
              className="p-1.5 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Search Input */}
            <div className="md:col-span-2 lg:col-span-1">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                Search Products
              </label>
              <div className="relative">
                <FaSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="md:col-span-2 lg:col-span-1">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                <FaTags className="inline mr-1 text-blue-600 text-xs" />
                Category
              </label>
              <select
                value={selectedCat}
                onChange={e => setSelectedCat(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white appearance-none cursor-pointer"
              >
                {categories.map(c => (
                  <option key={c} value={c} className="capitalize">
                    {c === 'all' ? 'All Categories' : c}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="md:col-span-2 lg:col-span-2">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                <FaDollarSign className="inline mr-1 text-green-600 text-xs" />
                Max Price: <span className="font-bold text-green-600 text-sm">${priceFilter}</span>
              </label>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs text-gray-500 font-medium min-w-6">$0</span>
                <input
                  type="range"
                  min="0"
                  max={maxPrice}
                  value={priceFilter}
                  onChange={e => setPriceFilter(Number(e.target.value))}
                  className="flex-1 h-1.5 sm:h-2 bg-gradient-to-r from-blue-200 to-green-200 rounded-lg appearance-none cursor-pointer slider-thumb"
                />
                <span className="text-xs text-gray-500 font-medium min-w-10">${maxPrice}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1 px-0.5">
                <span>Min</span>
                <span>Max</span>
              </div>
            </div>
          </div>

          {/* Results Count and Clear Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-3 sm:mt-4 pt-3 border-t border-gray-200 space-y-2 sm:space-y-0">
            <span className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
              Showing <span className="font-bold text-gray-800">{filtered.length}</span> of{' '}
              <span className="font-bold text-gray-800">{products.length}</span> products
            </span>
            
            <div className="flex flex-col sm:flex-row gap-1.5">
              {(search || selectedCat !== 'all' || priceFilter < maxPrice) && (
                <>
                  <button
                    onClick={clearAllFilters}
                    className="px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-md transition-colors duration-200 font-medium border border-red-200"
                  >
                    Clear Filters
                  </button>
                  {/* Mobile Apply Filters Button */}
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="lg:hidden px-3 py-1.5 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
                  >
                    Apply Filters
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4">
            <div className="relative">
              <FaSpinner className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600 animate-spin mb-2 sm:mb-3" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-20 blur-sm"></div>
            </div>
            <p className="text-gray-600 text-sm sm:text-base font-medium mt-2 sm:mt-3 text-center">
              Loading amazing products...
            </p>
            <p className="text-gray-400 text-xs sm:text-sm mt-1 text-center">
              Please wait while we prepare your shopping experience
            </p>
          </div>
        ) : (
          <>
            {filtered.length === 0 ? (
              <div className="text-center py-8 sm:py-16 bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg border border-gray-100 mx-1 sm:mx-0">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <FaSearch className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2 px-3">
                  No products found
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-4 sm:mb-6 max-w-md mx-auto px-3">
                  Try adjusting your search criteria or filters to find what you're looking for.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-4 py-2 text-xs sm:text-sm bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-semibold shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
                {filtered.map(p => (
                  <ProductCard key={p.id} product={p} onAdd={addToCart} />
                ))}
              </div>
            )}
          </>
        )}

        {/* Mobile Floating Action Button */}
        {!showMobileFilters && (search || selectedCat !== 'all' || priceFilter < maxPrice) && (
          <div className="lg:hidden fixed bottom-4 right-4 z-40">
            <button
              onClick={() => setShowMobileFilters(true)}
              className="p-3 bg-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200"
            >
              <FaFilter className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Custom CSS for range slider */}
      <style jsx>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          height: 14px;
          width: 14px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #10b981);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
        }
        
        .slider-thumb::-moz-range-thumb {
          height: 14px;
          width: 14px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #10b981);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
        }

        @media (min-width: 640px) {
          .slider-thumb::-webkit-slider-thumb {
            height: 16px;
            width: 16px;
          }
          
          .slider-thumb::-moz-range-thumb {
            height: 16px;
            width: 16px;
          }
        }
      `}</style>
    </div>
  );
}