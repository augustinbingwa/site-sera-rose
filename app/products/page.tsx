'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';

const products = [
  {
    id: 'vanilla',
    image: '/images/vanilla-beans.jpg',
    color: 'from-amber-900/80',
  },
  {
    id: 'moringa',
    image: '/images/moringa-product.jpg',
    color: 'from-green-900/80',
  },
  {
    id: 'cocoa',
    image: '/images/cocoa-beans.jpg',
    color: 'from-amber-950/80',
  },
];

export default function ProductsPage() {
  const { t } = useLanguage();

  const productData = {
    vanilla: t.products.vanilla,
    moringa: t.products.moringa,
    cocoa: t.products.cocoa,
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-secondary">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/hero-plantation.jpg')] bg-cover bg-center" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              {t.products.title}
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              {t.products.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => {
              const data = productData[product.id as keyof typeof productData];
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Link href={`/products/${product.id}`}>
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                      <Image
                        src={product.image}
                        alt={data.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${product.color} to-transparent`} />
                      <div className="absolute inset-0 flex flex-col justify-end p-8">
                        <h2 className="text-3xl font-serif font-bold text-white mb-3">
                          {data.title}
                        </h2>
                        <p className="text-white/80 mb-6 line-clamp-2">
                          {data.description}
                        </p>
                        <span className="inline-flex items-center text-white font-medium group-hover:gap-4 transition-all">
                          {data.cta}
                          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
              Why Choose Our Products?
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              We deliver premium quality through sustainable practices and direct farmer partnerships
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: '100% Natural', desc: 'No chemicals or synthetic additives' },
              { title: 'Premium Grade', desc: 'Only the highest quality products' },
              { title: 'Sustainable', desc: 'Eco-friendly farming practices' },
              { title: 'Fair Trade', desc: 'Supporting local farming communities' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm"
              >
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-white/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
              Ready to Order?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us today for pricing, samples, and bulk order inquiries. We offer flexible shipping options to meet your business needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="px-8">
                <Link href="/contact">
                  {t.common.requestQuote}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8">
                <Link href="/export">
                  Learn About Export
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
