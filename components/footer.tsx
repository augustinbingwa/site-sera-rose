'use client';

import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#222222] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold tracking-tight mb-4">
              <span className="font-serif">SERA</span>
              <span className="text-secondary font-light"> - ROSE BOON</span>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              {t.footer.description}
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-primary" />
                <span>51 William Street, Kampala, Uganda</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:seraphine.ngaruko@chimio.net" className="hover:text-white transition-colors">
                  seraphine.ngaruko@chimio.net
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:+257795706333" className="hover:text-white transition-colors">
                  +257 79 570 633
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t.footer.quickLinks}</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-white/70 hover:text-white transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/70 hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/certifications" className="text-white/70 hover:text-white transition-colors">
                  {t.nav.certifications}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-white/70 hover:text-white transition-colors">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="/export" className="text-white/70 hover:text-white transition-colors">
                  {t.nav.export}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t.footer.products}</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-white/70 hover:text-white transition-colors">
                  {t.common.viewAll}
                </Link>
              </li>
              <li>
                <Link href="/products/vanilla" className="text-white/70 hover:text-white transition-colors">
                  {t.nav.vanilla}
                </Link>
              </li>
              <li>
                <Link href="/products/moringa" className="text-white/70 hover:text-white transition-colors">
                  {t.nav.moringa}
                </Link>
              </li>
              <li>
                <Link href="/products/cocoa" className="text-white/70 hover:text-white transition-colors">
                  {t.nav.cocoa}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t.footer.newsletter}</h3>
            <p className="text-white/70 mb-4">
              {t.footer.newsletterText}
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder={t.footer.emailPlaceholder}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-primary text-white placeholder:text-white/50"
              />
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                {t.footer.subscribe}
              </Button>
            </form>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/50">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
