import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { personalInfo } from '../data';

interface SectionMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  keywords: string;
}

const SECTION_METADATA: Record<string, SectionMeta> = {
  hero: {
    title: `${personalInfo.name} | AI/ML Developer & Full-Stack Engineer`,
    description: personalInfo.bio,
    ogTitle: `${personalInfo.name} - AI/ML & Full-Stack Engineer Portfolio`,
    ogDescription: "Explore Syed Shahnawaz's projects, technical tools, and engineering skills.",
    keywords: "AI, Machine Learning, Deep Learning, Full-Stack Developer, React, TypeScript, Python, portfolio"
  },
  projects: {
    title: `Projects | ${personalInfo.name} - AI/ML & Web Developer`,
    description: `Explore innovative Artificial Intelligence, Machine Learning, and Full-Stack web projects built by ${personalInfo.name}.`,
    ogTitle: "Innovative AI/ML & Web Projects - Syed Shahnawaz",
    ogDescription: "Check out neural networks, computer vision tools, and dynamic interactive full-stack web applications.",
    keywords: "AI Projects, Machine Learning models, Web development projects, Computer Vision, React portfolio"
  },
  tools: {
    title: `Tech Stack & Tools | ${personalInfo.name}`,
    description: "Deep dive into the languages, libraries, frameworks, cloud services, and engineering utilities utilized by Syed Shahnawaz.",
    ogTitle: "Technical Stack & Tools - Syed Shahnawaz",
    ogDescription: "A comprehensive look at a modern stack: Vite, React, TypeScript, Python, TensorFlow, PyTorch, Docker, Firestore, and more.",
    keywords: "Technology Stack, Python, TensorFlow, PyTorch, React, TypeScript, Vite, Docker, Firestore, Supabase"
  },
  skills: {
    title: `Professional Skills | ${personalInfo.name}`,
    description: "Technical competency matrix including Deep Learning architectures, Neural Networks, Computer Vision, Frontend systems, and Database orchestration.",
    ogTitle: "Engineering Skills & Competencies - Syed Shahnawaz",
    ogDescription: "Proficient in neural networks, computer vision, modern CSS, systems engineering, and interactive simulation tools.",
    keywords: "Technical Skills, Deep Learning, Neural Networks, Computer Vision, NLP, CSS, Tailwind CSS, Database Orchestration"
  },
  education: {
    title: `Education & Academic History | ${personalInfo.name}`,
    description: `Academic history of ${personalInfo.name}, pursuing B.Tech in Artificial Intelligence & Machine Learning at St. Martin's Engineering College.`,
    ogTitle: "Academic History & Credentials - Syed Shahnawaz",
    ogDescription: "B.Tech in AI/ML, Diploma in Mechanical Engineering, laying rigorous foundations in engineering and problem-solving.",
    keywords: "Education, B.Tech, AI/ML, Mechanical Engineering, St. Martin's Engineering College, Academic Credentials"
  },
  certifications: {
    title: `Certifications & Badges | ${personalInfo.name}`,
    description: "View verified industry credentials, training completions, and professional certifications earned by Syed Shahnawaz in machine learning and scalable web systems.",
    ogTitle: "Verified Professional Certifications - Syed Shahnawaz",
    ogDescription: "Validating expertise in machine learning development, programming paradigms, and software systems engineering.",
    keywords: "Certifications, Professional Badges, Machine Learning Certification, Software Engineering Credentials"
  },
  contact: {
    title: `Contact & Collaboration | ${personalInfo.name}`,
    description: `Get in touch with ${personalInfo.name} for internship opportunities, project collaborations, freelance software development, or custom system designs.`,
    ogTitle: "Get in Touch with Syed Shahnawaz",
    ogDescription: "Available for internships, software contracting, research collaborations, and full-stack AI development.",
    keywords: "Contact, Hire Developer, AI Developer India, Hyderabad Software Engineer, Internship Opportunities"
  }
};

export default function SEOManager() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const sections = ['hero', 'projects', 'tools', 'skills', 'education', 'certifications', 'contact'];
    
    // Create an IntersectionObserver to detect which section has the highest visibility on screen
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -40% 0px', // Favor middle of screen for section trigger
      threshold: [0, 0.25, 0.5, 0.75, 1.0]
    };

    const sectionElements = sections.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    
    // Track ratios to find the most prominent section
    const visibilityMap = new Map<string, number>();

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.target.id) {
          visibilityMap.set(entry.target.id, entry.intersectionRatio);
        }
      });

      // Find the section with the highest intersection ratio
      let maxRatio = -1;
      let prominentSection = 'hero';

      visibilityMap.forEach((ratio, id) => {
        if (ratio > maxRatio) {
          maxRatio = ratio;
          prominentSection = id;
        }
      });

      // Only update if we have a solid match and it is actually visible
      if (maxRatio > 0.1) {
        setActiveSection(prominentSection);
      }
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionElements.forEach(el => observer.observe(el));

    // Fallback scroll listener in case observer behaves differently in iframe preview
    const handleScrollFallback = () => {
      if (sectionElements.length === 0) return;
      
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      let currentSection = 'hero';
      for (const el of sectionElements) {
        if (el.offsetTop <= scrollPosition) {
          currentSection = el.id;
        }
      }
      
      // Update if changed
      visibilityMap.forEach((_, id) => {
        if (id === currentSection) {
          visibilityMap.set(id, 1);
        } else {
          visibilityMap.set(id, 0);
        }
      });
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScrollFallback, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollFallback);
    };
  }, []);

  const meta = SECTION_METADATA[activeSection] || SECTION_METADATA.hero;

  return (
    <Helmet>
      {/* Dynamic Title */}
      <title id="seo-title">{meta.title}</title>
      
      {/* Standard Meta Tags */}
      <meta name="description" content={meta.description} />
      <meta name="keywords" content={meta.keywords} />
      <meta name="author" content={personalInfo.name} />
      
      {/* Open Graph / Facebook Meta Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={meta.ogTitle} />
      <meta property="og:description" content={meta.ogDescription} />
      <meta property="og:site_name" content={`${personalInfo.name} Portfolio`} />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.ogTitle} />
      <meta name="twitter:description" content={meta.ogDescription} />
    </Helmet>
  );
}
