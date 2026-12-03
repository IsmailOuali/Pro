'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

import Logo from './Logo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Qualité Système', href: '/qualite-systeme' },
    { name: 'Qualité Projet', href: '/qualite-projet' },
    { name: 'Audit Interne et Externe', href: '/audit' },
  ];

  return (
    <>
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? 'bg-white backdrop-blur-md shadow-sm border-gray-100 py-4 text-[#1e2d3d]' 
          : 'bg-transparent border-transparent py-4 lg:py-6 text-white'
      }`}
    >
      <div className="max-w-[90rem] mx-auto px-4 md:px-12 w-full flex items-center justify-between font-sans">
        
        {/* Left Nav - Menu Icon (Mobile) & Links (Desktop) */}
        <div className="flex-1 flex justify-start items-center">
          <button 
            className="lg:hidden p-2 -ml-2 text-current"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            <Link 
              href="/"
              className="text-[11px] uppercase tracking-widest font-medium transition-all relative py-6 hover:text-[#2a7de1] opacity-90"
            >
              Accueil
            </Link>
            
            <div className="relative group py-6">
              <button 
                className="text-[11px] uppercase tracking-widest font-medium transition-all flex items-center gap-1 hover:text-[#2a7de1] opacity-90"
              >
                Prestations
                <svg className="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div className="absolute top-full left-0 w-64 bg-white/95 backdrop-blur-md shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col transform translate-y-2 group-hover:translate-y-0">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    className="px-6 py-4 text-[11px] uppercase tracking-widest font-medium transition-all hover:bg-[#FAFAFA] text-[#4a6072] hover:text-[#2a7de1]"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link 
              href="/a-propos"
              className="text-[11px] uppercase tracking-widest font-medium transition-all relative py-6 hover:text-[#2a7de1] opacity-90"
            >
              A propos
            </Link>
          </nav>
        </div>

        {/* Center Logo */}
        <div className="flex-none flex flex-col items-center justify-center px-2 text-center">
          <Link href="/" className="flex flex-col items-center gap-2 group">
            <Logo variant={scrolled ? 'dark' : 'light'} className={`w-auto transition-all duration-500 ${pathname === '/' && !scrolled ? 'h-10 md:h-14' : 'h-6 md:h-8'}`} />
            <div className={`font-heading text-center transition-all duration-500 max-w-[280px] lg:max-w-none whitespace-normal lg:whitespace-nowrap ${
              pathname === '/' && !scrolled
                ? 'opacity-0 max-h-0 overflow-hidden'
                : scrolled
                  ? 'opacity-100 max-h-10 text-[8px] md:text-[10px] text-[#4a6072]'
                  : 'opacity-100 max-h-10 text-[9px] md:text-xs text-white/80'
            }`}>
              « Respecter est une exigence, démontrer est une compétence&nbsp;»
            </div>
          </Link>
        </div>

        {/* Right Nav */}
        <div className="flex-1 flex justify-end items-center">
          <div className="hidden lg:block">
            <Link 
              href="/contact"
              className="text-[11px] uppercase tracking-widest font-medium transition-all relative py-2 hover:text-[#2a7de1] opacity-90"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-2xl transition-all duration-300 overflow-hidden lg:hidden ${
          menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col p-6 space-y-4">
          <Link 
            href="/"
            onClick={() => setMenuOpen(false)}
            className="text-xs uppercase tracking-widest font-medium text-[#4a6072] hover:text-[#2a7de1]"
          >
            Accueil
          </Link>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-xs uppercase tracking-widest font-medium text-[#4a6072] hover:text-[#2a7de1]"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/a-propos"
            onClick={() => setMenuOpen(false)}
            className="text-xs uppercase tracking-widest font-medium text-[#4a6072] hover:text-[#2a7de1]"
          >
            A propos
          </Link>
          <div className="pt-4 pb-2">
            <Link 
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="text-xs uppercase tracking-widest font-medium text-[#263c55]"
            >
              Contact
            </Link>
          </div>
        </nav>
      </div>
    </header>

    {/* Mobile Backdrop — close menu on tap outside (z-40: above page content, below header z-50) */}
    {menuOpen && (
      <div 
        className="fixed inset-0 z-40 lg:hidden"
        onClick={() => setMenuOpen(false)}
      />
    )}
    </>
  );
}
