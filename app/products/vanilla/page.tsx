'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin, Droplets, Award, Leaf, Check } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';

export default function VanillaPage() {
  const { t } = useLanguage();

  const vanillaProducts = [
    { name: t.vanillaPage.gourmet1, desc: t.vanillaPage.gourmet1Desc, size: '20-22 cm' },
    { name: t.vanillaPage.gourmet2, desc: t.vanillaPage.gourmet2Desc, size: '17-19 cm' },
    { name: t.vanillaPage.gourmet3, desc: t.vanillaPage.gourmet3Desc, size: '13-16 cm' },
    { name: t.vanillaPage.powder, desc: t.vanillaPage.powderDesc, size: '250g - 1kg' },
  ];

  const features = [
    { icon: MapPin, title: t.vanillaPage.origin, text: t.vanillaPage.originText },
    { icon: Droplets, title: t.vanillaPage.process, text: t.vanillaPage.processText },
    { icon: Award, title: t.vanillaPage.aroma, text: t.vanillaPage.aromaText },
    { icon: Leaf, title: t.vanillaPage.vanillin, text: t.vanillaPage.vanillinText },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/images/vanilla-beans.jpg"
            alt="Premium Vanilla"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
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
              {t.vanillaPage.hero}
            </h1>
            <p className="text-xl text-white/80 mb-8">
              {t.vanillaPage.heroSubtitle}
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/contact">
                {t.common.requestQuote}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">3.4%</div>
              <div className="text-white/80 text-sm">{t.vanillaPage.vanillinConc}</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">2</div>
              <div className="text-white/80 text-sm">{t.vanillaPage.harvests}</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">100%</div>
              <div className="text-white/80 text-sm">{t.vanillaPage.chemicalFree}</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">100%</div>
              <div className="text-white/80 text-sm">{t.vanillaPage.sustainable}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Our Vanilla */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
              {t.vanillaPage.whyTitle}
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-lg border border-border"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Table */}
      <section className="py-24 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
              {t.vanillaPage.productsTitle}
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vanillaProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl overflow-hidden shadow-lg border border-border group hover:shadow-xl transition-shadow"
              >
                <div className="h-40 bg-gradient-to-br from-amber-100 to-amber-200 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-2 bg-amber-800 rounded-full transform rotate-12" />
                    <div className="w-16 h-2 bg-amber-900 rounded-full transform -rotate-6 ml-2" />
                    <div className="w-18 h-2 bg-amber-700 rounded-full transform rotate-3 ml-1" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{product.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                      {product.size}
                    </span>
                    <Check className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
              Interested in Our Vanilla?
            </h2>
            <p className="text-white/80 mb-8">
              Contact us for samples, pricing, and bulk order inquiries. We offer flexible shipping worldwide.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 px-8">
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
