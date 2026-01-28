export interface ITeamMember {
  name: string;
  role: string;
  photo: string;
  bio?: string;
  specialty?: string;
  social?: {
    linkedin?: string;
    email?: string;
  };
}

export interface IService {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface IPortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface IFAQItem {
  question: string;
  answer: string;
}

export interface IWhyChooseUsItem {
  title: string;
  description: string;
  icon: string;
}

export const teamMembers: ITeamMember[] = [
  {
    name: "Hannah Bangalie",
    role: "Founder & CEO",
    photo: "https://placehold.co/400x500/6B21A8/FFFFFF?text=HB",
    bio: "With over 15 years of experience in interior design and furniture solutions, John leads our vision of transforming spaces across Sierra Leone.",
    specialty: "Strategic Vision",
    social: {
      email: "ceo@perfecttouchdecor.sl"
    }
  },
  // {
  //   name: "Aminata Sesay",
  //   role: "Co-Founder & COO",
  //   photo: "https://placehold.co/400x500/C2410C/FFFFFF?text=AS",
  //   bio: "Aminata brings creative excellence to every project, ensuring our designs perfectly balance aesthetics with functionality.",
  //   specialty: "Interior Design",
  //   social: {
  //     email: "admin@perfecttouchdecor.sl"
  //   }
  // }
];

export const services: IService[] = [
  {
    id: "office-furniture",
    title: "Office Furniture",
    description: "Complete office furnishing solutions for businesses of all sizes.",
    icon: "briefcase",
    features: ["Ergonomic chairs", "Desks & workstations", "Conference tables", "Storage solutions"]
  },
  {
    id: "home-furniture",
    title: "Home Furniture",
    description: "Beautiful furniture pieces to transform your living spaces.",
    icon: "home",
    features: ["Living room sets", "Bedroom furniture", "Dining sets", "Accent pieces"]
  },
  {
    id: "interior-design",
    title: "Interior Design",
    description: "Professional design services to create your dream space.",
    icon: "palette",
    features: ["Space planning", "Color consultation", "3D visualizations", "Design concepts"]
  },
  {
    id: "interior-decoration",
    title: "Interior Decoration",
    description: "Complete decoration services to add finishing touches. Optimize your space for functionality and aesthetics.",
    icon: "brush",
    features: ["Accessories", "Artwork", "Lighting", "Textiles"]
  },
  {
    id: "consultation",
    title: "Design Consultation",
    description: "Expert advice to guide your design decisions.",
    icon: "chat",
    features: ["One-on-one sessions", "Style assessment", "Budget planning", "Recommendations"]
  },
  {
    id: "project-management",
    title: "Project Management",
    description: "End-to-end project coordination for seamless execution.",
    icon: "clipboard",
    features: ["Timeline management", "Vendor coordination", "Quality control", "Delivery"]
  }
];

export const portfolioItems: IPortfolioItem[] = [
  {
    id: "1",
    title: "Minimalist Office Space",
    category: "office",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus luctus nec."
  },
  {
    id: "2",
    title: "Contemporary Kitchen Design",
    category: "residential",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus luctus nec."
  },
  {
    id: "3",
    title: "Modern Residential Living",
    category: "residential",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=80",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus luctus nec."
  },
  {
    id: "4",
    title: "Custom Built-In Furniture",
    category: "residential",
    image: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=1200&q=80",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus luctus nec."
  },
];

export const faqItems: IFAQItem[] = [
  // {
  //   question: "What services does Perfect Touch Decor offer?",
  //   answer: "Perfect Touch Decor offers comprehensive interior design and furniture solutions including corporate office solutions, residential interior design, premium procurement and installation, flooring excellence, window treatments, interior transformation, turnkey furnishing projects, IT & office equipment, and office supplies & stationery. We manage projects from inception to completion."
  // },
  {
    question: "Do you handle both residential and commercial projects?",
    answer: "Yes, we specialize in both residential and commercial projects. Our team has extensive experience designing and furnishing homes, offices, hotels, restaurants, and other commercial spaces across Sierra Leone. We tailor our services to meet the unique needs of each project type."
  },
  {
    question: "What is your design process like?",
    answer: "Our design process begins with an initial consultation to understand your vision, needs, and budget. We then develop a comprehensive design plan, source quality materials and furniture, and manage the entire installation process. We work closely with clients throughout the project to ensure their expectations are met at every stage."
  },
  // {
  //   question: "How long does a typical project take?",
  //   answer: "Project timelines vary depending on the scope and complexity. A simple consultation may take a few days, while complete interior transformations can take 4-12 weeks. We provide detailed timelines during the initial consultation and keep clients informed of progress throughout the project."
  // },
  {
    question: "Can I request a design consultation only?",
    answer: "Absolutely! We offer standalone design consultation services where our experts provide professional advice, space planning recommendations, and design concepts. This is perfect for clients who want expert guidance but prefer to manage some aspects of the project themselves."
  },
  // {
  //   question: "Do you work with a specific budget range?",
  //   answer: "We work with a wide range of budgets and offer solutions at affordable charges while maintaining quality. Our team can provide options that fit various budget levels, from basic furnishing packages to premium custom designs. We're transparent about costs and provide detailed quotes before starting any project."
  // }
];

export const whyChooseUsItems: IWhyChooseUsItem[] = [
  {
    title: "Expert Team",
    description: "Our experienced designers and craftsmen bring years of expertise to every project.",
    icon: "users"
  },
  {
    title: "Quality Materials",
    description: "We source only the finest materials and furniture pieces for lasting quality.",
    icon: "quality"
  },
  {
    title: "Custom Solutions",
    description: "Every project is tailored to your unique needs, style, and preferences.",
    icon: "custom"
  },
  {
    title: "Timely Delivery",
    description: "We respect your time and ensure projects are completed on schedule.",
    icon: "clock"
  },
  {
    title: "Competitive Pricing",
    description: "Transparent pricing with no hidden costs, offering great value for your investment.",
    icon: "price"
  },
  {
    title: "Full Service",
    description: "From design to installation, we handle every aspect of your project.",
    icon: "service"
  }
];

export const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Team', href: '#team' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];
