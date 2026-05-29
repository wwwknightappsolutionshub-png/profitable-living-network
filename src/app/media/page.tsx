"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiPlay,
  FiGrid,
  FiList,
  FiHeadphones,
  FiBookOpen,
  FiClock,
} from "react-icons/fi";
import AnimatedSection from "@/components/AnimatedSection";
import PageTransition from "@/components/PageTransition";
import FloatingPlayer from "@/components/FloatingPlayer";
import { videos, videoCategories } from "@/lib/data";

export default function MediaPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeVideo, setActiveVideo] = useState<{
    id: string;
    title: string;
  } | null>(null);

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      const matchesCategory =
        selectedCategory === "All" || video.category === selectedCategory;
      const matchesSearch =
        !searchQuery ||
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredVideos = videos.filter((v) => v.featured);

  return (
    <PageTransition>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-soft-black to-charcoal-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <span className="text-xs tracking-[0.3em] text-gold uppercase">
              Media Library
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-ivory mt-4 leading-tight">
              Teachings &{" "}
              <span className="text-gradient-gold">Resources</span>
            </h1>
            <p className="text-ivory/50 mt-6 max-w-2xl text-lg">
              Access our growing library of video teachings, wisdom snippets, and
              educational resources.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {featuredVideos.length > 0 && (
        <section className="relative py-16">
          <div className="absolute inset-0 bg-gradient-section" />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <AnimatedSection>
              <h2 className="text-xs tracking-[0.3em] text-gold uppercase mb-8">
                Featured Teachings
              </h2>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 gap-6">
              {featuredVideos.map((video, i) => (
                <AnimatedSection key={video.id} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
                    onClick={() =>
                      setActiveVideo({
                        id: video.youtubeId,
                        title: video.title,
                      })
                    }
                  >
                    <div className="relative aspect-video bg-gradient-to-br from-charcoal-dark to-charcoal">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center group-hover:bg-gold/30 group-hover:scale-110 transition-all duration-300">
                          <FiPlay className="text-gold ml-1" size={28} />
                        </div>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-gold/20 text-gold text-xs tracking-wider uppercase">
                          Featured
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <span className="text-xs text-gold tracking-wider uppercase">
                        {video.category}
                      </span>
                      <h3 className="text-xl font-serif text-ivory mt-2 group-hover:text-gold transition-colors">
                        {video.title}
                      </h3>
                      <p className="text-sm text-ivory/40 mt-2 line-clamp-2">
                        {video.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
              <div className="relative flex-1 max-w-md">
                <FiSearch
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search teachings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-xl pl-12 pr-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 transition-colors"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "grid"
                      ? "bg-gold/20 text-gold"
                      : "text-ivory/30 hover:text-ivory"
                  }`}
                  aria-label="Grid view"
                >
                  <FiGrid size={18} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list"
                      ? "bg-gold/20 text-gold"
                      : "text-ivory/30 hover:text-ivory"
                  }`}
                  aria-label="List view"
                >
                  <FiList size={18} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-10">
              {videoCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm tracking-wider transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-gold text-charcoal-dark"
                      : "bg-charcoal-dark/50 text-ivory/50 border border-gold/10 hover:border-gold/30 hover:text-ivory"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + searchQuery}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {filteredVideos.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-ivory/40 text-lg">
                    No teachings found matching your criteria.
                  </p>
                </div>
              ) : viewMode === "grid" ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVideos.map((video) => (
                    <motion.div
                      key={video.id}
                      whileHover={{ y: -5 }}
                      className="glass-card rounded-xl overflow-hidden group cursor-pointer"
                      onClick={() =>
                        setActiveVideo({
                          id: video.youtubeId,
                          title: video.title,
                        })
                      }
                    >
                      <div className="relative aspect-video bg-gradient-to-br from-charcoal-dark to-charcoal">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center group-hover:bg-gold/30 transition-colors">
                            <FiPlay className="text-gold ml-0.5" size={18} />
                          </div>
                        </div>
                      </div>
                      <div className="p-5">
                        <span className="text-xs text-gold tracking-wider uppercase">
                          {video.category}
                        </span>
                        <h3 className="text-base font-serif text-ivory mt-1 group-hover:text-gold transition-colors line-clamp-2">
                          {video.title}
                        </h3>
                        <p className="text-xs text-ivory/30 mt-2 flex items-center gap-1">
                          <FiClock size={10} />
                          {new Date(video.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredVideos.map((video) => (
                    <motion.div
                      key={video.id}
                      whileHover={{ x: 4 }}
                      className="glass-card rounded-xl p-5 group cursor-pointer flex items-center gap-6"
                      onClick={() =>
                        setActiveVideo({
                          id: video.youtubeId,
                          title: video.title,
                        })
                      }
                    >
                      <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                        <FiPlay className="text-gold ml-0.5" size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-serif text-ivory group-hover:text-gold transition-colors truncate">
                          {video.title}
                        </h3>
                        <p className="text-xs text-ivory/30 mt-1">
                          {video.category} •{" "}
                          {new Date(video.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <p className="text-sm text-ivory/40 hidden md:block max-w-xs truncate">
                        {video.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-section" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-ivory">
              Coming Soon
            </h2>
            <p className="text-ivory/50 mt-4">
              More resources are being prepared for your growth.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: FiHeadphones,
                title: "Podcast",
                desc: "Audio teachings for on-the-go wisdom seekers",
              },
              {
                icon: FiBookOpen,
                title: "Articles & Blog",
                desc: "In-depth written explorations of wisdom principles",
              },
              {
                icon: FiPlay,
                title: "Course Library",
                desc: "Structured learning paths for deeper growth",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1}>
                <div className="glass-card rounded-xl p-8 text-center opacity-70">
                  <div className="w-14 h-14 mx-auto rounded-xl bg-gold/5 border border-gold/10 flex items-center justify-center mb-4">
                    <item.icon className="text-gold/50" size={24} />
                  </div>
                  <h3 className="font-serif text-ivory/60">{item.title}</h3>
                  <p className="text-xs text-ivory/30 mt-2">{item.desc}</p>
                  <span className="inline-block mt-4 px-3 py-1 rounded-full bg-gold/5 text-gold/40 text-xs tracking-wider uppercase">
                    Coming Soon
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <FloatingPlayer
          videoId={activeVideo.id}
          title={activeVideo.title}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </PageTransition>
  );
}
