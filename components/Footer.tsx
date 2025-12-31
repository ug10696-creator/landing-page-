
import React from 'react';
import { Zap, Twitter, Linkedin, Github, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-16 sm:pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12 mb-12 sm:mb-20">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="text-white w-5 h-5 fill-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">EPIC<span className="text-purple-500">TRADER</span></span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed text-sm sm:text-base">
              Empowering traders worldwide with AI-driven insights and institutional-grade analytics. Your journey to profitability starts here.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-neutral-900 rounded-lg hover:bg-purple-600 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-neutral-900 rounded-lg hover:bg-purple-600 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-neutral-900 rounded-lg hover:bg-purple-600 transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-neutral-900 rounded-lg hover:bg-purple-600 transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h5 className="font-bold mb-4 sm:mb-6 text-white">Product</h5>
            <ul className="space-y-3 sm:space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Coaching</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-4 sm:mb-6 text-white">Company</h5>
            <ul className="space-y-3 sm:space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h5 className="font-bold mb-4 sm:mb-6 text-white">Subscribe</h5>
            <p className="text-sm text-gray-400 mb-4">Get weekly trading tips and product updates.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-neutral-900 border border-white/5 rounded-lg py-2 px-4 focus:outline-none focus:ring-1 focus:ring-purple-600 text-sm"
              />
              <button className="bg-purple-600 rounded-lg py-2 font-bold hover:bg-purple-700 transition-colors text-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 sm:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p className="text-center md:text-left">© 2025 EpicTrader AI. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
