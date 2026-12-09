import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_BRAND } from '../config/siteContent';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const sectionIds = ['home', 'about', 'seminars', 'schedule'];
      const scrollPos = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string, externalPortal: boolean) => {
    setMobileOpen(false);
    if (!externalPortal) {
      setActiveId(id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_20px_-6px_rgba(16,32,56,0.1)] border-b border-slate-100'
          : 'bg-white/95 backdrop-blur-sm border-b border-slate-100/80'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Mark */}
        <a
          href="#home"
          onClick={() => handleNavClick('home', false)}
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E3A] rounded-lg py-1"
          aria-label={`${SITE_BRAND.tutorName} ${SITE_BRAND.subject} Home`}
        >
          <BrandLogo />
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = !item.externalPortal && activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id, item.externalPortal)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 text-[14.5px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E3A] rounded ${
                  isActive
                    ? 'font-semibold text-[#C81E3A]'
                    : 'font-medium text-[#102038] hover:text-[#C81E3A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#C81E3A] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Outlined Pill CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={SITE_BRAND.portalHref}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded-full border border-slate-300 bg-white px-5 py-2 text-[14px] font-semibold text-[#102038] shadow-[0_2px_8px_rgba(16,32,56,0.04)] transition-all duration-200 hover:border-[#C81E3A] hover:bg-[#FCECEF]/50 hover:text-[#C81E3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E3A]"
          >
            Enroll Today
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-[#102038] transition-colors hover:border-[#C81E3A] hover:text-[#C81E3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E3A] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.externalPortal && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id, item.externalPortal)}
                  className={`rounded-lg px-3 py-2.5 text-[15px] transition-colors ${
                    isActive
                      ? 'bg-[#FCECEF] font-semibold text-[#C81E3A]'
                      : 'font-medium text-[#102038] hover:bg-slate-50 hover:text-[#C81E3A]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={SITE_BRAND.portalHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#C81E3A] px-5 py-2.5 text-[14.5px] font-bold text-white shadow-sm transition-colors hover:bg-[#9E142D]"
            >
              Enroll Today
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
