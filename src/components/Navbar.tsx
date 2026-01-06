'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check if scrolled past hero section (approximately 100vh)
      const heroHeight = window.innerHeight;
      setScrolled(window.scrollY > heroHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${
        scrolled 
          ? 'bg-tem-dark-1 backdrop-blur-sm shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link 
          href="/" 
          className={`font-semibold text-lg transition-colors duration-300 hover:text-tem-accent ${
            scrolled ? 'text-white' : 'text-white'
          }`}
        >
          TemporaLabs
        </Link>
        <div className="flex items-center gap-6 md:gap-8">
          <div className="hidden md:flex items-center gap-6">
            <a 
              href="#" 
              className={`transition-colors text-sm font-medium ${
                scrolled 
                  ? 'text-white/80 hover:text-white' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              About
            </a>
            <a 
              href="#" 
              className={`transition-colors text-sm font-medium ${
                scrolled 
                  ? 'text-white/80 hover:text-white' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Contact
            </a>
            <a 
              href="#" 
              className={`transition-colors text-sm font-medium ${
                scrolled 
                  ? 'text-white/80 hover:text-white' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Terms
            </a>
          </div>
          <Link 
            href="/dashboard/overview"
            className="px-4 py-2 rounded-lg bg-tem-accent text-tem-dark-1 font-semibold text-sm hover:bg-tem-accent-soft transition-colors"
          >
            APP
          </Link>
        </div>
      </div>
    </nav>
  );
}

