"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiCalendar,
  FiClock,
  FiVideo,
  FiArrowRight,
  FiRepeat,
} from "react-icons/fi";
import AnimatedSection from "@/components/AnimatedSection";
import PageTransition from "@/components/PageTransition";
import { events } from "@/lib/data";

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const getNextThirdFriday = useCallback(() => {
    const now = new Date();
    let year = now.getFullYear();
    let month = now.getMonth();

    for (let attempt = 0; attempt < 3; attempt++) {
      const firstDay = new Date(year, month, 1);
      let fridayCount = 0;
      const d = new Date(firstDay);

      while (d.getMonth() === month) {
        if (d.getDay() === 5) {
          fridayCount++;
          if (fridayCount === 3) {
            d.setHours(18, 0, 0, 0);
            if (d > now) return d;
            break;
          }
        }
        d.setDate(d.getDate() + 1);
      }

      month++;
      if (month > 11) {
        month = 0;
        year++;
      }
    }

    return new Date();
  }, []);

  useEffect(() => {
    const update = () => {
      const target = getNextThirdFriday();
      const diff = target.getTime() - Date.now();
      if (diff <= 0) return;

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [getNextThirdFriday]);

  return (
    <div className="grid grid-cols-4 gap-4">
      {[
        { value: timeLeft.days, label: "Days" },
        { value: timeLeft.hours, label: "Hours" },
        { value: timeLeft.minutes, label: "Minutes" },
        { value: timeLeft.seconds, label: "Seconds" },
      ].map((item) => (
        <div key={item.label} className="text-center">
          <motion.div
            key={item.value}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="glass-card rounded-xl p-4 lg:p-6"
          >
            <span className="text-2xl lg:text-4xl font-serif text-gold">
              {String(item.value).padStart(2, "0")}
            </span>
          </motion.div>
          <span className="text-xs text-ivory/40 tracking-wider uppercase mt-2 block">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function CalendarView() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const monthName = new Date(year, month).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const isMonday = (day: number) => new Date(year, month, day).getDay() === 1;
  const isThirdFriday = (day: number) => {
    const d = new Date(year, month, day);
    if (d.getDay() !== 5) return false;
    let count = 0;
    for (let i = 1; i <= day; i++) {
      if (new Date(year, month, i).getDay() === 5) count++;
    }
    return count === 3;
  };

  return (
    <div className="glass-card rounded-2xl p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-serif text-ivory">{monthName}</h3>
        <FiCalendar className="text-gold" size={20} />
      </div>

      <div className="grid grid-cols-7 gap-1">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div
            key={day}
            className="text-center text-xs text-ivory/30 tracking-wider uppercase py-2"
          >
            {day}
          </div>
        ))}

        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const monday = isMonday(day);
          const thirdFri = isThirdFriday(day);
          const isToday = day === now.getDate();

          return (
            <div
              key={day}
              className={`relative text-center py-2 rounded-lg text-sm transition-colors ${
                isToday
                  ? "bg-gold/20 text-gold font-medium"
                  : monday
                  ? "bg-blue-500/10 text-blue-300"
                  : thirdFri
                  ? "bg-purple-500/10 text-purple-300"
                  : "text-ivory/50 hover:bg-charcoal-light"
              }`}
            >
              {day}
              {(monday || thirdFri) && (
                <div
                  className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                    monday ? "bg-blue-400" : "bg-purple-400"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-2 text-xs text-ivory/40">
          <div className="w-2 h-2 rounded-full bg-blue-400" />
          Wisdom Snippets (Every Monday)
        </div>
        <div className="flex items-center gap-2 text-xs text-ivory/40">
          <div className="w-2 h-2 rounded-full bg-purple-400" />
          School of Wisdom (3rd Friday)
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-soft-black to-charcoal-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <span className="text-xs tracking-[0.3em] text-gold uppercase">
              Events
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-ivory mt-4 leading-tight">
              Gather.{" "}
              <span className="text-gradient-gold">Learn.</span> Grow.
            </h1>
            <p className="text-ivory/50 mt-6 max-w-2xl text-lg">
              Join our recurring wisdom gatherings and special events designed to
              accelerate your journey toward profitable living.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative py-16">
        <div className="absolute inset-0 bg-gradient-section" />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-10">
            <span className="text-xs tracking-[0.3em] text-gold uppercase">
              Next School of Wisdom
            </span>
            <h2 className="text-2xl md:text-4xl font-serif text-ivory mt-4">
              Countdown to Next Session
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <CountdownTimer />
          </AnimatedSection>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <AnimatedSection>
                <h2 className="text-xs tracking-[0.3em] text-gold uppercase mb-8">
                  Recurring Events
                </h2>
              </AnimatedSection>

              {events.map((event, i) => (
                <AnimatedSection key={event.id} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-card rounded-2xl p-8 space-y-6"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-serif text-ivory">
                          {event.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-ivory/40">
                          <span className="flex items-center gap-1.5">
                            <FiCalendar size={14} className="text-gold" />
                            {event.date}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <FiClock size={14} className="text-gold" />
                            {event.time}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <FiRepeat size={14} className="text-gold" />
                            {event.recurrence}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-ivory/50 leading-relaxed">
                      {event.description}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      {event.livestreamUrl && (
                        <a
                          href={event.livestreamUrl}
                          className="inline-flex items-center gap-2 px-5 py-2 bg-gold/10 text-gold border border-gold/20 rounded-lg text-sm hover:bg-gold/20 transition-colors"
                        >
                          <FiVideo size={14} />
                          Join Livestream
                        </a>
                      )}
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-5 py-2 border border-ivory/10 text-ivory/50 rounded-lg text-sm hover:border-ivory/30 hover:text-ivory transition-colors"
                      >
                        Get Reminder
                      </Link>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>

            <div className="lg:col-span-5">
              <AnimatedSection direction="right">
                <div className="sticky top-28">
                  <CalendarView />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark to-soft-black" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-serif text-ivory leading-tight">
              Want to host an event?
            </h2>
            <p className="text-ivory/50 mt-4">
              Invite Peter Olusanjo to speak at your conference, church, or
              corporate event.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-charcoal-dark font-medium tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 mt-8"
            >
              Request Speaking Engagement
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
