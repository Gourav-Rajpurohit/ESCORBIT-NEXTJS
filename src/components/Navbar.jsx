"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useResponsiveCollapse } from '../hooks';
import escorbitLogo from '../assets/logos/ESCORBIT_LOGO.webp';

const NAV_LINKS = [
  { label: 'Home',      to: '/'          },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Services',  to: '/services'  },
  { label: 'About',     to: '/about'     },
  { label: 'Contact',   to: '/contact'   },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const barRef  = useRef(null);
  const logoRef = useRef(null);
  const navRef  = useRef(null);
  const menuButtonRef = useRef(null);
  const firstLinkRef = useRef(null);
  const previousFocusRef = useRef(null);

  // ── Body scroll lock when mobile menu is open ───────────────────────────
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Save previously focused element
      previousFocusRef.current = document.activeElement;
      
      // Move focus to first link in menu
      // Small timeout ensures the menu is rendered before focusing
      setTimeout(() => {
        firstLinkRef.current?.focus();
      }, 50);

      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          setIsOpen(false);
        }
      };
      document.addEventListener('keydown', handleEscape);
      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleEscape);
      };
    } else {
      document.body.style.overflow = '';
      // Return focus when closed
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
    }
  }, [isOpen]);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Collapse when logo + nav + 80px margin > bar width
  const collapsed = useResponsiveCollapse(barRef, {
    childRefs: [logoRef, navRef],
    margin: 80,
  });

  // Check if link is active
  const isActive = (to) => {
    if (to === '/') {
      return pathname === '/' || pathname === '/#home';
    }
    return pathname === to;
  };

  return (
    <>
      {/* ── Backdrop overlay — blocks scroll/click behind menu ────────────
           Renders BEHIND the nav (z-40 < nav z-50).
           Clicking it closes the menu. Scroll is already locked via body overflow. */}
      {isOpen && collapsed && (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-black border-b border-gray-800">

        {/* Full-width bar — logo pinned to left edge, nav pinned to right edge
            Height: 64px on mobile/small screens, 80px on lg+ */}
        <div
          ref={barRef}
          className="flex items-center h-16 lg:h-20 px-6 sm:px-12 lg:px-16"
        >
          {/* Logo — image + text, left edge */}
          <div ref={logoRef} className="flex-shrink-0 flex items-center">
            <Link 
              href="/" 
              className="flex items-center gap-2.5"
            >
              <img
                src={escorbitLogo.src}
                alt="Escorbit"
                className="h-10 lg:h-15 w-auto"
              />
              <span className="text-fluid-nav-logo font-bold text-brand-white tracking-widest uppercase">
                Escorbit
              </span>
            </Link>
          </div>

          {/* Desktop Nav — ml-auto pushes the whole group to the right edge */}
          <div
            ref={navRef}
            className="ml-auto items-center flex gap-8 lg:gap-10"
            style={{ display: collapsed ? 'none' : 'flex' }}
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  href={link.to}
                  className={`
                    relative text-fluid-nav-link font-bold uppercase tracking-widest py-2 transition-colors duration-300
                    ${active ? 'text-brand-white' : 'text-gray-400 hover:text-brand-white'}
                    ${active ? 'after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-brand-white' : ''}
                  `}
                >
                  {link.label}
                </Link>
              );
            })}
            
            {/* Sharp Brutalist CTA Button */}
            <Link 
              href="/contact"
              className="ml-2 bg-brand-white text-brand-black px-6 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
            >
              Book Call
            </Link>
          </div>

          {/* Mobile hamburger — ml-auto pins it to the right edge when collapsed */}
          {collapsed && (
            <div className="ml-auto flex items-center">
              <button
                ref={menuButtonRef}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close mobile menu" : "Open mobile menu"}
                aria-expanded={isOpen}
                className="text-brand-white hover:text-gray-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-white"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          )}
        </div>

        {/* Mobile Nav drawer */}
        {isOpen && collapsed && (
          <div className="bg-brand-black border-t border-gray-800 px-6 sm:px-12 pt-0 pb-8 flex flex-col max-h-[calc(100vh-4rem)] overflow-y-auto">
            {NAV_LINKS.map((link, index) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  href={link.to}
                  ref={index === 0 ? firstLinkRef : null}
                  onClick={() => setIsOpen(false)}
                  className={`
                    block py-5 border-b border-gray-800 text-fluid-nav-link font-bold uppercase tracking-widest transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-white
                    ${active ? 'text-brand-white pl-4 border-l-2 border-l-brand-white' : 'text-gray-400 hover:text-brand-white hover:pl-4 border-l-2 border-l-transparent'}
                  `}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-6 py-4 mt-8 text-[11px] font-bold bg-brand-white text-brand-black uppercase tracking-widest hover:bg-gray-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black"
            >
              Book Strategy Call
            </Link>
          </div>
        )}
      </nav>
    </>
  );
};
