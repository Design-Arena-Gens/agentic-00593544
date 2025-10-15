'use client';

import { useState } from 'react';
import { Search, ShoppingCart, Menu, X, ChevronRight } from 'lucide-react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: 'Premium Leather Handbag',
      price: '$299',
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop',
      alt: 'Elegant black leather handbag with gold accents'
    },
    {
      id: 2,
      name: 'Luxury Watch Collection',
      price: '$899',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
      alt: 'Classic luxury watch with leather strap'
    },
    {
      id: 3,
      name: 'Designer Sunglasses',
      price: '$199',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop',
      alt: 'Modern designer sunglasses with sleek frame'
    },
    {
      id: 4,
      name: 'Silk Evening Scarf',
      price: '$149',
      image: 'https://images.unsplash.com/photo-1601924287092-2b91e0b8b75f?w=600&h=600&fit=crop',
      alt: 'Luxurious silk scarf in elegant colors'
    },
    {
      id: 5,
      name: 'Leather Wallet',
      price: '$129',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop',
      alt: 'Premium leather wallet with card slots'
    },
    {
      id: 6,
      name: 'Designer Boots',
      price: '$449',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=600&fit=crop',
      alt: 'Stylish leather boots with modern design'
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">LUXE</h1>
            </div>

            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="search"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  aria-label="Search products"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#products" className="text-gray-700 hover:text-gray-900 transition-colors">
                Shop
              </a>
              <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors">
                About
              </a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors">
                Contact
              </a>
              <button
                className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors"
                aria-label="Shopping cart"
              >
                <ShoppingCart className="h-6 w-6" />
                <span className="absolute top-0 right-0 h-4 w-4 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                  0
                </span>
              </button>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="relative mb-4">
                <input
                  type="search"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  aria-label="Search products"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <div className="flex flex-col space-y-4">
                <a href="#products" className="text-gray-700 hover:text-gray-900 transition-colors">
                  Shop
                </a>
                <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors">
                  About
                </a>
                <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors">
                  Contact
                </a>
                <button
                  className="flex items-center justify-between text-gray-700 hover:text-gray-900 transition-colors"
                  aria-label="Shopping cart"
                >
                  <span>Cart</span>
                  <ShoppingCart className="h-6 w-6" />
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      <main>
        <section
          className="relative bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen flex items-center"
          aria-label="Hero section"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                  Elevate Your Style
                </h2>
                <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed">
                  Discover timeless elegance with our curated collection of premium accessories and fashion essentials.
                </p>
                <button
                  className="group bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
                  aria-label="Shop now"
                >
                  Shop Now
                  <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=800&fit=crop"
                    alt="Elegant fashion accessories displayed on neutral background"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-blue-600 rounded-3xl opacity-20 blur-3xl"></div>
                <div className="absolute -top-6 -right-6 w-48 h-48 bg-purple-600 rounded-3xl opacity-20 blur-3xl"></div>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="py-20 bg-white" aria-label="Product showcase">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                Featured Collection
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Handpicked pieces that combine luxury, quality, and timeless design
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  style={{
                    animation: `fadeIn 0.6s ease-out ${index * 0.1}s backwards`
                  }}
                >
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-blue-600">{product.price}</span>
                      <button
                        className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-full transition-colors duration-300"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Join Our Exclusive Community
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Subscribe to receive exclusive offers, style tips, and early access to new collections
            </p>
            <form className="max-w-md mx-auto flex gap-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Email address"
                required
              />
              <button
                type="submit"
                className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white text-2xl font-bold mb-4">LUXE</h3>
              <p className="text-gray-400">
                Elevating style with premium accessories and timeless fashion.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Shop</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Best Sellers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Sale
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Returns
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Accessibility
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} LUXE. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
