
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        isScrolled ? 'bg-black/80 backdrop-blur-md py-3 sm:py-4 shadow-lg' : 'bg-transparent py-4 sm:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg flex items-center justify-center">
            <Zap className="text-white w-5 h-5 sm:w-6 sm:h-6 fill-white" />
          </div>
          <span className="text-lg sm:text-xl font-bold tracking-tight">EPIC<span className="text-purple-500">TRADER</span></span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
            >
              {link.name}
            </a>
          ))}
          <button className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-500 rounded-full text-sm font-semibold hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all transform hover:scale-105 active:scale-95">
            Start Free
          </button>
        </div>

        {/* Mobile Trigger */}
        <button 
          className="md:hidden text-white p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-gray-800 md:hidden overflow-hidden shadow-2xl"
          >
            <div className="p-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                <a 
                    key={link.name} 
                    href={link.href} 
                    className="text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl text-lg font-medium transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    {link.name}
                </a>
                ))}
                <div className="h-px bg-white/10 my-2 mx-4" />
                <button className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-bold text-white shadow-lg mt-2">
                Start Free Trial
                </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
