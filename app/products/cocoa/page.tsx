'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Award, Leaf, Users, Globe, Check } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';

export default function CocoaPage() {
  const { t } = useLanguage();

  const products = [
    { name: t.cocoaPage.beans, desc: t.cocoaPage.beansDesc },
    { name: t.cocoaPage.powder, desc: t.cocoaPage.powderDesc },
    { name: t.cocoaPage.butter, desc: t.cocoaPage.butterDesc },
    { name: t.cocoaPage.chocolate, desc: t.cocoaPage.chocolateDesc },
  ];

  const regions = [
    { name: 'Bundibugyo District', specialty: 'Fine Flavor Cocoa' },
    { name: 'Mukono District', specialty: 'High Yield Varieties' },
    { name: 'Buikwe District', specialty: 'Organic Certified' },
    { name: 'Jinja District', specialty: 'Traditional Methods' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/images/cocoa-beans.jpg"
            alt="Fine Cocoa"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-950/90 via-amber-950/70 to-amber-950/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <Link
              href="/products"
              className="inline-flex items-center text-white/70 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t.common.backToProducts}
            </Link>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              {t.cocoaPage.hero}
            </h1>
            <p className="text-xl text-white/80 mb-8">
              {t.cocoaPage.heroSubtitle}
            </p>
            <Button asChild size="lg" className="bg-white text-amber-950 hover:bg-white/90">
              <Link href="/contact">
                {t.common.requestQuote}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">50+</div>
              <div className="text-white/80 text-sm">Years of Cocoa Heritage</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">100%</div>
              <div className="text-white/80 text-sm">Organic Practices</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">4</div>
              <div className="text-white/80 text-sm">Growing Regions</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">200+</div>
              <div className="text-white/80 text-sm">Partner Farmers</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Our Cocoa */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
                {t.cocoaPage.aboutTitle}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t.cocoaPage.aboutText}
              </p>
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                {[
                  { icon: Leaf, title: 'Organic Farming', text: 'No synthetic chemicals used' },
                  { icon: Award, title: 'Premium Quality', text: 'Export-grade cocoa beans' },
                  { icon: Users, title: 'Fair Trade', text: 'Supporting local farmers' },
                  { icon: Globe, title: 'Global Export', text: 'Shipped worldwide' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-3 bg-secondary/10 rounded-lg">
                      <item.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/cocoa-beans.jpg"
                  alt="Cocoa processing"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
              {t.cocoaPage.productsTitle}
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl overflow-hidden shadow-lg border border-border group hover:shadow-xl transition-shadow"
              >
                <div className="h-40 bg-gradient-to-br from-amber-100 to-amber-200 relative overflow-hidden flex items-center justify-center">
                  <div className="w-16 h-16 bg-amber-800 rounded-full opacity-50" />
                  <div className="w-12 h-12 bg-amber-900 rounded-full opacity-50 -ml-4" />
                  <div className="w-14 h-14 bg-amber-700 rounded-full opacity-50 -ml-6" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{product.desc}</p>
                  <div className="flex items-center">
                    <Check className="w-5 h-5 text-primary mr-2" />
                    <span className="text-sm text-muted-foreground">Export Quality</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Growing Regions */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
              {t.cocoaPage.regionsTitle}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our cocoa is sourced from premier growing regions across Uganda
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {regions.map((region, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-lg border border-border text-center"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{region.name}</h3>
                <p className="text-sm text-muted-foreground">{region.specialty}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
              Partner With Us for Premium Cocoa
            </h2>
            <p className="text-white/80 mb-8">
              Whether you need raw cocoa beans, powder, or butter, we deliver consistent quality for your business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-white text-secondary hover:bg-white/90 px-8">
                <Link href="/contact">
                  {t.common.requestQuote}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 px-8">
                <Link href="/products">
                  View All Products
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
