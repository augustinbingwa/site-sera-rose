'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pill, Leaf, Droplet, Apple, Heart, Shield, Zap, Sun } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';

export default function MoringaPage() {
  const { t } = useLanguage();

  const benefits = [
    { icon: Pill, title: t.moringaPage.vitamins, text: t.moringaPage.vitaminsText },
    { icon: Shield, title: t.moringaPage.antioxidants, text: t.moringaPage.antioxidantsText },
    { icon: Zap, title: t.moringaPage.minerals, text: t.moringaPage.mineralsText },
    { icon: Apple, title: t.moringaPage.protein, text: t.moringaPage.proteinText },
  ];

  const products = [
    { name: t.moringaPage.powder, desc: t.moringaPage.powderDesc, icon: Leaf },
    { name: t.moringaPage.tea, desc: t.moringaPage.teaDesc, icon: Sun },
    { name: t.moringaPage.capsules, desc: t.moringaPage.capsulesDesc, icon: Pill },
    { name: t.moringaPage.leaves, desc: t.moringaPage.leavesDesc, icon: Leaf },
    { name: t.moringaPage.oil, desc: t.moringaPage.oilDesc, icon: Droplet },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/images/moringa-product.jpg"
            alt="Moringa Products"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 via-green-900/70 to-green-900/50" />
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
              {t.moringaPage.hero}
            </h1>
            <p className="text-xl text-white/80 mb-8">
              {t.moringaPage.heroSubtitle}
            </p>
            <Button asChild size="lg" className="bg-white text-green-900 hover:bg-white/90">
              <Link href="/contact">
                {t.common.requestQuote}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Nutritional Benefits */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              The Miracle Tree
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
              {t.moringaPage.benefitsTitle}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Moringa Oleifera is one of the most nutrient-dense plants on Earth, offering incredible health benefits.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-lg border border-border text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Stats */}
      <section className="py-16 bg-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">7x</div>
              <div className="text-white/80 text-sm">More Vitamin C than Oranges</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">4x</div>
              <div className="text-white/80 text-sm">More Calcium than Milk</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">3x</div>
              <div className="text-white/80 text-sm">More Potassium than Bananas</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-serif font-bold">92</div>
              <div className="text-white/80 text-sm">Nutrients & Compounds</div>
            </div>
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
              {t.moringaPage.productsTitle}
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-lg border border-border text-center hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <product.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{product.name}</h3>
                <p className="text-muted-foreground text-sm">{product.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Wellness Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
                Nature&apos;s Complete Superfood
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Moringa has been used for centuries in traditional medicine across Africa and Asia. Today, modern science has confirmed what ancient healers knew - Moringa is truly a miracle plant.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Supports immune system function',
                  'Promotes healthy energy levels',
                  'Aids in healthy inflammation response',
                  'Supports cardiovascular health',
                  'Promotes healthy skin and hair',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <Heart className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg">
                <Link href="/contact">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="/images/moringa-product.jpg"
                  alt="Moringa wellness"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
              Ready to Experience Moringa?
            </h2>
            <p className="text-white/80 mb-8">
              Contact us for wholesale pricing, samples, and custom packaging options.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-white text-green-700 hover:bg-white/90 px-8">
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
