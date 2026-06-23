"use client";
import Link from 'next/link';

const NAV_COLS = [
  {
    heading: 'Solutions',
    links: [
      { label: 'Marketplace', to: '/solutions' },
      { label: 'Website',     to: '/solutions' },
      { label: 'Growth',      to: '/solutions' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About',   to: '/about'   },
      { label: 'Process', to: '/about'   },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Twitter',   href: '#' },
      { label: 'LinkedIn',  href: '#' },
      { label: 'Instagram', href: '#' },
    ],
  },
];

export const Footer = () => (
  <footer className="w-full bg-black border-t border-zinc-900 text-white">
    {/* Main container: stacks on mobile, side-by-side on tablet/desktop */}
    <div className="flex flex-col md:flex-row min-h-[300px]">
      
      {/* Brand panel (takes exactly 25% on desktop) */}
      <div className="w-full md:w-1/4 p-6 sm:p-8 md:p-12 flex flex-col justify-between gap-6 sm:gap-8 border-b md:border-b-0 md:border-r border-zinc-900">
        <div>
          <span className="text-lg md:text-xl font-bold tracking-[0.15em] uppercase block mb-4">
            Escorbit
          </span>
          <p className="text-sm text-zinc-400 leading-relaxed tracking-wide">
            Helping businesses<br className="hidden md:inline" /> escape their orbit.
          </p>
        </div>
      </div>

      {/* Navigation and Copyright panel (takes exactly 75% on desktop) */}
      <div className="flex-1 flex flex-col justify-between">
        
        {/* Navigation grid: spans full available width, distributing space evenly */}
        <div className="grid grid-cols-2 sm:grid-cols-3 p-6 sm:p-8 md:p-12 gap-6 sm:gap-8 md:gap-12 w-full">
          {NAV_COLS.map((col) => (
            <div key={col.heading}>
              <span className="text-xs tracking-[0.18em] uppercase font-bold text-zinc-500 mb-5 block">
                {col.heading}
              </span>
              <ul className="space-y-3 list-none p-0 m-0">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        href={link.href}
                        className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.to}
                        className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright bar — sitting at the bottom */}
        <div className="border-t border-zinc-900/60 p-6 sm:p-8 md:px-12 py-5 sm:py-6">
          <p className="text-sm text-zinc-400 font-medium tracking-wide">
            © 2026 ESCORBIT. All rights reserved.
          </p>
        </div>
      </div>
      
    </div>
  </footer>
);
