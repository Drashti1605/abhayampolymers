
import { BarChart, Briefcase, Users, ShieldCheck, Mail, Phone, MapPin, Zap, Bot } from 'lucide-react';

// Team Data
export const teamMembers = [
  { id: 1, name: 'Alice Johnson', title: 'CEO & Founder', imageId: 'team1' },
  { id: 2, name: 'Bob Williams', title: 'CTO', imageId: 'team2' },
  { id: 3, name: 'Charlie Brown', title: 'Lead Designer', imageId: 'team3' },
  { id: 4, name: 'Diana Miller', title: 'Marketing Head', imageId: 'team4' },
];

// Services Data
export const services = [
  {
    id: 1,
    slug: 'business-analytics',
    title: 'Business Analytics',
    description: 'Unlock data-driven insights to make smarter business decisions and stay ahead of the competition.',
    longDescription: 'Our business analytics services help you transform raw data into actionable intelligence. We use advanced tools and techniques to analyze market trends, customer behavior, and operational efficiency, providing you with a clear roadmap for growth.',
    icon: BarChart,
    imageId: 'service1',
    items: ['Data-driven Insights', 'Market Analysis', 'Performance Metrics']
  },
  {
    id: 2,
    slug: 'corporate-strategy',
    title: 'Corporate Strategy',
    description: 'Develop robust strategies that align with your long-term vision and market opportunities.',
    longDescription: 'We partner with you to craft comprehensive corporate strategies. From market entry to product positioning, we help you define a path to sustainable growth and competitive advantage.',
    icon: Briefcase,
    imageId: 'service2',
    items: ['Long-term Vision', 'Market Positioning', 'Growth Roadmaps']
  },
  {
    id: 3,
    slug: 'talent-management',
    title: 'Talent Management',
    description: 'Attract, develop, and retain top talent to build a high-performing organization.',
    longDescription: 'Our talent management solutions cover the entire employee lifecycle. We assist with recruitment, onboarding, performance management, and leadership development to build a workforce that drives your business forward.',
    icon: Users,
    imageId: 'service3',
    items: ['Talent Acquisition', 'Employee Engagement', 'Leadership Development']
  },
  {
    id: 4,
    slug: 'risk-compliance',
    title: 'Risk & Compliance',
    description: 'Navigate complex regulatory landscapes and mitigate risks effectively.',
    longDescription: 'Stay compliant and secure with our risk management services. We identify potential threats, assess vulnerabilities, and implement robust frameworks to protect your assets and reputation.',
    icon: ShieldCheck,
    imageId: 'service4',
    items: ['Regulatory Adherence', 'Risk Mitigation', 'Security Audits']
  },
  {
    id: 5,
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    description: "Leverage technology to innovate and create new digital experiences.",
    longDescription: "We guide you through the process of digital transformation, from automating processes to integrating cutting-edge technology, ensuring you stay competitive in a digital-first world.",
    icon: Zap,
    imageId: 'service5',
    items: ['Process Automation', 'Technology Integration', 'Digital Experiences']
  },
  {
    id: 6,
    slug: 'ai-solutions',
    title: 'AI Solutions',
    description: "Implement AI-driven solutions to enhance efficiency and customer engagement.",
    longDescription: "Our AI solutions are designed to help you leverage the power of artificial intelligence. From chatbots to predictive analytics, we build and integrate smart solutions that drive value.",
    icon: Bot,
    imageId: 'service6',
    items: ['AI Chatbots', 'Predictive Analytics', 'Automation']
  },
];

// Testimonials Data
export const testimonials = [
  {
    id: 1,
    name: 'Sarah L.',
    company: 'Tech Innovators Inc.',
    testimonial: 'BizzBloom transformed our approach to market analytics. Their insights were a game-changer, leading to a 40% increase in our quarterly revenue. The team is not only professional but also genuinely invested in our success. I cannot recommend them enough!',
    imageId: 'testimonial1',
  },
  {
    id: 2,
    name: 'Michael P.',
    company: 'GreenLeaf Organics',
    testimonial: 'The strategic guidance from BizzBloom was invaluable. We were struggling to define our niche, but their corporate strategy sessions provided clarity and a concrete action plan. Our brand recognition has skyrocketed since we started working with them.',
    imageId: 'testimonial2',
  },
  {
    id: 3,
    name: 'Jessica Y.',
    company: 'Creative Solutions Co.',
    testimonial: 'Thanks to their talent management expertise, we\'ve built a dream team. The hiring process is smoother, and our employee retention rates have never been better. BizzBloom helped us foster a positive and productive work culture.',
    imageId: 'testimonial3',
  },
];

