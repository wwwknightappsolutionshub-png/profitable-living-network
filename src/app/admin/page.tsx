"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome,
  FiFileText,
  FiImage,
  FiCalendar,
  FiVideo,
  FiSettings,
  FiPlus,
  FiEdit3,
  FiTrash2,
  FiSave,
  FiLogOut,
  FiMenu,
  FiX,
  FiLayers,
  FiUsers,
  FiBookOpen,
} from "react-icons/fi";

type Tab =
  | "dashboard"
  | "pages"
  | "media"
  | "events"
  | "services"
  | "blog"
  | "settings";

const navItems: { id: Tab; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: "dashboard", label: "Dashboard", icon: FiHome },
  { id: "pages", label: "Pages", icon: FiFileText },
  { id: "services", label: "Services", icon: FiLayers },
  { id: "events", label: "Events", icon: FiCalendar },
  { id: "media", label: "Media Library", icon: FiVideo },
  { id: "blog", label: "Blog / Articles", icon: FiBookOpen },
  { id: "settings", label: "Settings", icon: FiSettings },
];

function DashboardTab() {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-serif text-ivory">Welcome Back, Admin</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Pages", value: "6", icon: FiFileText },
          { label: "Media Items", value: "12", icon: FiVideo },
          { label: "Events", value: "2", icon: FiCalendar },
          { label: "Subscribers", value: "156", icon: FiUsers },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-xl p-6">
            <stat.icon className="text-gold mb-3" size={20} />
            <p className="text-3xl font-serif text-ivory">{stat.value}</p>
            <p className="text-xs text-ivory/40 tracking-wider uppercase mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="text-sm tracking-[0.2em] text-gold uppercase mb-4">
          Quick Actions
        </h3>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            "Add New Event",
            "Upload Media",
            "Write Blog Post",
            "Edit Homepage",
            "Manage Services",
            "View Analytics",
          ].map((action) => (
            <button
              key={action}
              className="flex items-center gap-2 px-4 py-3 bg-charcoal-dark/50 border border-gold/10 rounded-lg text-sm text-ivory/60 hover:text-ivory hover:border-gold/30 transition-colors"
            >
              <FiPlus size={14} className="text-gold" />
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PagesTab() {
  const pages = [
    { name: "Home", status: "Published", lastEdited: "2 hours ago" },
    { name: "About", status: "Published", lastEdited: "1 day ago" },
    { name: "Services", status: "Published", lastEdited: "3 days ago" },
    { name: "Events", status: "Published", lastEdited: "1 week ago" },
    { name: "Media", status: "Published", lastEdited: "2 days ago" },
    { name: "Contact", status: "Published", lastEdited: "5 days ago" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif text-ivory">Pages</h2>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-charcoal-dark text-sm font-medium hover:bg-gold-light transition-colors rounded-lg">
          <FiPlus size={16} />
          New Page
        </button>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-gold/10 text-xs text-ivory/30 tracking-wider uppercase">
          <div className="col-span-4">Page Name</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-3">Last Edited</div>
          <div className="col-span-3 text-right">Actions</div>
        </div>
        {pages.map((page) => (
          <div
            key={page.name}
            className="grid grid-cols-12 gap-4 items-center px-6 py-4 border-b border-gold/5 hover:bg-charcoal-dark/30 transition-colors"
          >
            <div className="col-span-4 text-sm text-ivory">{page.name}</div>
            <div className="col-span-2">
              <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs">
                {page.status}
              </span>
            </div>
            <div className="col-span-3 text-sm text-ivory/40">
              {page.lastEdited}
            </div>
            <div className="col-span-3 flex items-center justify-end gap-2">
              <button className="p-2 text-ivory/30 hover:text-gold transition-colors" aria-label="Edit page">
                <FiEdit3 size={14} />
              </button>
              <button className="p-2 text-ivory/30 hover:text-red-400 transition-colors" aria-label="Delete page">
                <FiTrash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MediaTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif text-ivory">Media Library</h2>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/20 text-gold text-sm hover:bg-gold/10 transition-colors rounded-lg">
            <FiVideo size={16} />
            Add YouTube Link
          </button>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-charcoal-dark text-sm font-medium hover:bg-gold-light transition-colors rounded-lg">
            <FiImage size={16} />
            Upload Media
          </button>
        </div>
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="text-sm tracking-[0.2em] text-gold uppercase mb-4">
          YouTube Channel Integration
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              YouTube Channel URL
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                className="flex-1 bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40"
                placeholder="https://youtube.com/@yourchannel"
              />
              <button className="px-6 py-3 bg-gold/10 text-gold border border-gold/20 text-sm rounded-lg hover:bg-gold/20 transition-colors">
                Sync
              </button>
            </div>
          </div>
          <p className="text-xs text-ivory/30">
            Paste your YouTube channel URL to automatically import videos, or
            add individual video links manually below.
          </p>
        </div>
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="text-sm tracking-[0.2em] text-gold uppercase mb-4">
          Add YouTube Video Manually
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Video Title
            </label>
            <input
              type="text"
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40"
              placeholder="Video title"
            />
          </div>
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              YouTube URL
            </label>
            <input
              type="url"
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40"
              placeholder="https://youtube.com/watch?v=..."
            />
          </div>
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Category
            </label>
            <select className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40">
              <option>Teaching</option>
              <option>Wisdom Snippets</option>
              <option>Leadership</option>
              <option>School of Wisdom</option>
              <option>Business</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Description
            </label>
            <input
              type="text"
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40"
              placeholder="Brief description"
            />
          </div>
        </div>
        <button className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-charcoal-dark text-sm font-medium hover:bg-gold-light transition-colors rounded-lg">
          <FiSave size={16} />
          Save Video
        </button>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass-card rounded-xl overflow-hidden group">
            <div className="aspect-video bg-gradient-to-br from-charcoal-dark to-charcoal flex items-center justify-center">
              <FiVideo className="text-ivory/20" size={24} />
            </div>
            <div className="p-4">
              <p className="text-sm text-ivory truncate">Sample Video {i + 1}</p>
              <p className="text-xs text-ivory/30 mt-1">Teaching</p>
              <div className="flex items-center gap-1 mt-3">
                <button className="p-1.5 text-ivory/30 hover:text-gold transition-colors" aria-label="Edit video">
                  <FiEdit3 size={12} />
                </button>
                <button className="p-1.5 text-ivory/30 hover:text-red-400 transition-colors" aria-label="Delete video">
                  <FiTrash2 size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EventsTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif text-ivory">Events</h2>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-charcoal-dark text-sm font-medium hover:bg-gold-light transition-colors rounded-lg">
          <FiPlus size={16} />
          New Event
        </button>
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="text-sm tracking-[0.2em] text-gold uppercase mb-4">
          Add / Edit Event
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Event Title
            </label>
            <input
              type="text"
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40"
              placeholder="Event name"
            />
          </div>
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Recurrence
            </label>
            <select className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40">
              <option>One-time</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Date / Schedule
            </label>
            <input
              type="text"
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40"
              placeholder="e.g., Every Monday"
            />
          </div>
          <div>
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Time
            </label>
            <input
              type="text"
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40"
              placeholder="7:00 PM WAT"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Livestream URL
            </label>
            <input
              type="url"
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40"
              placeholder="https://..."
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full bg-charcoal-dark/50 border border-gold/10 rounded-lg px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold/40 resize-none"
              placeholder="Event description"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs text-ivory/50 tracking-wider uppercase mb-2">
              Event Banner
            </label>
            <div className="border-2 border-dashed border-gold/10 rounded-lg p-8 text-center hover:border-gold/30 transition-colors cursor-pointer">
              <FiImage className="mx-auto text-ivory/30 mb-2" size={24} />
              <p className="text-sm text-ivory/40">
                Click to upload banner image
              </p>
              <p className="text-xs text-ivory/20 mt-1">
                PNG, JPG up to 5MB
              </p>
            </div>
          </div>
        </div>
        <button className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-charcoal-dark text-sm font-medium hover:bg-gold-light transition-colors rounded-lg">
          <FiSave size={16} />
          Save Event
        </button>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-gold/10 text-xs text-ivory/30 tracking-wider uppercase">
          <div className="col-span-4">Event Name</div>
          <div className="col-span-2">Schedule</div>
          <div className="col-span-2">Recurrence</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>
        {[
          { name: "Wisdom Snippets", schedule: "Every Monday", recurrence: "Weekly", status: "Active" },
          { name: "School of Wisdom", schedule: "3rd Friday", recurrence: "Monthly", status: "Active" },
        ].map((event) => (
          <div
            key={event.name}
            className="grid grid-cols-12 gap-4 items-center px-6 py-4 border-b border-gold/5 hover:bg-charcoal-dark/30 transition-colors"
          >
            <div className="col-span-4 text-sm text-ivory">{event.name}</div>
            <div className="col-span-2 text-sm text-ivory/40">{event.schedule}</div>
            <div className="col-span-2 text-sm text-ivory/40">{event.recurrence}</div>
            <div className="col-span-2">
              <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs">
                {event.status}
              </span>
            </div>
            <div className="col-span-2 flex items-center justify-end gap-2">
              <button className="p-2 text-ivory/30 hover:text-gold transition-colors" aria-label="Edit event">
                <FiEdit3 size={14} />
              </button>
              <button className="p-2 text-ivory/30 hover:text-red-400 transition-colors" aria-label="Delete event">
                <FiTrash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GenericTab({ title }: { title: string }) {
  return (
    <div className="glass-card rounded-xl p-12 text-center">
      <h2 className="text-2xl font-serif text-ivory mb-2">{title}</h2>
      <p className="text-ivory/40">
        This section is ready for CMS integration. Connect Sanity Studio for
        full content management capabilities.
      </p>
    </div>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderTab = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardTab />;
      case "pages":
        return <PagesTab />;
      case "media":
        return <MediaTab />;
      case "events":
        return <EventsTab />;
      case "services":
        return <GenericTab title="Manage Services" />;
      case "blog":
        return <GenericTab title="Blog & Articles" />;
      case "settings":
        return <GenericTab title="Settings" />;
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-soft-black">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-24 left-4 z-50 p-2 bg-charcoal border border-gold/20 rounded-lg text-ivory"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
      </button>

      <div className="flex">
        <AnimatePresence>
          {(sidebarOpen || true) && (
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              className={`fixed lg:sticky top-20 left-0 h-[calc(100vh-5rem)] w-64 bg-charcoal-dark border-r border-gold/10 z-40 overflow-y-auto ${
                sidebarOpen ? "block" : "hidden lg:block"
              }`}
            >
              <div className="p-6">
                <p className="text-xs tracking-[0.2em] text-gold uppercase mb-6">
                  Admin Panel
                </p>
                <nav className="space-y-1">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                        activeTab === item.id
                          ? "bg-gold/10 text-gold"
                          : "text-ivory/50 hover:text-ivory hover:bg-charcoal"
                      }`}
                    >
                      <item.icon size={16} />
                      {item.label}
                    </button>
                  ))}
                </nav>

                <div className="mt-8 pt-6 border-t border-gold/10">
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-ivory/30 hover:text-ivory transition-colors">
                    <FiLogOut size={16} />
                    Sign Out
                  </button>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <main className="flex-1 p-6 lg:p-10 min-h-[calc(100vh-5rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderTab()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
