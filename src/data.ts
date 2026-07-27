export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  category: 'AI/ML' | 'Web' | 'Full-Stack' | 'Creative';
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  highlights?: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score?: string;
  specialization?: string;
  achievements?: string[];
}

export interface SkillCategory {
  name: string;
  skills: { name: string; level: number; iconName?: string }[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  badge?: string;
}

export const personalInfo = {
  name: "SYED SHAHNAWAZ",
  title: "AIML Developer · Full-Stack Engineer · AI Context Engineer",
  location: "Secunderabad, Hyderabad, India",
  email: "syedshahnawaz1519@gmail.com",
  phone: "+91 85220 87722",
  github: "https://github.com/syedsz-1519",
  linkedin: "https://linkedin.com/in/syed-shahnawaz-b4254b355",
  instagram: "https://www.instagram.com/syedsz._19?igsh=OGNkMDF1cWJ2Y3Nk",
  status: "Actively seeking internship opportunities",
  bio: "Passionate AI/ML Developer and frontend designer specializing in bridging deep learning algorithms with intuitive, high-performance web experiences. Combining quantitative engineering with responsive design and polished UI execution.",
};

export const educations: Education[] = [
  {
    degree: "B.Tech",
    specialization: "Artificial Intelligence & Machine Learning",
    institution: "St. Martin's Engineering College",
    location: "Secunderabad, Telangana, India",
    duration: "2024 – 2026",
    score: "CGPA: 7.79",
    achievements: [
      "Specialized study in Neural Networks, Computer Vision, and Natural Language Processing",
      "Designing responsive, interactive applications powered by prediction frameworks",
      "Building system tools and geospatial visualizers like AI_Atlas and SiTR-tHE_GuArd"
    ]
  },
  {
    degree: "Diploma",
    specialization: "Mechanical Engineering",
    institution: "Nawab Shah Alam Khan College of Engineering & Technology",
    location: "Hyderabad, India",
    duration: "2021 – 2024",
    score: "CGPA: 7.29",
    achievements: [
      "Laid rigorous foundations in mechanical kinematics, materials science, and rigid-body mechanics",
      "Successfully bridged physical mechanics with interactive 2D simulation engines (Matter.js)",
      "Coordinated senior project design layouts and laboratory documentation"
    ]
  },
  {
    degree: "SSC",
    specialization: "Secondary School Certificate",
    institution: "St. John's High School",
    location: "Hyderabad, India",
    duration: "2017 – 2021",
    score: "Grade: 9.7",
    achievements: [
      "Graduated with top honors, demonstrating high excellence in Mathematics and General Sciences",
      "Developed early foundational analytical logic and quantitative problem-solving skills"
    ]
  }
];

export const skillsData: SkillCategory[] = [
  {
    name: "Artificial Intelligence & ML",
    skills: [
      { name: "PyTorch & TensorFlow", level: 90 },
      { name: "Machine Learning (Scikit-Learn)", level: 85 },
      { name: "Deep Learning (CNNs, RNNs)", level: 80 },
      { name: "Large Language Models (LLMs)", level: 85 },
      { name: "RAG & Vector Databases", level: 75 },
      { name: "Natural Language Processing", level: 80 },
      { name: "Computer Vision (OpenCV)", level: 75 }
    ]
  },
  {
    name: "Languages & Core",
    skills: [
      { name: "Python", level: 95 },
      { name: "TypeScript / JavaScript", level: 85 },
      { name: "SQL (PostgreSQL / MySQL)", level: 80 },
      { name: "C++", level: 75 },
      { name: "HTML5 / CSS3", level: 90 }
    ]
  },
  {
    name: "Web Development",
    skills: [
      { name: "React.js / Vite", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Node.js / Express", level: 80 },
      { name: "REST APIs / GraphQL", level: 85 },
      { name: "Framer Motion", level: 85 }
    ]
  },
  {
    name: "Tools & DevOps",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 70 },
      { name: "GCP / Firebase", level: 75 },
      { name: "VS Code / Jupyter Notebooks", level: 95 }
    ]
  }
];