// Blog Posts Data
export const blogPosts = [
  {
    id: 1,
    slug: 'the-future-of-business-analytics',
    title: 'The Future of Business Analytics: Trends to Watch in 2024',
    excerpt: 'AI and machine learning are revolutionizing how businesses interpret data. Discover the key trends that will shape the landscape of business analytics in the coming year and beyond.',
    date: '2024-05-15',
    author: 'Alice Johnson',
    imageId: 'blog1',
  },
  {
    id: 2,
    slug: 'crafting-a-winning-corporate-strategy',
    title: 'Crafting a Winning Corporate Strategy: A Step-by-Step Guide',
    excerpt: 'A solid strategy is the backbone of any successful enterprise. Learn how to build a corporate strategy that aligns with your goals and drives measurable results.',
    date: '2024-05-02',
    author: 'Bob Williams',
  },
  {
    id: 3,
    slug: 'why-company-culture-matters',
    title: 'More Than a Buzzword: Why Company Culture Matters for Retention',
    excerpt: 'Employee turnover can be costly. We explore the tangible benefits of a strong company culture and how it directly impacts your bottom line.',
    date: '2024-04-20',
    author: 'Diana Miller',
  },
];

// Contact Info
export const contactInfo = {
  address: '58, Prince industrial hub, kothiya patiya gam road, Kuha, Ahmedabad, Gujarat 382433',
  phone: '+919429021810',
  email: 'Abhayam.polymers@gmail.com',
  icons: {
    Mail: Mail,
    Phone: Phone,
    MapPin: MapPin,
  },
};

// Gallery Images
export const galleryImages = [
  { id: 1, title: '2inch Pvc Ball Valve', imageId: 'product-pvc-solid-ball-valve-2-inch', price: '₹ 100 / Piece'},
  { id: 2, title: '2 Inch U Pvc Ball Valve', imageId: 'product-upvc-ball-valve-yellow', price: '₹ 150 / Piece' },
  { id: 3, title: '1 Inch UPVC Ball Valve', imageId: 'product-upvc-ball-valve-teal', price: '₹ 50 / Piece' },
  { id: 4, title: 'Union Ball Valve', imageId: 'product-union-ball-valve', price: '₹ 100 / Pack'},
  { id: 5, title: '2 Inch Solid Ball Valve', imageId: 'product-pvc-solid-ball-valve-2-inch-new', price: '₹ 50 / Piece'},
  { id: 6, title: '1 Inch Solid Ball Valve', imageId: 'product-pvc-solid-ball-valve-1-inch', price: '₹ 25 / Piece'},
  { id: 7, title: 'Black pvc union ball valve', imageId: 'product-georg-fischer-ball-valve', price: '₹ 300 / Pack'},
  { id: 8, title: '1 Inch PPR Ball Valve', imageId: 'product-ppr-ball-valve', price: '₹ 60 / Piece'},
  { id: 9, title: '3 Inch PVC Ball Valve', imageId: 'product-pvc-ball-valve-3-inch', price: '₹ 225 / Piece'},
  { id: 10, title: 'Red PP Foot Valve', imageId: 'product-pp-foot-valve', price: 'Ask for Price' },
  { id: 11, title: '2 Inch PVC Flush Valve', imageId: 'product-pvc-flush-valve', price: '₹ 50 / Piece'},
  { id: 12, title: 'PP Service Saddle', imageId: 'product-pp-service-saddle', price: '₹ 40 / Piece'},
  { id: 13, title: '2 Inch PP Single Piece Ball Valve', imageId: 'product-single-piece-ball-valve', price: '₹ 250 / Piece'},
  { id: 14, title: 'Upvc long handle', imageId: 'upvc-long-handle', price: '₹ 50 / Piece'},
  { id: 15, title: '1.5 Inch PVC Union', imageId: 'pvc-union-1-5-inch', price: 'Ask for Price'},
];
