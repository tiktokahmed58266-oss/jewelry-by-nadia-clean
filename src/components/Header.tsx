import React, { useState, useEffect } from 'react';
import { Menu, Search, Heart, ShoppingBag, ChevronDown } from 'lucide-react';
import { MobileMenu } from './MobileMenu';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenBag: () => void;
  onOpenWishlist: () => void;
  cartCount?: number;
  wishlistCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenBag,
  onOpenWishlist,
  cartCount = 0,
  wishlistCount = 0,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        id="main-header"
        className={`sticky top-0 z-30 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#c5a059]/15 shadow-lg shadow-black/60'
            : 'bg-[#0a0a0a] border-b border-[#f9f6f0]/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-20 sm:h-22">
            
            {/* MOBILE: Left Hamburger Menu */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                id="mobile-menu-trigger-btn"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="p-2 -ml-2 text-[#f9f6f0]/80 hover:text-[#c5a059] transition-colors focus:outline-none"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

            {/* BRAND LOGO (Left on Desktop, Centered on Mobile) */}
            <div className="flex-1 lg:flex-initial text-center lg:text-left">
              <a
                href="#home"
                id="brand-logo-link"
                className="inline-block group focus:outline-none"
              >
                <div className="flex flex-col items-center lg:items-start leading-none">
                  <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 text-[#f9f6f0]">
                    Jewelry By
                  </span>
                  <span className="text-2xl sm:text-3xl font-serif tracking-[0.1em] uppercase mt-1 text-[#f9f6f0] group-hover:text-[#c5a059] transition-colors">
                    Nadia
                  </span>
                </div>
              </a>
            </div>

            {/* DESKTOP NAVIGATION (Center) */}
            <nav
              id="desktop-navigation"
              aria-label="Desktop Navigation"
              className="hidden lg:flex items-center space-x-7 xl:space-x-8"
            >
              <a
                href="#home"
                id="nav-link-home"
                className="text-[11px] uppercase tracking-[0.15em] text-[#f9f6f0] hover:text-[#c5a059] transition-colors relative py-1"
              >
                <span>Home</span>
                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#c5a059]" />
              </a>

              <div className="relative group">
                <a
                  href="#shop-by-category"
                  id="nav-link-shop"
                  className="flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] opacity-80 hover:opacity-100 hover:text-[#c5a059] text-[#f9f6f0] transition-colors py-1"
                >
                  <span>Shop</span>
                  <ChevronDown className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:text-[#c5a059] transition-transform group-hover:rotate-180 duration-200" />
                </a>
              </div>

              <div className="relative group">
                <a
                  href="#signature-collection"
                  id="nav-link-collections"
                  className="flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] opacity-80 hover:opacity-100 hover:text-[#c5a059] text-[#f9f6f0] transition-colors py-1"
                >
                  <span>Collections</span>
                  <ChevronDown className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:text-[#c5a059] transition-transform group-hover:rotate-180 duration-200" />
                </a>
              </div>

              <div className="relative group">
                <a
                  href="#shop-by-occasion"
                  id="nav-link-occasions"
                  className="flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] opacity-80 hover:opacity-100 hover:text-[#c5a059] text-[#f9f6f0] transition-colors py-1"
                >
                  <span>Occasions</span>
                  <ChevronDown className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:text-[#c5a059] transition-transform group-hover:rotate-180 duration-200" />
                </a>
              </div>

              <a
                href="#crafted-to-perfection"
                id="nav-link-about"
                className="text-[11px] uppercase tracking-[0.15em] opacity-80 hover:opacity-100 hover:text-[#c5a059] text-[#f9f6f0] transition-colors py-1"
              >
                About
              </a>

              <a
                href="#private-styling"
                id="nav-link-contact"
                className="text-[11px] uppercase tracking-[0.15em] opacity-80 hover:opacity-100 hover:text-[#c5a059] text-[#f9f6f0] transition-colors py-1"
              >
                Contact
              </a>
            </nav>

            {/* RIGHT: Action Icons (Search, Wishlist, Bag) */}
            <div className="flex items-center space-x-3 sm:space-x-5">
              <button
                type="button"
                id="header-search-btn"
                onClick={onOpenSearch}
                aria-label="Search jewelry"
                className="p-2 text-[#f9f6f0]/80 hover:text-[#c5a059] transition-colors rounded-full hover:bg-[#151515] focus:outline-none"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
              </button>

              <button
                type="button"
                id="header-wishlist-btn"
                onClick={onOpenWishlist}
                aria-label="Wishlist"
                className="p-2 text-[#f9f6f0]/80 hover:text-[#c5a059] transition-colors rounded-full hover:bg-[#151515] relative focus:outline-none"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#c5a059] text-[#0a0a0a] text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                id="header-bag-btn"
                onClick={onOpenBag}
                aria-label="Shopping bag"
                className="p-2 text-[#f9f6f0]/80 hover:text-[#c5a059] transition-colors rounded-full hover:bg-[#151515] relative focus:outline-none flex items-center gap-1.5"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
                <span className="hidden sm:inline text-[11px] uppercase tracking-[0.15em] text-[#c5a059] font-medium">
                  Bag ({cartCount})
                </span>
                {cartCount > 0 && (
                  <span className="sm:hidden absolute top-1 right-1 w-4 h-4 bg-[#c5a059] text-[#0a0a0a] text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenSearch={onOpenSearch}
        onOpenBag={onOpenBag}
      />
    </>
  );
};