export const experiences: Experience[] = [
  {
    role: "AI/ML Intern / Academic Project Lead",
    company: "MRCET Innovation Lab",
    location: "Hyderabad, India",
    duration: "2024 - Present",
    description: [
      "Led a 4-member team to design and build an intelligent student assistance bot utilizing LLMs and retrieval systems, improving query handling speed by 40%.",
      "Researched and integrated retrieval-augmented generation (RAG) to fetch answers directly from academic syllabus PDFs.",
      "Optimized model inference on limited hardware, selecting quantized versions of open-source language models."
    ]
  },
  {
    role: "Open Source Contributor & Freelance Developer",
    company: "Self-Employed",
    location: "Remote",
    duration: "2023 - Present",
    description: [
      "Built several beautiful, single-page reactive web tools for developers and productivity enthusiasts.",
      "Contributed code to open-source ML utility scripts and documentation, improving usability.",
      "Designed high-end portfolios, dashboards, and landing pages for clients with seamless animations and optimized page speed."
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "farha-naaz",
    title: "Farha Naaz - Business Consultant",
    description: "High-converting portfolio website for Farha Naaz, Business & Marketing Consultant at Trendskil and Digital Entrepreneur based in Hyderabad.",
    tags: ["React", "UI/UX", "Marketing Tech", "Luxury Aesthetic"],
    category: "Web",
    liveUrl: "https://fzportfolio-jade.vercel.app",
    image: "/farha-naaz-hero.svg",
    highlights: [
      "Designed a high-converting 6-Figure Journey digital entrepreneur portfolio for Trendskil consultant",
      "Sophisticated rose-gold luxury design system with custom lead generation booking funnels",
      "Featured success stories, client testimonials, and interactive service consultation packages"
    ]
  },
  {
    id: "tilawa-iqra",
    title: "Tilawa - Iqra",
    description: "A multi-lingual Qur'an EdTech application built for Indian Muslims to learn and understand Qur'anic Arabic in their native languages.",
    tags: ["React", "EdTech", "Multi-lingual", "Qur'anic Arabic"],
    category: "Web",
    githubUrl: "https://github.com/syedsz-1519/TILAWA-IQRA.git",
    liveUrl: "https://tilawa-iqra.vercel.app",
    image: "/tilawa-iqra-hero.svg",
    highlights: [
      "A journey from Iqra to Tilawa enabling Indian Muslims to learn Qur'anic Arabic in native regional languages",
      "Interactive word-by-word linguistic breakdown and root word grammar visualizers",
      "In-development EdTech portal with intuitive audio recitation alignment and progress tracking"
    ]
  },
  {
    id: "qalbiya",
    title: "Qalbiya Islamic Institute",
    description: "An authentic online Islamic learning platform tailored exclusively for women and children worldwide, offering structured Tajweed, Seerah, and Deeniyat classes.",
    tags: ["React", "Tailwind CSS", "Islamic Education", "Responsive UI"],
    category: "Web",
    githubUrl: "https://github.com/syedsz-1519/Qalbiyaislamicinstitute.git",
    liveUrl: "https://qalbiyaislamicinstitute.vercel.app",
    image: "/qalbiya-hero.svg",
    highlights: [
      "Structured online curriculum tailored exclusively for sisters and kids with dedicated class tracks",
      "Interactive course modules covering Tajweed & Qur'an Recitation, Seerah, and Classical Deeniyat",
      "Compassionate, authentic learning portal designed with elegant responsive typography"
    ]
  },
  {
    id: "simple-ai",
    title: "Simple AI",
    description: "An accessible AI learning platform built for non-tech Hyderabadi speakers to understand AI concepts for free in casual Hyderabadi & Urdu.",
    tags: ["React", "AI/ML", "Hyderabadi Urdu", "Tactile UI"],
    category: "AI/ML",
    githubUrl: "https://github.com/syedsz-1519/AI_STUDIO.git",
    liveUrl: "https://simpleai-delta.vercel.app",
    image: "/simple-ai-hero.svg",
    highlights: [
      "Casual Hyderabadi & Urdu guides demystifying pattern matching and AI concepts without complex jargon",
      "Interactive Clay assistant chatbot guide facilitating voice & text AI exploration",
      "Interactive tactile neural node visualizations explaining model weight concepts intuitively"
    ]
  },
  {
    id: "autosouq",
    title: "AutoSouq",
    description: "A smart pre-owned automotive marketplace and live public bidding platform powered by intelligent pricing estimation frameworks.",
    tags: ["Flutter", "FastAPI", "Supabase", "Riverpod", "Claude API"],
    category: "Full-Stack",
    githubUrl: "https://github.com/syedsz-1519/AutoSouq_",
    liveUrl: "https://auto-souq.vercel.app",
    image: "/autosouq-hero.svg",
    highlights: [
      "Real-time live public auction bidder simulation utilizing reactive DB state synchronization",
      "BidBot automated client agent implementing flexible, high-frequency bidding strategies",
      "Data-driven automotive valuation engine modeling localized pre-owned market value trends"
    ]
  },
  {
    id: "al-ilm-institute",
    title: "Al-Ilm Institute",
    description: "A stateful online sisters-only Madrasah education portal delivering structured theological sciences and online curricula.",
    tags: ["React", "Firebase", "Tailwind CSS", "Vite"],
    category: "Web",
    githubUrl: "https://github.com/syedsz-1519/Al-ilm-institute",
    liveUrl: "https://al-ilm-institute.vercel.app",
    image: "/al-ilm-logo.svg",
    highlights: [
      "Structured student dashboard coordinating remote lectures and resource folders",
      "Stateful role-based access controllers managing authentication flows for tutors and scholars",
      "Dynamic course navigation index tracking coursework progress elegantly across viewframes"
    ]
  },
  {
    id: "al-bab-university",
    title: "AL-BAB_UNIVERSITY",
    description: "An advanced academic hub and stateful digital university platform hosting theological science indexes and resources.",
    tags: ["React", "Firebase", "Tailwind CSS", "JavaScript"],
    category: "Web",
    githubUrl: "https://github.com/syedsz-1519/AL-BAB_UNIVERSITY",
    liveUrl: "https://albab-university.vercel.app",
    image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?auto=format&fit=crop&w=800&q=80",
    highlights: [
      "Theological knowledge portal containing verified scholarly indexes and reference material",
      "Stateful student enrollment tracker synced with secure Google Firebase storage nodes",
      "Fluid, responsive academic navigation system tailored for extensive course catalogs"
    ]
  },
  {
    id: "sukoon",
    title: "SUKOON",
    description: "An immersive mental wellness companion promoting focus and deep breathing through interactive, eye-safe feedback loop guides.",
    tags: ["React", "Tailwind CSS", "Framer Motion", "Web Audio API"],
    category: "Creative",
    githubUrl: "https://github.com/syedsz-1519/SUKOON",
    liveUrl: "https://sukoon-theta.vercel.app",
    image: "/sukoon-hero.svg",
    highlights: [
      "Dynamic, breathing-paced ambient canvas synced dynamically to customized time configurations",
      "Synthesized browser soundscapes producing relaxing background frequencies on demand",
      "Polished high-contrast dashboard tracking daily mindfulness streaks and user wellness session history"
    ]
  },
  {
    id: "the-bridge",
    title: "the_bridge",
    description: "A comprehensive tech navigation system and learning guideline hub designed to route students toward software engineering mastery.",
    tags: ["React", "Vite", "Tailwind CSS", "Dynamic Route mapping"],
    category: "Web",
    githubUrl: "https://github.com/syedsz-1519/tHe_bRiDge-",
    liveUrl: "https://t-he-br-d-ge.vercel.app",
    image: "/the-bridge-hero.svg",
    highlights: [
      "Interactive structural curriculum roadmaps with categorized visual technology tags",
      "Curated topic repository helping learners cross over from foundational logic to complex frameworks",
      "Instant query filters allowing students to easily discover pathways relevant to their skill goals"
    ]
  },
  {
    id: "ai-atlas",
    title: "AI_Atlas",
    description: "An educational introduction to artificial intelligence, mapping regional compute power, GPU nodes, and AI hardware networks globally.",
    tags: ["D3.js", "React.js", "Tailwind CSS", "GeoJSON"],
    category: "AI/ML",
    githubUrl: "https://github.com/syedsz-1519/AI_Atlas",
    liveUrl: "https://ai-atlas-ochre.vercel.app",
    image: "/ai-atlas-hero.svg",
    highlights: [
      "Interactive SVG world map charting cluster nodes and active supercomputing sites",
      "Dynamic filtering suite showing hardware architectures across global research facilities",
      "High-density data metrics rendering real-time regional guidelines and energy limits"
    ]
  },
  {
    id: "ali-logistics",
    title: "Ali Logistics",
    description: "An international logistics and supply chain platform based in Sydney, Australia. Contributed UI/UX design and frontend structure.",
    tags: ["React", "UI/UX Design", "Tailwind CSS", "Logistics Tech"],
    category: "Web",
    githubUrl: "https://github.com/syedsz-1519/Ali-logistics.git",
    liveUrl: "https://alilogistics.vercel.app",
    image: "/ali-logistics-hero.svg",
    highlights: [
      "Designed full UI/UX component architecture and brand identity for Sydney international freight platform",
      "Real-time shipment tracking portal with interactive shipment status indicators",
      "Multi-modal freight routing tools covering ocean cargo, air freight, and customs clearance"
    ]
  },
  {
    id: "sitr-the-guard",
    title: "SiTR-tHE_GuArd",
    description: "An automated security visualizer and network telemetry suite auditing system traffic and monitoring for anomalies.",
    tags: ["Python", "FastAPI", "React", "Network Auditing"],
    category: "AI/ML",
    githubUrl: "https://github.com/syedsz-1519/SiTR-tHE_GuArd",
    liveUrl: "https://sitr-the-guard.vercel.app",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    highlights: [
      "Packet monitoring flow representation mapping connections to interactive canvas networks",
      "Real-time security report sheet summarizing synthetic vulnerability audits",
      "Role-based control logs for system administrators to view firewall filters"
    ]
  }
];

export const certificationsData: Certification[] = [
  {
    title: "AI Engineering Essentials: Navigating the Tech Revolution",
    issuer: "LinkedIn",
    date: "Feb 2026"
  },
  {
    title: "Machine Learning Foundations: Linear Algebra",
    issuer: "LinkedIn",
    date: "Feb 2026"
  },
  {
    title: "Artificial Intelligence Foundations: Neural Networks",
    issuer: "LinkedIn",
    date: "Jan 2026"
  },
  {
    title: "Hands-On Introduction: Python",
    issuer: "LinkedIn",
    date: "Jan 2026"
  },
  {
    title: "Prompt Engineering with ChatGPT",
    issuer: "LinkedIn",
    date: "Jan 2026"
  },
  {
    title: "Top 10% Replit Agent User",
    issuer: "Replit",
    date: "Jun 2026",
    badge: "Top 10%"
  }
];
