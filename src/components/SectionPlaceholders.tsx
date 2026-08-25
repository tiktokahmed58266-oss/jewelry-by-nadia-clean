import React from 'react';
import { Sparkles, Calendar, ArrowRight, Mail } from 'lucide-react';

export const SectionPlaceholders: React.FC = () => {
  return (
    <div className="w-full space-y-16 sm:space-y-24 py-12 sm:py-16">
      
      {/* 1. SHOP BY CATEGORY (Structural Placeholder) */}
      <section
        id="shop-by-category"
        aria-label="Shop By Category"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10"
      >
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-[#c5a059] text-[10px] sm:text-[11px] font-sans tracking-[0.3em] uppercase block mb-2 font-medium">
            Categories
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#f9f6f0] tracking-wide">
            Shop By Category
          </h2>
          <div className="w-12 h-[1px] bg-[#c5a059]/30 mx-auto mt-3" />
        </div>

        {/* Structural placeholder grid with 6 categories */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {['Bridal Sets', 'Chokers', 'Necklaces', 'Earrings', 'Pearl Collections', 'Festive Jewelry'].map((cat) => {
            if (cat === 'Bridal Sets') {
              return (
                <div
                  key={cat}
                  className="group p-3 sm:p-4 rounded-none bg-[#0c0c0c] border border-[#c5a059]/30 hover:border-[#c5a059]/60 transition-all flex flex-col items-center justify-between min-h-[160px] text-center overflow-hidden cursor-pointer"
                >
                  <div className="category-image-frame mb-2.5">
                    <img
                      src="/assets/jewelry/categories/01-bridal-sets.png"
                      alt="Bridal Sets"
                      className="category-image group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.2em] uppercase text-[#f9f6f0] font-medium block">
                      {cat}
                    </span>
                    <span className="text-[9px] text-[#c5a059] mt-1 uppercase tracking-widest block font-medium">
                      View Pieces
                    </span>
                  </div>
                </div>
              );
            }
            return (
              <div
                key={cat}
                className="group p-4 sm:p-5 rounded-none bg-[#0c0c0c] border border-[#c5a059]/10 hover:border-[#c5a059]/40 transition-all flex flex-col items-center justify-center min-h-[160px] text-center"
              >
                <div className="w-9 h-9 rounded-full bg-[#151515] border border-[#c5a059]/20 flex items-center justify-center mb-3 text-[#c5a059] group-hover:scale-110 transition-transform">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.2em] uppercase text-[#f9f6f0] font-medium">
                  {cat}
                </span>
                <span className="text-[9px] text-[#f9f6f0]/40 mt-1 uppercase tracking-widest">
                  Awaiting Assets
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. SIGNATURE COLLECTION (Structural Placeholder) */}
      <section
        id="signature-collection"
        aria-label="Signature Collection"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-4"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-[#c5a059]/10 pb-4 mb-8 sm:mb-12">
          <div className="text-center sm:text-left mb-4 sm:mb-0">
            <span className="text-[#c5a059] text-[10px] sm:text-[11px] font-sans tracking-[0.3em] uppercase block mb-1 font-medium">
              Featured Designs
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#f9f6f0] tracking-wide">
              Signature Collection
            </h2>
          </div>
          <button
            type="button"
            className="text-[10px] sm:text-[11px] font-sans tracking-[0.2em] uppercase text-[#c5a059] hover:text-[#d4af37] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>View All Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Structural placeholder grid with 6 product cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {[
            'Noor Multicolor Choker',
            'Mehr Emerald Pearl Choker',
            'Ayla Pearl Necklace',
            'Meher Heritage Set',
            'Gul Statement Set',
            'Sahar Statement Earrings',
          ].map((title) => (
            <div
              key={title}
              className="p-4 rounded-none bg-[#0c0c0c] border border-[#c5a059]/10 hover:border-[#c5a059]/30 transition-all flex flex-col justify-between min-h-[220px]"
            >
              <div className="w-full aspect-[4/5] bg-[#151515] border border-[#c5a059]/5 flex flex-col items-center justify-center p-3 text-center mb-3">
                <Sparkles className="w-4 h-4 text-[#c5a059]/60 mb-2" />
                <span className="text-[9px] text-[#f9f6f0]/40 tracking-widest uppercase">
                  Pending Asset
                </span>
              </div>
              <div>
                <p className="text-[11px] font-sans text-[#f9f6f0] font-medium truncate">
                  {title}
                </p>
                <p className="text-[10px] text-[#c5a059] font-medium mt-0.5 uppercase tracking-wider">
                  Curated Piece
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3 & 4. THE EMERALD EDIT & THE BRIDAL EDIT (Structural Placeholders) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* THE EMERALD EDIT */}
          <div
            id="the-emerald-edit"
            className="p-8 sm:p-10 rounded-none bg-[#0c0c0c] border border-[#c5a059]/10 flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.3em] text-[#c5a059] uppercase block font-medium">
                Curated Showcase
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#f9f6f0] mt-2 mb-3">
                The Emerald Edit
              </h3>
              <p className="text-sm text-[#f9f6f0]/60 max-w-sm leading-relaxed font-light">
                A celebration of emeralds and opulent pearls in majestic bridal harmony.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-[#f9f6f0]/5 flex items-center justify-between">
              <span className="text-[9px] tracking-widest text-[#f9f6f0]/40 uppercase">
                Curated Spotlight
              </span>
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#c5a059] uppercase flex items-center gap-1.5 font-medium hover:text-[#d4af37] transition-colors cursor-pointer">
                DISCOVER NOW <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* THE BRIDAL EDIT */}
          <div
            id="the-bridal-edit"
            className="p-8 sm:p-10 rounded-none bg-[#0c0c0c] border border-[#c5a059]/10 flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.3em] text-[#c5a059] uppercase block font-medium">
                Couture Suites
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#f9f6f0] mt-2 mb-3">
                The Bridal Edit
              </h3>
              <p className="text-sm text-[#f9f6f0]/60 max-w-sm leading-relaxed font-light">
                Timeless bridal suites meticulously crafted for the most unforgettable wedding celebrations.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-[#f9f6f0]/5 flex items-center justify-between">
              <span className="text-[9px] tracking-widest text-[#f9f6f0]/40 uppercase">
                Bridal Collection
              </span>
              <span className="text-[10px] font-sans tracking-[0.2em] text-[#c5a059] uppercase flex items-center gap-1.5 font-medium hover:text-[#d4af37] transition-colors cursor-pointer">
                EXPLORE BRIDAL <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 5. PRIVATE STYLING CONSULTATION (Structural Placeholder) */}
      <section
        id="private-styling"
        aria-label="Private Styling Consultation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10"
      >
        <div className="p-8 sm:p-12 rounded-none bg-[#0c0c0c] border border-[#c5a059]/20 text-center flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-[#151515] border border-[#c5a059]/30 flex items-center justify-center mb-4 text-[#c5a059]">
            <Calendar className="w-5 h-5" />
          </div>
          <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.3em] text-[#c5a059] uppercase mb-2 font-medium">
            Bespoke Service
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#f9f6f0] tracking-wide mb-3">
            Private Styling Consultation
          </h2>
          <p className="text-sm sm:text-base text-[#f9f6f0]/60 max-w-xl mb-8 leading-relaxed font-light">
            Book a one-on-one virtual or boutique appointment with our senior jewelry stylists to curate your bridal look or custom heirloom suite.
          </p>
          <button
            type="button"
            className="border border-[#c5a059]/40 hover:border-[#c5a059] hover:bg-[#c5a059] text-[#c5a059] hover:text-[#0a0a0a] font-sans font-bold text-[10px] uppercase tracking-[0.2em] px-8 py-3.5 transition-all duration-300 cursor-pointer"
          >
            Book Appointment
          </button>
        </div>
      </section>

      {/* 6. SHOP BY OCCASION (Structural Placeholder) */}
      <section
        id="shop-by-occasion"
        aria-label="Shop By Occasion"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10"
      >
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-[#c5a059] text-[10px] sm:text-[11px] font-sans tracking-[0.3em] uppercase block mb-2 font-medium">
            Curated Occasions
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#f9f6f0] tracking-wide">
            Shop By Occasion
          </h2>
        </div>

        {/* 4 Occasion placeholders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'WEDDINGS', subtitle: 'Timeless pieces for your special day' },
            { name: 'RECEPTIONS', subtitle: 'Make a statement that lasts forever' },
            { name: 'SOIRÉES & GALAS', subtitle: 'Elegance for every evening affair' },
            { name: 'FESTIVE DINNERS', subtitle: 'Shine in every celebration' },
          ].map((item) => (
            <div
              key={item.name}
              className="p-6 rounded-none bg-[#0c0c0c] border border-[#c5a059]/10 hover:border-[#c5a059]/30 transition-all flex flex-col justify-between min-h-[170px] text-center"
            >
              <div>
                <h3 className="font-serif text-lg text-[#f9f6f0] tracking-wider mb-2">
                  {item.name}
                </h3>
                <p className="text-xs text-[#f9f6f0]/60 leading-relaxed font-light">
                  {item.subtitle}
                </p>
              </div>
              <span className="text-[9px] tracking-widest text-[#f9f6f0]/40 uppercase mt-4">
                Curated Selection
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CRAFTED TO PERFECTION (Structural Placeholder) */}
      <section
        id="crafted-to-perfection"
        aria-label="Crafted To Perfection"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10"
      >
        <div className="p-8 sm:p-12 rounded-none bg-[#0c0c0c] border border-[#c5a059]/10">
          <div className="max-w-2xl">
            <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.3em] text-[#c5a059] uppercase block font-medium">
              Crafted To Perfection
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#f9f6f0] mt-2 mb-4 leading-tight">
              Where Tradition Meets Timeless Artistry
            </h2>
            <p className="text-sm sm:text-base text-[#f9f6f0]/60 leading-relaxed mb-6 font-light">
              Every piece is meticulously handcrafted by master artisans using time-honored techniques, authentic Kundan setting, hand-cut stones, and the finest gold detailing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#f9f6f0]/5">
              <div>
                <p className="text-[10px] font-sans text-[#c5a059] uppercase tracking-[0.2em] font-medium">EXQUISITE DETAILING</p>
                <p className="text-[11px] text-[#f9f6f0]/50 mt-1">Hand-set gemstones & enamel</p>
              </div>
              <div>
                <p className="text-[10px] font-sans text-[#c5a059] uppercase tracking-[0.2em] font-medium">MASTER CRAFTSMANSHIP</p>
                <p className="text-[11px] text-[#f9f6f0]/50 mt-1">Decades of royal jewelry heritage</p>
              </div>
              <div>
                <p className="text-[10px] font-sans text-[#c5a059] uppercase tracking-[0.2em] font-medium">HERITAGE OF EXCELLENCE</p>
                <p className="text-[11px] text-[#f9f6f0]/50 mt-1">Generations of quality assurance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER (Structural Placeholder) */}
      <section
        id="newsletter"
        aria-label="Newsletter"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10"
      >
        <div className="p-8 sm:p-10 rounded-none bg-[#111111] border border-[#c5a059]/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center lg:text-left">
            <div className="w-10 h-10 rounded-full bg-[#151515] border border-[#c5a059]/20 flex items-center justify-center text-[#c5a059] shrink-0 hidden sm:flex">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-serif text-[#f9f6f0] tracking-wide">
                Be the first to discover new collections, exclusive offers & style inspiration.
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="w-full lg:w-auto flex flex-col sm:flex-row gap-2"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="bg-[#151515] border border-[#c5a059]/20 px-4 py-3 text-xs text-[#f9f6f0] placeholder-[#f9f6f0]/30 focus:outline-none focus:border-[#c5a059] min-w-[240px]"
            />
            <button
              type="submit"
              className="bg-[#c5a059] hover:bg-[#d4af37] text-[#0a0a0a] font-sans font-bold text-[10px] tracking-[0.2em] uppercase px-8 py-3 transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};
