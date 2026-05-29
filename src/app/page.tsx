"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FiArrowRight,
  FiPlay,
  FiBookOpen,
  FiUsers,
  FiCalendar,
} from "react-icons/fi";
import AnimatedSection from "@/components/AnimatedSection";
import WisdomCarousel from "@/components/WisdomCarousel";
import { services, videos } from "@/lib/data";

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-soft-black via-charcoal-dark to-charcoal" />
        <motion.div
          className="absolute top-20 -left-40 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.3) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 -right-40 w-[500px] h-[500px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.2) 0%, transparent 70%)",
          }}
          animate={{ scale: [1.1, 1, 1.1], rotate: [0, -5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 opacity-5">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px bg-gold/30"
              style={{
                left: `${(i + 1) * 5}%`,
                height: "100%",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.3, 0] }}
              transition={{
                duration: 4,
                delay: i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        style={{ opacity, scale, y }}
        className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 w-full"
      >
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-xs tracking-[0.2em] text-gold uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-gold" />
                Wisdom-Centered Living
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-serif leading-[1.1] tracking-tight"
            >
              <span className="text-ivory">Belonging to God</span>
              <br />
              <span className="text-gradient-gold">gives you an edge</span>
              <br />
              <span className="text-ivory/80">in life.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-ivory/50 max-w-lg leading-relaxed"
            >
              You only need to know how to make it count. Discover the wisdom,
              mentoring, and community that transforms potential into purpose.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-charcoal-dark font-medium tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300"
              >
                Join Community
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/media"
                className="group inline-flex items-center gap-3 px-8 py-4 border border-gold/30 text-gold hover:bg-gold/10 transition-all duration-300 tracking-wider uppercase text-sm"
              >
                <FiPlay size={16} />
                Watch Teachings
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-gold/10 via-transparent to-gold/5 rounded-2xl blur-xl" />
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-gold/10">
                <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-6 p-8">
                      <div className="w-24 h-24 mx-auto rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                        <FiBookOpen className="text-gold" size={32} />
                      </div>
                      <p className="text-sm text-ivory/40 tracking-wider uppercase">
                        Peter Olusanjo
                      </p>
                      <p className="text-xs text-ivory/30 max-w-[200px] mx-auto">
                        Wisdom Teacher • Mentor • Author • Speaker
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 glass-card rounded-xl p-4 animate-float">
                <p className="text-xs text-gold tracking-wider">NEXT EVENT</p>
                <p className="text-sm text-ivory mt-1">School of Wisdom</p>
                <p className="text-xs text-ivory/40 mt-0.5">
                  Third Friday Monthly
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border border-gold/30 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-gold/50" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function MissionSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-section" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="space-y-6">
              <span className="text-xs tracking-[0.3em] text-gold uppercase">
                Our Mission
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-ivory leading-tight">
                Empowering believers to live{" "}
                <span className="text-gradient-gold">profitably</span> in every
                dimension
              </h2>
              <p className="text-ivory/50 leading-relaxed">
                The Profitable Living Network exists to bridge the gap between
                spiritual depth and practical excellence. Through wisdom-centered
                mentoring, strategic consultancy, and transformative teaching, we
                equip individuals to discover their divine edge and deploy it
                effectively in every area of life.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors duration-300 text-sm tracking-wider uppercase group"
              >
                Learn More About Us
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: FiBookOpen, label: "Wisdom Teaching", value: "100+" },
                { icon: FiUsers, label: "Lives Impacted", value: "5,000+" },
                { icon: FiCalendar, label: "Events Hosted", value: "200+" },
                { icon: FiPlay, label: "Video Teachings", value: "50+" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -5 }}
                  className="glass-card rounded-xl p-6 text-center space-y-3"
                >
                  <stat.icon className="mx-auto text-gold" size={24} />
                  <p className="text-2xl font-serif text-ivory">{stat.value}</p>
                  <p className="text-xs text-ivory/40 tracking-wider uppercase">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function FeaturedServicesSection() {
  return (
    <section className="relative py-32">
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] text-gold uppercase">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-ivory mt-4">
            Services & Offerings
          </h2>
          <p className="text-ivory/50 mt-4 max-w-2xl mx-auto">
            Comprehensive wisdom-centered services designed to transform every
            dimension of your life.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 3).map((service, i) => (
            <AnimatedSection key={service.slug} delay={i * 0.1}>
              <Link href={`/services/${service.slug}`}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="glass-card rounded-xl p-8 h-full group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                    <FiBookOpen className="text-gold" size={20} />
                  </div>
                  <h3 className="text-xl font-serif text-ivory mb-3 group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ivory/40 leading-relaxed">
                    {service.shortDescription}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-gold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn More <FiArrowRight size={14} />
                  </div>
                </motion.div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 border border-gold/30 text-gold hover:bg-gold/10 transition-all duration-300 tracking-wider uppercase text-sm"
          >
            View All Services
            <FiArrowRight />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

function FeaturedVideosSection() {
  const featuredVideos = videos.filter((v) => v.featured);

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-section" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div>
            <span className="text-xs tracking-[0.3em] text-gold uppercase">
              Featured Teachings
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-ivory mt-4">
              Recent Messages
            </h2>
          </div>
          <Link
            href="/media"
            className="mt-4 lg:mt-0 inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors duration-300 text-sm tracking-wider uppercase group"
          >
            View All Media
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {featuredVideos.map((video, i) => (
            <AnimatedSection key={video.id} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -5 }}
                className="glass-card rounded-xl overflow-hidden group"
              >
                <div className="relative aspect-video bg-charcoal">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-charcoal-dark to-charcoal">
                    <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center group-hover:bg-gold/30 transition-colors duration-300">
                      <FiPlay className="text-gold ml-1" size={24} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs text-gold tracking-wider uppercase">
                    {video.category}
                  </span>
                  <h3 className="text-lg font-serif text-ivory mt-2 group-hover:text-gold transition-colors duration-300">
                    {video.title}
                  </h3>
                  <p className="text-sm text-ivory/40 mt-2">
                    {video.description}
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark to-soft-black" />
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 60%)",
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <AnimatedSection>
          <span className="text-xs tracking-[0.3em] text-gold uppercase">
            Ready to Begin?
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-ivory mt-6 leading-tight">
            Your journey to a{" "}
            <span className="text-gradient-gold">profitable life</span> starts
            with a single step
          </h2>
          <p className="text-ivory/50 mt-6 max-w-2xl mx-auto leading-relaxed">
            Whether you need mentoring, consultancy, or simply want to join a
            community of wisdom seekers, we are here for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-charcoal-dark font-medium tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300"
            >
              Book Consultation
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center gap-3 px-8 py-4 border border-gold/30 text-gold hover:bg-gold/10 transition-all duration-300 tracking-wider uppercase text-sm"
            >
              <FiCalendar size={16} />
              View Events
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <WisdomCarousel />
      <MissionSection />
      <FeaturedServicesSection />
      <FeaturedVideosSection />
      <CTASection />
    </>
  );
}
