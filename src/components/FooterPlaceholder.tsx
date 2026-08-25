import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';

export const FooterPlaceholder: React.FC = () => {
  return (
    <footer
      id="main-footer"
      aria-label="Footer"
      className="w-full bg-[#0a0a0a] border-t border-[#f9f6f0]/5 pt-12 pb-8 text-[#f9f6f0]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-12 border-b border-[#f9f6f0]/5">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-left leading-none">
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 text-[#f9f6f0] block mb-1">
                Jewelry By
              </span>
              <span className="text-2xl font-serif tracking-[0.1em] uppercase text-[#f9f6f0] font-normal">
                Nadia
              </span>
            </div>
            <p className="text-xs text-[#f9f6f0]/60 max-w-sm leading-relaxed font-light">
              Luxury jewelry for life’s most beautiful moments. Dedicated to timeless bridal elegance and artisanal heirloom creations.
            </p>
          </div>

          {/* Col 2: Shop */}
          <div>
            <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#f9f6f0] font-medium mb-4">
              Shop
            </p>
            <ul className="space-y-2.5 text-xs text-[#f9f6f0]/60 font-light">
              <li><a href="#signature-collection" className="hover:text-[#c5a059] transition-colors">Collections</a></li>
              <li><a href="#the-bridal-edit" className="hover:text-[#c5a059] transition-colors">Bridal Jewelry</a></li>
              <li><a href="#shop-by-category" className="hover:text-[#c5a059] transition-colors">Necklaces</a></li>
              <li><a href="#shop-by-category" className="hover:text-[#c5a059] transition-colors">Earrings</a></li>
              <li><a href="#shop-by-category" className="hover:text-[#c5a059] transition-colors">Pearl Collections</a></li>
            </ul>
          </div>

          {/* Col 3: About */}
          <div>
            <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#f9f6f0] font-medium mb-4">
              About
            </p>
            <ul className="space-y-2.5 text-xs text-[#f9f6f0]/60 font-light">
              <li><a href="#crafted-to-perfection" className="hover:text-[#c5a059] transition-colors">Our Story</a></li>
              <li><a href="#crafted-to-perfection" className="hover:text-[#c5a059] transition-colors">Craftsmanship</a></li>
              <li><a href="#home" className="hover:text-[#c5a059] transition-colors">Journal</a></li>
              <li><a href="#crafted-to-perfection" className="hover:text-[#c5a059] transition-colors">Care Guide</a></li>
            </ul>
          </div>

          {/* Col 4: Help & Follow */}
          <div>
            <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#f9f6f0] font-medium mb-4">
              Help
            </p>
            <ul className="space-y-2.5 text-xs text-[#f9f6f0]/60 font-light mb-6">
              <li><a href="#private-styling" className="hover:text-[#c5a059] transition-colors">FAQ</a></li>
              <li><a href="#private-styling" className="hover:text-[#c5a059] transition-colors">Shipping & Returns</a></li>
              <li><a href="#private-styling" className="hover:text-[#c5a059] transition-colors">Size Guide</a></li>
              <li><a href="#private-styling" className="hover:text-[#c5a059] transition-colors">Contact Us</a></li>
            </ul>

            <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#f9f6f0] font-medium mb-3">
              Follow Us
            </p>
            <div className="flex items-center space-x-3 text-[#c5a059]">
              <a href="#home" aria-label="Instagram" className="p-1.5 rounded-full hover:bg-[#151515] hover:text-[#d4af37] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#home" aria-label="Facebook" className="p-1.5 rounded-full hover:bg-[#151515] hover:text-[#d4af37] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#home" aria-label="YouTube" className="p-1.5 rounded-full hover:bg-[#151515] hover:text-[#d4af37] transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright and legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-wider text-[#f9f6f0]/40">
          <p>© {new Date().getFullYear()} Jewelry By Nadia. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#home" className="hover:text-[#c5a059] transition-colors">Privacy Policy</a>
            <a href="#home" className="hover:text-[#c5a059] transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
