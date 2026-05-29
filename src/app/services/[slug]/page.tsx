"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { FiArrowRight, FiArrowLeft, FiCheck, FiSend } from "react-icons/fi";
import AnimatedSection from "@/components/AnimatedSection";
import PageTransition from "@/components/PageTransition";
import { services } from "@/lib/data";
import { useState } from "react";

function InquiryForm({ serviceTitle }: { serviceTitle: string }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="glass-card rounded-2xl p-8 lg:p-10">
      <h3 className="text-xl font-serif text-ivory mb-2">
        Inquire About {serviceTitle}
      </h3>
      <p className="text-sm text-ivory/40 mb-8">
        Fill out the form below and we&apos;ll get back to you within 24 hours.
      </p>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-4">
            <FiCheck className="text-gold" size={24} />
          </div>
          <p className="text-ivory text-lg">Thank you for your inquiry!</p>
          <p className="text-ivory/40 text-sm mt-2">
            We&apos;ll be in touch shortly.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors"
              placeholder="+234..."
            />
          </div>
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Your Message
            </label>
            <textarea
              required
              rows={4}
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors resize-none"
              placeholder="Tell us about your needs..."
            />
          </div>
          <button
            type="submit"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-charcoal-dark font-medium tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 w-full justify-center"
          >
            Submit Inquiry
            <FiSend className="group-hover:translate-x-1 transition-transform" size={16} />
          </button>
        </form>
      )}
    </div>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <PageTransition>
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-soft-black to-charcoal-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-gold text-sm tracking-wider uppercase mb-8 hover:text-gold-light transition-colors"
            >
              <FiArrowLeft size={14} />
              All Services
            </Link>
            <h1 className="text-4xl md:text-6xl font-serif text-ivory leading-tight">
              {service.title}
            </h1>
            <p className="text-ivory/50 mt-6 text-lg max-w-3xl leading-relaxed">
              {service.shortDescription}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-12">
              <AnimatedSection>
                <h2 className="text-xs tracking-[0.3em] text-gold uppercase mb-4">
                  Overview
                </h2>
                <p className="text-ivory/60 leading-relaxed text-lg">
                  {service.fullDescription}
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <h2 className="text-xs tracking-[0.3em] text-gold uppercase mb-6">
                  What&apos;s Included
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.features.map((feature, i) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 glass-card rounded-lg p-4"
                    >
                      <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                        <FiCheck className="text-gold" size={12} />
                      </div>
                      <span className="text-sm text-ivory/70">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="glass-card rounded-2xl p-8 text-center">
                  <h3 className="text-lg font-serif text-ivory mb-2">
                    Ready to get started?
                  </h3>
                  <p className="text-sm text-ivory/40 mb-6">
                    Book a consultation or fill out the inquiry form
                  </p>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-charcoal-dark font-medium tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300"
                  >
                    Book Consultation
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-5">
              <AnimatedSection direction="right" delay={0.2}>
                <div className="sticky top-28">
                  <InquiryForm serviceTitle={service.title} />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
