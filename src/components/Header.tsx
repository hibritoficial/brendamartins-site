'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Servicos', href: '#servicos' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-dark-950/95 backdrop-blur-md border-b border-gold-700/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-gold-500 flex items-center justify-center bg-dark-900/80">
              <span className="font-serif text-gold-400 text-lg font-bold">BM</span>
            </div>
            <span className="font-serif text-gold-400 text-xl font-semibold">Brenda Martins</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-dark-200 hover:text-gold-400 transition-colors duration-200 text-sm tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contato"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gold-600 to-gold-500 text-white text-sm font-medium hover:from-gold-500 hover:to-gold-400 transition-all duration-200"
            >
              Fale Conosco
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-gold-400"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-dark-950/98 backdrop-blur-md border-t border-gold-700/20">
          <nav className="flex flex-col px-6 py-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-dark-200 hover:text-gold-400 transition-colors duration-200 text-base py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileOpen(false)}
              className="mt-2 px-6 py-3 rounded-full gradient-gold text-white text-sm font-medium text-center"
            >
              Fale Conosco
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
