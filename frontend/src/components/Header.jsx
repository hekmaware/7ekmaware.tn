import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { mockServices } from '@/data/mock';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-700/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-28">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-4 group"
          >
            <img
              src="/7ekmaware-logo.png"
              alt="7ekmaware-logo.png"
              className="w-24 h-24 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              7EKMAWARE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Link 
              to="/" 
              className={`relative px-6 py-3 rounded-lg font-medium transition-all duration-300 group ${
                isActive('/') 
                  ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
              }`}
            >
              <span className="relative z-10">Home</span>
              {isActive('/') && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg animate-pulse"></div>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-500/0 to-teal-500/0 group-hover:from-blue-500/10 group-hover:via-cyan-500/10 group-hover:to-teal-500/10 rounded-lg transition-all duration-300"></div>
            </Link>

            <Link 
              to="/services" 
              className={`relative px-6 py-3 rounded-lg font-medium transition-all duration-300 group ${
                isActive('/services') 
                  ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
              }`}
            >
              <span className="relative z-10">Services</span>
              {isActive('/services') && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg animate-pulse"></div>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-500/0 to-teal-500/0 group-hover:from-blue-500/10 group-hover:via-cyan-500/10 group-hover:to-teal-500/10 rounded-lg transition-all duration-300"></div>
            </Link>

            <Link 
              to="/contact" 
              className={`relative px-6 py-3 rounded-lg font-medium transition-all duration-300 group ${
                isActive('/contact') 
                  ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
              }`}
            >
              <span className="relative z-10">Contact</span>
              {isActive('/contact') && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg animate-pulse"></div>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-500/0 to-teal-500/0 group-hover:from-blue-500/10 group-hover:via-cyan-500/10 group-hover:to-teal-500/10 rounded-lg transition-all duration-300"></div>
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="px-6 py-3 rounded-lg font-medium text-gray-300 hover:text-white hover:bg-gray-800/50 transition-all duration-300 flex items-center space-x-2">
                <span>More</span>
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 mt-2 w-64 bg-gray-800/95 backdrop-blur-md border border-gray-700/50 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top scale-95 group-hover:scale-100">
                <div className="py-2">
                  {mockServices.map((service) => (
                    <Link
                      key={service.path}
                      to={`/services/${service.path}`}
                      className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700/50 transition-all duration-200 hover:translate-x-2"
                    >
                      <div className="font-medium">{service.title}</div>
                      <div className="text-sm text-gray-400 mt-1">{service.shortDescription}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-4 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-700/50 bg-gray-800/50 backdrop-blur-sm">
            <nav className="flex flex-col space-y-2">
              <Link 
                to="/" 
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  isActive('/') 
                    ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              
              <Link 
                to="/services" 
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  isActive('/services') 
                    ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              
              <Link 
                to="/contact" 
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  isActive('/contact') 
                    ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>

              {/* Mobile Services Submenu */}
              <div className="px-6 py-3">
                <div className="text-sm font-medium text-gray-400 mb-3">Our Services:</div>
                <div className="space-y-2">
                  {mockServices.map((service) => (
                    <Link
                      key={service.path}
                      to={`/services/${service.path}`}
                      className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-700/50 rounded-lg transition-all duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;


