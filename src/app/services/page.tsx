"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCompass,
  FiShield,
  FiBriefcase,
  FiMic,
  FiUsers,
} from "react-icons/fi";
import AnimatedSection from "@/components/AnimatedSection";
import PageTransition from "@/components/PageTransition";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  compass: FiCompass,
  shield: FiShield,
  briefcase: FiBriefcase,
  mic: FiMic,
  users: FiUsers,
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-soft-black to-charcoal-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <span className="text-xs tracking-[0.3em] text-gold uppercase">
              Our Services
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-ivory mt-4 leading-tight">
              Wisdom-centered
              <br />
              <span className="text-gradient-gold">services & offerings</span>
            </h1>
            <p className="text-ivory/50 mt-6 max-w-2xl text-lg leading-relaxed">
              Comprehensive services designed to transform every dimension of
              your life through biblical wisdom and practical strategies.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || FiCompass;
              const isEven = i % 2 === 0;

              return (
                <AnimatedSection
                  key={service.slug}
                  delay={i * 0.1}
                  direction={isEven ? "left" : "right"}
                >
                  <Link href={`/services/${service.slug}`}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
                    >
                      <div
                        className={`grid lg:grid-cols-12 gap-0 ${
                          isEven ? "" : "direction-rtl"
                        }`}
                      >
                        <div
                          className={`lg:col-span-4 p-8 lg:p-12 flex items-center justify-center bg-gradient-to-br from-charcoal to-charcoal-light ${
                            isEven ? "" : "lg:order-2"
                          }`}
                        >
                          <div className="text-center space-y-4">
                            <div className="w-20 h-20 mx-auto rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                              <Icon className="text-gold" size={32} />
                            </div>
                            <p className="text-xs text-ivory/30 tracking-wider uppercase">
                              {String(i + 1).padStart(2, "0")}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`lg:col-span-8 p-8 lg:p-12 ${
                            isEven ? "" : "lg:order-1"
                          }`}
                        >
                          <h3 className="text-2xl md:text-3xl font-serif text-ivory group-hover:text-gold transition-colors duration-300">
                            {service.title}
                          </h3>
                          <p className="text-ivory/50 mt-4 leading-relaxed">
                            {service.shortDescription}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-6">
                            {service.features.slice(0, 3).map((feature) => (
                              <span
                                key={feature}
                                className="text-xs px-3 py-1 rounded-full bg-gold/5 border border-gold/10 text-gold/70"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                          <div className="mt-8 flex items-center gap-2 text-gold text-sm tracking-wider uppercase group-hover:gap-3 transition-all duration-300">
                            Learn More & Inquire
                            <FiArrowRight />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark to-soft-black" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-serif text-ivory leading-tight">
              Not sure which service is right for you?
            </h2>
            <p className="text-ivory/50 mt-4">
              Book a free discovery call and let&apos;s explore how we can help.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-charcoal-dark font-medium tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 mt-8"
            >
              Book Free Discovery Call
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
