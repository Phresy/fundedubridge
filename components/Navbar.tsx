"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: "The Mission", href: "/#mission" },
    { name: "How it Works", href: "/#process" },
  ];

  return (
    <header className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
      scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-slate-100 py-4' : 'bg-transparent py-6'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-2 h-8 bg-bridge-navy group-hover:bg-bridge-emerald transition-colors" />
          <span className="text-sm font-black tracking-[0.3em] uppercase text-bridge-navy">
            Fundedubridge
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-12">
          {links.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-[10px] font-bold tracking-[0.2em] uppercase text-bridge-navy hover:text-bridge-emerald transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/apply" 
            className="bg-bridge-navy text-white px-8 py-3 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-bridge-emerald transition-all"
          >
            Request a Laptop
          </Link>
        </div>

        {/* MOBILE MENU TRIGGER */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1.5 z-[110] relative"
          aria-label="Toggle Menu"
        >
          <div className={`w-6 h-0.5 bg-bridge-navy transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-bridge-navy transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-bridge-navy transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>

        {/* MOBILE OVERLAY */}
        <div className={`fixed inset-0 bg-white z-[105] flex flex-col justify-center items-center gap-10 transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          {links.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-4xl font-serif italic text-bridge-navy hover:text-bridge-emerald transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/apply"
            onClick={() => setIsOpen(false)}
            className="mt-4 bg-bridge-navy text-white px-12 py-5 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-bridge-emerald transition-all"
          >
            Apply for Laptop
          </Link>
        </div>
      </nav>
    </header>
  );
}