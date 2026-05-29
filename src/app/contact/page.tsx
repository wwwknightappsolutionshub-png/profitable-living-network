"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiSend,
  FiCheck,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import {
  FaWhatsapp,
  FaYoutube,
  FaXTwitter,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa6";
import AnimatedSection from "@/components/AnimatedSection";
import PageTransition from "@/components/PageTransition";

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-2xl p-12 text-center"
      >
        <div className="w-20 h-20 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-6">
          <FiCheck className="text-gold" size={32} />
        </div>
        <h3 className="text-2xl font-serif text-ivory mb-2">
          Message Sent Successfully!
        </h3>
        <p className="text-ivory/50">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card rounded-2xl p-8 lg:p-10 space-y-6"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
            First Name
          </label>
          <input
            type="text"
            required
            className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors placeholder:text-ivory/20"
            placeholder="John"
          />
        </div>
        <div>
          <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
            Last Name
          </label>
          <input
            type="text"
            required
            className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors placeholder:text-ivory/20"
            placeholder="Doe"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
          Email Address
        </label>
        <input
          type="email"
          required
          className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors placeholder:text-ivory/20"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors placeholder:text-ivory/20"
          placeholder="+234..."
        />
      </div>

      <div>
        <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
          Subject
        </label>
        <select className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors">
          <option value="">Select a subject</option>
          <option value="mentoring">Life Mentoring Inquiry</option>
          <option value="consultation">Consultation Booking</option>
          <option value="speaking">Speaking Engagement</option>
          <option value="partnership">Partnership Opportunity</option>
          <option value="general">General Inquiry</option>
        </select>
      </div>

      <div>
        <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
          Your Message
        </label>
        <textarea
          required
          rows={5}
          className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors resize-none placeholder:text-ivory/20"
          placeholder="Tell us how we can help you..."
        />
      </div>

      <button
        type="submit"
        className="group w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-gold text-charcoal-dark font-medium tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300"
      >
        Send Message
        <FiSend className="group-hover:translate-x-1 transition-transform" size={16} />
      </button>
    </form>
  );
}

function NewsletterSignup() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <div className="glass-card rounded-2xl p-8">
      <h3 className="text-lg font-serif text-ivory mb-2">
        Subscribe to Wisdom Updates
      </h3>
      <p className="text-sm text-ivory/40 mb-6">
        Get weekly wisdom snippets, event updates, and exclusive content
        delivered to your inbox.
      </p>

      {subscribed ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-4"
        >
          <p className="text-gold text-sm">
            You&apos;re subscribed! Check your inbox.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            required
            className="flex-1 bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors placeholder:text-ivory/20"
            placeholder="Your email address"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-gold text-charcoal-dark text-sm font-medium hover:bg-gold-light transition-colors rounded-lg"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-soft-black to-charcoal-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <span className="text-xs tracking-[0.3em] text-gold uppercase">
              Contact Us
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-ivory mt-4 leading-tight">
              Let&apos;s{" "}
              <span className="text-gradient-gold">connect</span>
            </h1>
            <p className="text-ivory/50 mt-6 max-w-2xl text-lg">
              Have a question, need mentoring, or want to book a consultation?
              We&apos;d love to hear from you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <AnimatedSection>
                <ContactForm />
              </AnimatedSection>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <AnimatedSection direction="right">
                <div className="glass-card rounded-2xl p-8 space-y-6">
                  <h3 className="text-lg font-serif text-ivory">
                    Get In Touch
                  </h3>

                  <div className="space-y-4">
                    <a
                      href="mailto:contact@profitablelivingnetwork.com"
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                        <FiMail className="text-gold" size={16} />
                      </div>
                      <div>
                        <p className="text-sm text-ivory group-hover:text-gold transition-colors">
                          Email Us
                        </p>
                        <p className="text-xs text-ivory/40 mt-0.5">
                          contact@profitablelivingnetwork.com
                        </p>
                      </div>
                    </a>

                    <a
                      href="https://wa.me/2341234567890"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0 group-hover:bg-green-500/20 transition-colors">
                        <FaWhatsapp className="text-green-400" size={16} />
                      </div>
                      <div>
                        <p className="text-sm text-ivory group-hover:text-green-400 transition-colors">
                          WhatsApp
                        </p>
                        <p className="text-xs text-ivory/40 mt-0.5">
                          Chat with us directly
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                        <FiPhone className="text-gold" size={16} />
                      </div>
                      <div>
                        <p className="text-sm text-ivory">Phone</p>
                        <p className="text-xs text-ivory/40 mt-0.5">
                          +234 123 456 7890
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                        <FiMapPin className="text-gold" size={16} />
                      </div>
                      <div>
                        <p className="text-sm text-ivory">Location</p>
                        <p className="text-xs text-ivory/40 mt-0.5">
                          Lagos, Nigeria & Online Worldwide
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="right" delay={0.1}>
                <div className="glass-card rounded-2xl p-8">
                  <h3 className="text-lg font-serif text-ivory mb-6">
                    Follow Us
                  </h3>
                  <div className="grid grid-cols-5 gap-3">
                    {[
                      { icon: FaYoutube, href: "#", label: "YouTube", color: "hover:text-red-500" },
                      { icon: FaXTwitter, href: "#", label: "Twitter", color: "hover:text-white" },
                      { icon: FaInstagram, href: "#", label: "Instagram", color: "hover:text-pink-400" },
                      { icon: FaFacebook, href: "#", label: "Facebook", color: "hover:text-blue-500" },
                      { icon: FaWhatsapp, href: "#", label: "WhatsApp", color: "hover:text-green-400" },
                    ].map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className={`w-full aspect-square rounded-xl border border-gold/10 flex items-center justify-center text-ivory/40 ${social.color} transition-all duration-300 hover:border-gold/30`}
                      >
                        <social.icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="right" delay={0.2}>
                <NewsletterSignup />
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
