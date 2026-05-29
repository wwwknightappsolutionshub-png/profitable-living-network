export interface WisdomSnippet {
  id: string;
  text: string;
  reference: string;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  features: string[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  recurrence: string;
  livestreamUrl?: string;
  bannerUrl?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
  category: string;
  date: string;
  description: string;
  featured?: boolean;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export const wisdomSnippets: WisdomSnippet[] = [
  {
    id: "1",
    text: "Belonging to God gives you an edge in life, you only need to know how to make it count.",
    reference: "— Peter Olusanjo",
  },
  {
    id: "2",
    text: "Wisdom is the principal thing; therefore get wisdom: and with all thy getting get understanding.",
    reference: "— Proverbs 4:7",
  },
  {
    id: "3",
    text: "The fear of the Lord is the beginning of wisdom, and the knowledge of the Holy One is understanding.",
    reference: "— Proverbs 9:10",
  },
  {
    id: "4",
    text: "Purpose is not discovered in isolation. It is revealed in connection with the One who designed you.",
    reference: "— Peter Olusanjo",
  },
  {
    id: "5",
    text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you.",
    reference: "— Jeremiah 29:11",
  },
  {
    id: "6",
    text: "A profitable life is not accidental. It is the result of deliberate, wisdom-guided choices.",
    reference: "— Peter Olusanjo",
  },
];

export const services: Service[] = [
  {
    slug: "life-mentoring",
    title: "Life Mentoring",
    shortDescription:
      "Personalized guidance for navigating life's complexities with biblical wisdom and practical strategies.",
    fullDescription:
      "Our Life Mentoring program provides a structured yet deeply personal approach to helping you navigate life's most important decisions. Through one-on-one sessions with Peter Olusanjo, you will discover how to align your life purpose with divine wisdom, overcome obstacles with clarity, and build a life that reflects both spiritual depth and practical excellence. Each session is tailored to your unique journey.",
    icon: "compass",
    features: [
      "One-on-one mentoring sessions",
      "Personalized growth plans",
      "Biblical wisdom application",
      "Life purpose discovery",
      "Decision-making frameworks",
      "Accountability partnerships",
    ],
  },
  {
    slug: "private-consultancy",
    title: "Private Consultancy",
    shortDescription:
      "Confidential, wisdom-centered advisory for personal and professional challenges.",
    fullDescription:
      "Our Private Consultancy service offers a confidential space for individuals seeking expert guidance on sensitive personal or professional matters. Drawing from decades of experience in ministry, academia, and leadership, Peter Olusanjo provides insightful counsel that bridges the gap between spiritual wisdom and real-world application. Every consultation is handled with the utmost discretion and care.",
    icon: "shield",
    features: [
      "Confidential advisory sessions",
      "Strategic life planning",
      "Conflict resolution guidance",
      "Career transition support",
      "Relationship counseling",
      "Spiritual direction",
    ],
  },
  {
    slug: "business-consultancy",
    title: "Business Consultancy",
    shortDescription:
      "Faith-integrated business strategies for sustainable growth and ethical leadership.",
    fullDescription:
      "Our Business Consultancy service helps entrepreneurs, executives, and organizations build businesses that thrive on both profit and purpose. We integrate time-tested biblical principles with modern business strategy to help you create organizations that are both financially successful and ethically grounded. From startup strategy to organizational transformation, we partner with you for lasting impact.",
    icon: "briefcase",
    features: [
      "Business strategy development",
      "Leadership coaching",
      "Ethical business frameworks",
      "Organizational development",
      "Financial stewardship guidance",
      "Market positioning",
    ],
  },
  {
    slug: "speaking-engagements",
    title: "Speaking Engagements",
    shortDescription:
      "Powerful, thought-provoking messages for conferences, churches, and corporate events.",
    fullDescription:
      "Peter Olusanjo is available for speaking engagements at conferences, churches, universities, corporate events, and special gatherings. His messages blend intellectual rigor with spiritual depth, leaving audiences inspired and equipped. Topics range from leadership and purpose to faith in the modern world, personal development, and the intersection of wisdom and success.",
    icon: "mic",
    features: [
      "Keynote addresses",
      "Conference sessions",
      "Corporate workshops",
      "University lectures",
      "Church ministry",
      "Custom topic development",
    ],
  },
  {
    slug: "conferences-and-talks",
    title: "Conferences & Talks",
    shortDescription:
      "Signature events featuring world-class teaching, networking, and transformative experiences.",
    fullDescription:
      "The Profitable Living Network hosts signature conferences and talks designed to bring together thinkers, leaders, and seekers from around the world. These events feature powerful teaching sessions, interactive workshops, panel discussions, and networking opportunities. Our conferences are known for their premium quality, intellectual depth, and life-changing impact.",
    icon: "users",
    features: [
      "Annual Wisdom Summit",
      "Monthly School of Wisdom",
      "Interactive workshops",
      "Panel discussions",
      "Networking sessions",
      "Virtual attendance options",
    ],
  },
];

export const events: Event[] = [
  {
    id: "1",
    title: "Wisdom Snippets",
    description:
      "Weekly wisdom teaching — short, powerful insights for everyday living. Join us every Monday for a fresh word of wisdom that will transform your week.",
    date: "Every Monday",
    time: "7:00 PM WAT",
    recurrence: "Weekly",
    livestreamUrl: "#",
  },
  {
    id: "2",
    title: "School of Wisdom",
    description:
      "A deep-dive monthly gathering into the principles of profitable living. This intensive session explores themes of purpose, leadership, faith, and excellence.",
    date: "Third Friday of every month",
    time: "6:00 PM WAT",
    recurrence: "Monthly",
    livestreamUrl: "#",
  },
];

export const videos: VideoItem[] = [
  {
    id: "1",
    title: "The Power of Belonging",
    youtubeId: "dQw4w9WgXcQ",
    category: "Teaching",
    date: "2024-01-15",
    description: "Discover how belonging to God transforms every area of your life.",
    featured: true,
  },
  {
    id: "2",
    title: "Making Your Edge Count",
    youtubeId: "dQw4w9WgXcQ",
    category: "Wisdom Snippets",
    date: "2024-02-01",
    description: "Practical strategies for leveraging divine advantage in daily life.",
    featured: true,
  },
  {
    id: "3",
    title: "Purpose-Driven Leadership",
    youtubeId: "dQw4w9WgXcQ",
    category: "Leadership",
    date: "2024-02-15",
    description: "How to lead with wisdom, integrity, and spiritual authority.",
  },
  {
    id: "4",
    title: "The School of Wisdom - Session 1",
    youtubeId: "dQw4w9WgXcQ",
    category: "School of Wisdom",
    date: "2024-03-01",
    description: "The foundational principles of a profitable life.",
  },
  {
    id: "5",
    title: "Faith in the Modern World",
    youtubeId: "dQw4w9WgXcQ",
    category: "Teaching",
    date: "2024-03-15",
    description: "Navigating contemporary challenges with ancient wisdom.",
  },
  {
    id: "6",
    title: "Building with Eternal Values",
    youtubeId: "dQw4w9WgXcQ",
    category: "Business",
    date: "2024-04-01",
    description: "Creating businesses and organizations that honor God.",
  },
];

export const timeline: TimelineItem[] = [
  {
    year: "Early Years",
    title: "Foundation of Faith",
    description:
      "Grounded in a deep relationship with God from a young age, developing a passion for wisdom and understanding.",
  },
  {
    year: "Academic Journey",
    title: "Pursuit of Knowledge",
    description:
      "Advanced studies in theology and leadership, building a bridge between academic rigor and spiritual depth.",
  },
  {
    year: "Ministry Begins",
    title: "Called to Serve",
    description:
      "Began full-time ministry with a unique vision to integrate wisdom teaching with practical life application.",
  },
  {
    year: "Global Impact",
    title: "Expanding Reach",
    description:
      "Extended influence across nations through conferences, mentoring programs, and digital media platforms.",
  },
  {
    year: "Present",
    title: "Profitable Living Network",
    description:
      "Established PLN as a premier platform for wisdom-centered mentoring, consultancy, and transformational teaching.",
  },
];

export const videoCategories = [
  "All",
  "Teaching",
  "Wisdom Snippets",
  "Leadership",
  "School of Wisdom",
  "Business",
];
