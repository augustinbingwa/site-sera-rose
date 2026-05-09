'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Shield, Sparkles, Users, FileCheck, Award, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';

export default function CertificationsPage() {
  const { t } = useLanguage();

  const certifications = [
    {
      icon: Leaf,
      title: t.certifications.sustainable,
      text: t.certifications.sustainableText,
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Sparkles,
      title: t.certifications.natural,
      text: t.certifications.naturalText,
      color: 'bg-amber-100 text-amber-600',
    },
    {
      icon: Shield,
      title: t.certifications.chemicalFree,
      text: t.certifications.chemicalFreeText,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Users,
      title: t.certifications.smallHolder,
      text: t.certifications.smallHolderText,
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  const qualityStandards = [
    'ISO compliant processing facilities',
    'Regular third-party quality audits',
    'Full traceability from farm to export',
    'Moisture content verification',
    'Purity and grade testing',
    'Packaging quality assurance',
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-primary">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/hero-plantation.jpg')] bg-cover bg-center" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
              {t.certifications.title}
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              {t.certifications.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-lg border border-border text-center hover:shadow-xl transition-shadow"
              >
                <div className={`w-20 h-20 ${cert.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <cert.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{cert.title}</h3>
                <p className="text-muted-foreground">{cert.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate of Analysis */}
      <section className="py-24 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                <FileCheck className="w-4 h-4" />
                Available Upon Request
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
                {t.certifications.coaTitle}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {t.certifications.coaText}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our Certificates of Analysis include detailed information about product specifications, purity levels, moisture content, and other quality metrics that matter to your business.
              </p>
              <Button asChild size="lg">
                <Link href="/contact">
                  Request Certificate
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-xl border border-border"
            >
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Quality Standards</h3>
                  <p className="text-muted-foreground">What we guarantee</p>
                </div>
              </div>
              <ul className="space-y-4">
                {qualityStandards.map((standard, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{standard}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quality Promise */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
              Our Quality Promise
            </h2>
            <p className="text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              At SERA - ROSE BOON Ltd, quality is not just a standard - it&apos;s our commitment. Every product that leaves our facility has been carefully inspected, tested, and verified to meet international export standards.
            </p>
            <div className="grid sm:grid-cols-3 gap-8">
              <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                <div className="text-4xl font-serif font-bold mb-2">100%</div>
                <div className="text-white/80">Quality Inspected</div>
              </div>
              <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                <div className="text-4xl font-serif font-bold mb-2">0%</div>
                <div className="text-white/80">Chemical Additives</div>
              </div>
              <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                <div className="text-4xl font-serif font-bold mb-2">100%</div>
                <div className="text-white/80">Traceable Origin</div>
              </div>
            </div>
          </motion.div>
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
              Have Questions About Our Quality?
            </h2>
            <p className="text-muted-foreground mb-8">
              Contact our team for detailed product specifications, certificates, or to schedule a quality review call.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="px-8">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8">
                <Link href="/products">
                  View Products
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
