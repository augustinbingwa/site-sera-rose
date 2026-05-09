'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';

export function Header() {
  const { locale, setLocale, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    {
      href: '/products',
      label: t.nav.products,
      submenu: [
        { href: '/products/vanilla', label: t.nav.vanilla },
        { href: '/products/moringa', label: t.nav.moringa },
        { href: '/products/cocoa', label: t.nav.cocoa },
      ],
    },
    { href: '/certifications', label: t.nav.certifications },
    { href: '/gallery', label: t.nav.gallery },
    { href: '/export', label: t.nav.export },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className={`text-2xl font-bold tracking-tight transition-colors ${
              isScrolled ? 'text-primary' : 'text-white'
            }`}>
              <span className="font-serif">SERA</span>
              <span className="text-secondary font-light"> - ROSE BOON</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.href} className="relative group">
                {link.submenu ? (
                  <button
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${
                      isScrolled ? 'text-foreground hover:text-primary' : 'text-white/90 hover:text-white'
                    }`}
                    onMouseEnter={() => setIsProductsOpen(true)}
                    onMouseLeave={() => setIsProductsOpen(false)}
                  >
                    {link.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      isScrolled ? 'text-foreground hover:text-primary' : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                )}

                {/* Dropdown */}
                {link.submenu && (
                  <AnimatePresence>
                    {isProductsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl border border-border overflow-hidden min-w-[180px]"
                        onMouseEnter={() => setIsProductsOpen(true)}
                        onMouseLeave={() => setIsProductsOpen(false)}
                      >
                        <Link
                          href={link.href}
                          className="block px-4 py-3 text-sm text-foreground hover:bg-primary hover:text-white transition-colors border-b border-border"
                        >
                          {t.common.viewAll}
                        </Link>
                        {link.submenu.map((sublink) => (
                          <Link
                            key={sublink.href}
                            href={sublink.href}
                            className="block px-4 py-3 text-sm text-foreground hover:bg-primary hover:text-white transition-colors"
                          >
                            {sublink.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Selector */}
            <button
              onClick={() => setLocale(locale === 'en' ? 'fr' : 'en')}
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                isScrolled 
                  ? 'bg-muted text-foreground hover:bg-primary hover:text-white' 
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Globe className="w-4 h-4" />
              {locale === 'en' ? 'FR' : 'EN'}
            </button>

            {/* Contact Button */}
            <Button
              asChild
              className={`${
                isScrolled 
                  ? 'bg-primary text-white hover:bg-primary/90' 
                  : 'bg-white text-primary hover:bg-white/90'
              }`}
            >
              <Link href="/contact">{t.nav.contactUs}</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-foreground' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-foreground' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-border"
          >
            <nav className="px-4 py-4">
              {navLinks.map((link) => (
                <div key={link.href}>
                  {link.submenu ? (
                    <>
                      <Link
                        href={link.href}
                        className="block py-3 text-foreground font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                      <div className="pl-4 border-l-2 border-primary/20">
                        {link.submenu.map((sublink) => (
                          <Link
                            key={sublink.href}
                            href={sublink.href}
                            className="block py-2 text-muted-foreground hover:text-primary"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {sublink.label}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className="block py-3 text-foreground font-medium hover:text-primary"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}

              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
                <button
                  onClick={() => setLocale(locale === 'en' ? 'fr' : 'en')}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-foreground"
                >
                  <Globe className="w-4 h-4" />
                  {locale === 'en' ? 'Français' : 'English'}
                </button>
                <Button asChild className="flex-1">
                  <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                    {t.nav.contactUs}
                  </Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
