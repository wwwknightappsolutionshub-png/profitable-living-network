"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiYoutube,
  FiInstagram,
  FiFacebook,
  FiMail,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaWhatsapp, FaXTwitter } from "react-icons/fa6";

const footerLinks = {
  explore: [
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Our Services" },
    { href: "/events", label: "Events" },
    { href: "/media", label: "Media Library" },
  ],
  services: [
    { href: "/services/life-mentoring", label: "Life Mentoring" },
    { href: "/services/private-consultancy", label: "Private Consultancy" },
    { href: "/services/business-consultancy", label: "Business Consultancy" },
    { href: "/services/speaking-engagements", label: "Speaking Engagements" },
  ],
  connect: [
    { href: "/contact", label: "Contact Us" },
    { href: "/contact", label: "Book Consultation" },
    { href: "/events", label: "Upcoming Events" },
    { href: "/media", label: "Watch Teachings" },
  ],
};

const socialLinks = [
  { icon: FiYoutube, href: "#", label: "YouTube" },
  { icon: FaXTwitter, href: "#", label: "Twitter" },
  { icon: FiInstagram, href: "#", label: "Instagram" },
  { icon: FiFacebook, href: "#", label: "Facebook" },
  { icon: FaWhatsapp, href: "#", label: "WhatsApp" },
  { icon: FiMail, href: "mailto:contact@profitablelivingnetwork.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative bg-soft-black border-t border-gold/10">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark/50 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold tracking-wider text-ivory">
                PLN
              </span>
              <span className="block text-xs tracking-[0.3em] text-gold uppercase mt-1">
                Profitable Living Network
              </span>
            </Link>
            <p className="mt-6 text-ivory/50 text-sm leading-relaxed max-w-sm">
              A wisdom-centered platform for Christian mentoring, consultancy,
              and transformational teaching. Empowering believers to live
              profitably in every dimension.
            </p>

            <div className="flex items-center gap-3 mt-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-ivory/50 hover:text-gold hover:border-gold/50 transition-all duration-300"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-gold uppercase mb-6">
              Explore
            </h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/50 hover:text-ivory transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.label}
                    <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={12} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-gold uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/50 hover:text-ivory transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.label}
                    <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={12} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-gold uppercase mb-6">
              Connect
            </h4>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/50 hover:text-ivory transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.label}
                    <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={12} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent my-12"
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory/30 tracking-wider">
            &copy; {new Date().getFullYear()} Profitable Living Network. All
            rights reserved.
          </p>
          <p className="text-xs text-ivory/30 tracking-wider italic">
            &ldquo;Belonging to God gives you an edge in life.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
