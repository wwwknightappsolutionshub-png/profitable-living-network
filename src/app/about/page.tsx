"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiBookOpen, FiAward, FiGlobe, FiExternalLink } from "react-icons/fi";
import AnimatedSection from "@/components/AnimatedSection";
import PageTransition from "@/components/PageTransition";
import { timeline } from "@/lib/data";

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-soft-black to-charcoal-dark" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.4) 0%, transparent 70%)" }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <span className="text-xs tracking-[0.3em] text-gold uppercase">
              About Us
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-ivory mt-4 leading-tight">
              A mission rooted in
              <br />
              <span className="text-gradient-gold">wisdom & purpose</span>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-section" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <AnimatedSection direction="left">
              <div className="space-y-8">
                <div>
                  <h2 className="text-xs tracking-[0.3em] text-gold uppercase mb-4">
                    Our Mission
                  </h2>
                  <p className="text-xl md:text-2xl font-serif text-ivory leading-relaxed">
                    To empower believers across the world with the wisdom and
                    tools they need to live profitably — spiritually, intellectually,
                    professionally, and relationally.
                  </p>
                </div>
                <div className="h-px bg-gradient-to-r from-gold/30 to-transparent" />
                <div>
                  <h2 className="text-xs tracking-[0.3em] text-gold uppercase mb-4">
                    Our Vision
                  </h2>
                  <p className="text-xl md:text-2xl font-serif text-ivory leading-relaxed">
                    A global community of wisdom-driven individuals who transform
                    their world by living out the principles of profitable Christian
                    living.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: FiBookOpen,
                    title: "Wisdom-Centered",
                    desc: "Every program is built on biblical wisdom applied practically",
                  },
                  {
                    icon: FiAward,
                    title: "Academic Rigor",
                    desc: "Grounded in scholarly research and theological depth",
                  },
                  {
                    icon: FiGlobe,
                    title: "Global Reach",
                    desc: "Impacting lives across continents through digital and physical platforms",
                  },
                  {
                    icon: FiArrowRight,
                    title: "Action-Oriented",
                    desc: "Practical strategies that produce measurable transformation",
                  },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -5 }}
                    className="glass-card rounded-xl p-6 space-y-3"
                  >
                    <item.icon className="text-gold" size={24} />
                    <h3 className="text-sm font-medium text-ivory">{item.title}</h3>
                    <p className="text-xs text-ivory/40 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <AnimatedSection className="lg:col-span-5" direction="left">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-gold/10 via-transparent to-gold/5 rounded-2xl blur-xl" />
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-gold/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal flex items-center justify-center">
                    <div className="text-center space-y-4 p-8">
                      <div className="w-32 h-32 mx-auto rounded-full bg-gold/10 border-2 border-gold/20 flex items-center justify-center">
                        <span className="text-4xl font-serif text-gold">PO</span>
                      </div>
                      <p className="text-lg font-serif text-ivory">Peter Olusanjo</p>
                      <p className="text-xs text-ivory/40 tracking-wider uppercase">
                        Founder & Lead Mentor
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <div className="lg:col-span-7 space-y-8">
              <AnimatedSection direction="right">
                <span className="text-xs tracking-[0.3em] text-gold uppercase">
                  Meet The Founder
                </span>
                <h2 className="text-3xl md:text-5xl font-serif text-ivory mt-4 leading-tight">
                  Peter Olusanjo
                </h2>
                <p className="text-ivory/50 mt-6 leading-relaxed">
                  Peter Olusanjo is a thought leader, wisdom teacher, and mentor
                  whose life&apos;s work sits at the intersection of deep spiritual
                  insight and practical excellence. With a background in theology,
                  leadership, and education, Peter brings a unique perspective to
                  the art of profitable living.
                </p>
                <p className="text-ivory/50 mt-4 leading-relaxed">
                  His approach is distinctly intellectual yet profoundly spiritual,
                  drawing from decades of study, ministry, and real-world impact.
                  Through the Profitable Living Network, Peter has mentored thousands
                  of individuals across multiple continents, helping them discover
                  their divine edge and deploy it strategically.
                </p>
                <p className="text-ivory/50 mt-4 leading-relaxed">
                  As an academic, author, and speaker, Peter has contributed to
                  scholarly discourse on faith, leadership, and human development.
                  His work reflects a commitment to raising a generation of believers
                  who think deeply, live purposefully, and lead with wisdom.
                </p>
              </AnimatedSection>

              <AnimatedSection direction="right" delay={0.2}>
                <div className="space-y-4">
                  <h3 className="text-xs tracking-[0.3em] text-gold uppercase">
                    Academic Credentials
                  </h3>
                  <div className="glass-card rounded-xl p-6 space-y-4">
                    <div className="flex items-start gap-4">
                      <FiAward className="text-gold mt-1 shrink-0" size={20} />
                      <div>
                        <p className="text-sm text-ivory">Theologian & Scholar</p>
                        <p className="text-xs text-ivory/40 mt-1">
                          Advanced studies in theology, leadership, and Christian education
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <FiGlobe className="text-gold mt-1 shrink-0" size={20} />
                      <div>
                        <p className="text-sm text-ivory">International Speaker</p>
                        <p className="text-xs text-ivory/40 mt-1">
                          Featured speaker at conferences across Africa, Europe, and the Americas
                        </p>
                      </div>
                    </div>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-gold text-sm hover:text-gold-light transition-colors"
                    >
                      View University Profile <FiExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-section" />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-xs tracking-[0.3em] text-gold uppercase">
              The Journey
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-ivory mt-4">
              A Story of Purpose
            </h2>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/30 via-gold/10 to-transparent" />

            {timeline.map((item, i) => (
              <AnimatedSection
                key={item.year}
                delay={i * 0.1}
                direction={i % 2 === 0 ? "left" : "right"}
                className={`relative flex items-center mb-12 ${
                  i % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`w-full md:w-5/12 ${
                    i % 2 === 0 ? "md:pr-12 text-right" : "md:pl-12 text-left"
                  }`}
                >
                  <div className="glass-card rounded-xl p-6 space-y-2">
                    <span className="text-xs text-gold tracking-wider uppercase">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-serif text-ivory">{item.title}</h3>
                    <p className="text-sm text-ivory/40 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-charcoal border-2 border-gold/50 z-10 hidden md:block" />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark to-soft-black" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-serif text-ivory leading-tight">
              Ready to begin your journey to{" "}
              <span className="text-gradient-gold">profitable living</span>?
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-charcoal-dark font-medium tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300"
              >
                Get In Touch
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-3 px-8 py-4 border border-gold/30 text-gold hover:bg-gold/10 transition-all duration-300 tracking-wider uppercase text-sm"
              >
                View Services
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
