import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData, Project } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { 
  FolderGit2, 
  Github, 
  ExternalLink, 
  Check, 
  Sparkles, 
  Cpu, 
  Layers, 
  Wand2,
  Database,
  MousePointerClick,
  X,
  Terminal,
  Info,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

interface CodeToken {
  text: string;
  x: number;
  y: number;
  speed: number;
  size: number;
  alpha: number;
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [ref, isVisible] = useScrollReveal(0.08);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const carouselTrackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Drag handling states
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const dragDeltaXRef = useRef(0);

  const categories = ['All', 'AI/ML', 'Web', 'Full-Stack', 'Creative'];

  useEffect(() => {
    const handleResizeWidth = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResizeWidth);
    return () => window.removeEventListener('resize', handleResizeWidth);
  }, []);

  // Esc key closes modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  // Lock scroll when modal is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(proj => proj.category === activeCategory);

  // Reset index on category change
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  // Auto-play timer loop for circular carousel
  useEffect(() => {
    if (!isAutoPlaying || selectedProject || filteredProjects.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % filteredProjects.length);
    }, 4200);

    return () => clearInterval(interval);
  }, [isAutoPlaying, selectedProject, filteredProjects.length]);

  const handleNext = () => {
    if (filteredProjects.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    if (filteredProjects.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const getProjectTheme = (projectId: string, category: string) => {
    switch (projectId) {
      case 'farha-naaz':
        return {
          color: '#B35F73', // Rose Gold / Blush Rose
          glow: 'rgba(179, 95, 115, 0.35)',
          glowLight: 'rgba(179, 95, 115, 0.08)',
          hoverBorder: 'rgba(179, 95, 115, 0.3)'
        };
      case 'tilawa-iqra':
        return {
          color: '#0F766E', // Deep Teal
          glow: 'rgba(15, 118, 110, 0.35)',
          glowLight: 'rgba(15, 118, 110, 0.08)',
          hoverBorder: 'rgba(15, 118, 110, 0.3)'
        };
      case 'qalbiya':
        return {
          color: '#701A25', // Deep Burgundy / Rose
          glow: 'rgba(112, 26, 37, 0.35)',
          glowLight: 'rgba(112, 26, 37, 0.08)',
          hoverBorder: 'rgba(112, 26, 37, 0.3)'
        };
      case 'simple-ai':
        return {
          color: '#EA580C', // Orange
          glow: 'rgba(234, 88, 12, 0.35)',
          glowLight: 'rgba(234, 88, 12, 0.08)',
          hoverBorder: 'rgba(234, 88, 12, 0.3)'
        };
      case 'ali-logistics':
        return {
          color: '#2563EB', // Blue
          glow: 'rgba(37, 99, 235, 0.35)',
          glowLight: 'rgba(37, 99, 235, 0.08)',
          hoverBorder: 'rgba(37, 99, 235, 0.3)'
        };
      case 'autosouq':
        return {
          color: '#F59E0B', // Amber
          glow: 'rgba(245, 158, 11, 0.35)',
          glowLight: 'rgba(245, 158, 11, 0.08)',
          hoverBorder: 'rgba(245, 158, 11, 0.3)'
        };
      case 'al-ilm-institute':
        return {
          color: '#10B981', // Emerald
          glow: 'rgba(16, 185, 129, 0.35)',
          glowLight: 'rgba(16, 185, 129, 0.08)',
          hoverBorder: 'rgba(16, 185, 129, 0.3)'
        };
      case 'al-bab-university':
        return {
          color: '#6366F1', // Indigo
          glow: 'rgba(99, 102, 241, 0.35)',
          glowLight: 'rgba(99, 102, 241, 0.08)',
          hoverBorder: 'rgba(99, 102, 241, 0.3)'
        };
      case 'sukoon':
        return {
          color: '#14B8A6', // Teal
          glow: 'rgba(20, 184, 166, 0.35)',
          glowLight: 'rgba(20, 184, 166, 0.08)',
          hoverBorder: 'rgba(20, 184, 166, 0.3)'
        };
      case 'the-bridge':
        return {
          color: '#06B6D4', // Cyan
          glow: 'rgba(6, 182, 212, 0.35)',
          glowLight: 'rgba(6, 182, 212, 0.08)',
          hoverBorder: 'rgba(6, 182, 212, 0.3)'
        };
      case 'veil-voxce':
      case 'veil-core':
        return {
          color: '#8B5CF6', // Purple
          glow: 'rgba(139, 92, 246, 0.35)',
          glowLight: 'rgba(139, 92, 246, 0.08)',
          hoverBorder: 'rgba(139, 92, 246, 0.3)'
        };
      case 'stms-ai':
        return {
          color: '#2563EB', // Blue
          glow: 'rgba(37, 99, 235, 0.35)',
          glowLight: 'rgba(37, 99, 235, 0.08)',
          hoverBorder: 'rgba(37, 99, 235, 0.3)'
        };
      case 'ai-atlas':
        return {
          color: '#0EA5E9', // Sky Blue
          glow: 'rgba(14, 165, 233, 0.35)',
          glowLight: 'rgba(14, 165, 233, 0.08)',
          hoverBorder: 'rgba(14, 165, 233, 0.3)'
        };
      default:
        switch (category) {
          case 'AI/ML':
            return {
              color: '#3B82F6',
              glow: 'rgba(59, 130, 246, 0.35)',
              glowLight: 'rgba(59, 130, 246, 0.08)',
              hoverBorder: 'rgba(59, 130, 246, 0.3)'
            };
          case 'Web':
            return {
              color: '#10B981',
              glow: 'rgba(16, 185, 129, 0.35)',
              glowLight: 'rgba(16, 185, 129, 0.08)',
              hoverBorder: 'rgba(16, 185, 129, 0.3)'
            };
          case 'Full-Stack':
            return {
              color: '#F59E0B',
              glow: 'rgba(245, 158, 11, 0.35)',
              glowLight: 'rgba(245, 158, 11, 0.08)',
              hoverBorder: 'rgba(245, 158, 11, 0.3)'
            };
          case 'Creative':
            return {
              color: '#EC4899',
              glow: 'rgba(236, 72, 153, 0.35)',
              glowLight: 'rgba(236, 72, 153, 0.08)',
              hoverBorder: 'rgba(236, 72, 153, 0.3)'
            };
          default:
            return {
              color: '#1B4FFF',
              glow: 'rgba(27, 79, 255, 0.3)',
              glowLight: 'rgba(27, 79, 255, 0.08)',
              hoverBorder: 'rgba(27, 79, 255, 0.3)'
            };
        }
    }
  };

  const getCategoryIcon = (category: string, customColor?: string) => {
    const classStr = `w-4 h-4 ${customColor ? '' : 'text-primary'}`;
    const styleObj = customColor ? { color: customColor } : undefined;
    switch (category) {
      case 'AI/ML':
        return <Cpu className={classStr} style={styleObj} />;
      case 'Web':
        return <Layers className={classStr} style={styleObj} />;
      case 'Full-Stack':
        return <Database className={classStr} style={styleObj} />;
      case 'Creative':
        return <Wand2 className={classStr} style={styleObj} />;
      default:
        return <FolderGit2 className={classStr} style={styleObj} />;
    }
  };

  // Canvas background code
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: Particle[] = [];
    const particleCount = Math.min(30, Math.floor(width / 45));
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.5 + 0.8,
        alpha: Math.random() * 0.3 + 0.15
      });
    }

    const codeLexicon = [
      'const ai = new GoogleGenAI();',
      'await ai.models.generateContent({',
      'model: "gemini-2.5-flash",',
      'neural_net.forward()',
      '01', '10', 'AI', 'ML', 'TensorFlow', 'PyTorch', 'React', 'TypeScript',
      'const dataset = tf.data.generator(',
      '{}', '[]', '=>', 'import', 'async', 'await', 'const'
    ];

    const tokens: CodeToken[] = [];
    const tokenCount = Math.min(10, Math.floor(width / 120));
    for (let i = 0; i < tokenCount; i++) {
      tokens.push({
        text: codeLexicon[Math.floor(Math.random() * codeLexicon.length)],
        x: Math.random() * width,
        y: Math.random() * height,
        speed: Math.random() * 0.2 + 0.1,
        size: Math.random() * 2 + 9,
        alpha: Math.random() * 0.2 + 0.05
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      tokens.forEach((token) => {
        ctx.fillStyle = `rgba(27, 79, 255, ${token.alpha})`;
        ctx.font = `700 ${token.size}px "JetBrains Mono", monospace`;
        ctx.fillText(token.text, token.x, token.y);
        token.y -= token.speed;
        if (token.y < -20) {
          token.y = height + 20;
          token.x = Math.random() * width;
          token.text = codeLexicon[Math.floor(Math.random() * codeLexicon.length)];
        }
      });

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(27, 79, 255, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const lineAlpha = (1 - dist / 120) * 0.06;
            ctx.strokeStyle = `rgba(27, 79, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Mouse / Touch drag logic to step carousel
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    dragDeltaXRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    dragDeltaXRef.current = e.clientX - startXRef.current;
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (dragDeltaXRef.current < -40) {
      handleNext();
    } else if (dragDeltaXRef.current > 40) {
      handlePrev();
    }
    dragDeltaXRef.current = 0;
  };

  return (
    <div 
      ref={sectionRef}
      id="projects" 
      className="relative bg-[#FAFAF8] py-16 md:py-24 overflow-hidden border-b border-gray-100"
    >
      {/* Background canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.55] z-0"
      />

      {/* Subtle radial glow background */}
      <div className="absolute top-[35%] left-[50%] -translate-x-1/2 w-[45rem] h-[45rem] rounded-full bg-primary/3 blur-[130px] pointer-events-none z-0" />

      {/* Main Container */}
      <div className="relative flex flex-col gap-8 md:gap-12 z-10">

        {/* Section Header */}
        <div className="container mx-auto max-w-5xl relative z-10 px-6 md:px-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-[10px] uppercase font-bold tracking-wider mb-3">
            <Sparkles className="w-3 h-3" />
            <span>Interactive 3D Carousel</span>
          </div>

          <h2 className="text-2xl md:text-4xl font-display font-bold text-gray-900 tracking-tight">
            Featured Lab Works
          </h2>
          
          <p className="text-gray-500 font-sans text-xs mt-2 max-w-md mx-auto leading-relaxed">
            Rotate through my built web platforms, intelligent tools, and software architectures in 3D circular perspective.
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-6 print:hidden">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`project-filter-${cat.toLowerCase().replace('/', '')}`}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full font-mono text-[10px] font-bold tracking-wide transition-all duration-300 cursor-pointer border ${
                  activeCategory === cat
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                    : 'bg-white border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                {activeCategory === cat && <Sparkles className="w-3 h-3 text-white" />}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3D CIRCULAR CAROUSEL SLIDING SCROLLER VIEWPORT */}
        <div 
          className="relative w-full h-[500px] md:h-[550px] flex items-center justify-center overflow-hidden my-2 select-none touch-pan-y"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          style={{ perspective: '1200px', perspectiveOrigin: '50% 50%' }}
        >
          {/* Side Fade Overlays for Depth */}
          <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-[#FAFAF8] to-transparent z-40 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-[#FAFAF8] to-transparent z-40 pointer-events-none" />

          {/* 3D Circular Cards Track */}
          <div 
            ref={carouselTrackRef}
            className="relative w-full h-full flex items-center justify-center transform-style-3d"
          >
            {filteredProjects.map((project, index) => {
              const total = filteredProjects.length;
              // Circular offset calculation relative to currentIndex
              let offset = index - currentIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);

              // 3D Circular Geometry Calculations
              const spacing = windowWidth < 480 ? 190 : windowWidth < 640 ? 230 : windowWidth < 1024 ? 280 : 330;
              const translateX = offset * spacing;
              const translateZ = -absOffset * (windowWidth < 640 ? 80 : 140);
              const rotateY = offset * (windowWidth < 640 ? -16 : -26);
              const scale = isCenter ? 1.05 : Math.max(0.68, 0.88 - absOffset * 0.08);
              const opacity = absOffset > 3 ? 0 : Math.max(0.15, 1 - absOffset * 0.28);
              const zIndex = 30 - absOffset;
              
              const theme = getProjectTheme(project.id, project.category);

              return (
                <motion.div
                  key={project.id}
                  id={`project-card-${project.id}`}
                  onClick={() => {
                    if (isCenter) {
                      setSelectedProject(project);
                    } else {
                      setCurrentIndex(index);
                    }
                  }}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: rotateY,
                    scale: scale,
                    opacity: opacity,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 170,
                    damping: 24,
                    mass: 0.8
                  }}
                  style={{
                    position: 'absolute',
                    zIndex: zIndex,
                    transformStyle: 'preserve-3d',
                    '--project-theme': theme.color,
                    '--project-theme-hover': theme.hoverBorder,
                    '--project-glow': theme.glow,
                    '--project-glow-light': theme.glowLight,
                    filter: isCenter ? 'none' : `brightness(0.85) blur(${Math.min(1.2, absOffset * 0.4)}px)`,
                    boxShadow: isCenter 
                      ? `0 24px 48px -12px ${theme.glow}, inset 4px 4px 10px rgba(255, 255, 255, 1)`
                      : '0 10px 24px -10px rgba(0, 0, 0, 0.08)',
                  } as React.CSSProperties}
                  className={`group absolute top-1/2 -translate-y-1/2 w-[275px] xs:w-[300px] sm:w-[330px] md:w-[350px] h-[450px] sm:h-[470px] md:h-[490px] rounded-3xl border transition-all duration-300 bg-white cursor-pointer overflow-hidden flex flex-col justify-between ${
                    isCenter 
                      ? 'border-[var(--project-theme)] ring-2 ring-[var(--project-theme)]/20' 
                      : 'border-gray-200/60 hover:border-[var(--project-theme-hover)]'
                  }`}
                >
                  {/* Left accent bar on active card */}
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-[4px] z-20 pointer-events-none transition-opacity duration-300" 
                    style={{ 
                      backgroundColor: 'var(--project-theme)',
                      opacity: isCenter ? 1 : 0
                    }}
                  />

                  {/* Top Image Banner - Zoomed & Expanded */}
                  <div className="relative h-44 md:h-50 w-full overflow-hidden border-b border-gray-100 z-10 bg-slate-900">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 opacity-70 pointer-events-none" />

                    {/* Step Number Tag */}
                    <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-[8px] font-mono uppercase tracking-wider text-white font-bold shadow-sm">
                      <span>0{index + 1} / 0{total}</span>
                    </div>

                    {/* Category Pill Tag */}
                    <div 
                      className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 border border-white/20 backdrop-blur-md text-[9px] font-mono uppercase tracking-wider font-bold shadow-sm"
                      style={{ color: 'var(--project-theme)' }}
                    >
                      {getCategoryIcon(project.category, theme.color)}
                      <span>{project.category}</span>
                    </div>
                  </div>

                  {/* Card Main Body */}
                  <div className="p-4 relative z-10 font-sans flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base md:text-lg font-display font-bold text-gray-900 group-hover:text-[var(--project-theme)] transition-colors mb-1 line-clamp-1">
                        {project.title}
                      </h4>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap items-center gap-1 mb-2">
                        {project.tags.slice(0, 3).map(tag => (
                          <span 
                            key={tag}
                            className="font-mono text-[8px] uppercase font-bold text-gray-500 px-1.5 py-0.5 rounded border border-gray-100 bg-gray-50"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="text-gray-600 text-xs font-normal leading-relaxed mb-2.5 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Bullet Highlight */}
                      {project.highlights && project.highlights.length > 0 && (
                        <div className="border-t border-gray-100 pt-2 space-y-1">
                          <p className="text-[8px] font-mono uppercase tracking-wider text-gray-400 font-bold">Key Focus</p>
                          <div className="flex items-start gap-1.5 text-gray-600 text-xs font-normal">
                            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--project-theme)' }} />
                            <span className="line-clamp-1">{project.highlights[0]}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="p-3.5 border-t border-gray-100 flex items-center justify-between gap-2 bg-gray-50/70 relative z-10 mt-auto">
                    <span 
                      className="font-mono text-[10px] font-bold text-gray-500 hover:text-gray-800 transition-colors flex items-center gap-1"
                    >
                      <Terminal className="w-3 h-3 text-primary" />
                      <span>Case Study</span>
                    </span>

                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub code repository for ${project.title}`}
                          className="text-gray-400 hover:text-gray-900 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.liveUrl && project.liveUrl !== '#' && (
                        <a 
                          href={project.liveUrl}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 font-mono text-[10px] font-bold text-[var(--project-theme)] hover:opacity-85 transition-opacity"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CIRCULAR CAROUSEL CONTROLS & ROTARY DIAL INDEX SELECTOR */}
        <div className="flex flex-col items-center justify-center gap-4 relative z-10 px-6 print:hidden">
          
          {/* Main Wheel Controls */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              aria-label="Previous Circular Project"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-600 hover:text-primary hover:border-primary/30 hover:shadow-md active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Play / Pause Toggle Button */}
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              aria-label={isAutoPlaying ? "Pause Carousel Auto-rotation" : "Play Carousel Auto-rotation"}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border font-mono text-[10px] font-bold uppercase transition-all cursor-pointer ${
                isAutoPlaying 
                  ? 'bg-primary/10 border-primary/20 text-primary' 
                  : 'bg-white border-gray-200 text-gray-500 hover:text-gray-800'
              }`}
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-primary" />
                  <span>Auto Rotation</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-gray-600" />
                  <span>Paused</span>
                </>
              )}
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              aria-label="Next Circular Project"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-600 hover:text-primary hover:border-primary/30 hover:shadow-md active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Circular Node Rotary Dial Bar */}
          <div className="flex items-center justify-center gap-2 max-w-full overflow-x-auto py-2 px-4 scrollbar-none">
            {filteredProjects.map((project, idx) => {
              const isActive = idx === currentIndex;
              const theme = getProjectTheme(project.id, project.category);
              return (
                <button
                  key={project.id}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Jump to project ${project.title}`}
                  className={`group relative flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    isActive ? 'w-8 h-8' : 'w-6 h-6 hover:scale-110'
                  }`}
                >
                  <span 
                    className={`rounded-full transition-all duration-300 flex items-center justify-center font-mono font-bold text-[9px] ${
                      isActive 
                        ? 'w-8 h-8 text-white shadow-md' 
                        : 'w-6 h-6 bg-white border border-gray-200 text-gray-400 hover:border-gray-300'
                    }`}
                    style={{
                      backgroundColor: isActive ? theme.color : undefined,
                      boxShadow: isActive ? `0 4px 12px ${theme.glow}` : undefined,
                    }}
                  >
                    0{idx + 1}
                  </span>
                  {/* Tooltip on hover */}
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none px-2 py-0.5 rounded bg-gray-900 text-white font-sans text-[9px] font-medium whitespace-nowrap shadow-lg z-50">
                    {project.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Helper Instruction Label */}
          <span className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5 select-none">
            <MousePointerClick className="w-3.5 h-3.5 text-primary animate-pulse" /> Swipe, Drag or Click Side Cards to Rotate
          </span>

        </div>

      </div>

      {/* DETAIL INSPECTION MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md cursor-default"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                boxShadow: '0 32px 72px -16px rgba(27, 79, 255, 0.15), inset 4px 4px 12px rgba(255, 255, 255, 1), inset -4px -4px 12px rgba(27, 79, 255, 0.035)'
              }}
              className="relative w-full max-w-2xl bg-white rounded-[32px] overflow-hidden border border-gray-200/40 flex flex-col max-h-[85vh] outline-none"
            >
              {/* Modal Banner Hero */}
              <div className={`relative h-44 sm:h-52 w-full overflow-hidden shrink-0 ${selectedProject.image.includes('svg') || selectedProject.image.includes('logo') ? 'bg-white p-4' : ''}`}>
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${selectedProject.image.includes('svg') || selectedProject.image.includes('logo') ? 'object-contain' : 'object-cover'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                
                {/* Header close button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-full bg-white/95 hover:bg-white text-gray-700 hover:text-black shadow-md hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer z-30"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Category badge */}
                <div className="absolute bottom-4 left-6 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-gray-200/20 backdrop-blur-sm text-[10px] font-mono uppercase tracking-wider text-[#1B4FFF] font-bold shadow-sm z-20">
                  {getCategoryIcon(selectedProject.category)}
                  <span>{selectedProject.category}</span>
                </div>
              </div>

              {/* Scrollable Content Body */}
              <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-1 scrollbar-thin scrollbar-thumb-gray-200">
                
                {/* Project Title and Tags */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 tracking-tight flex items-center gap-2">
                    {selectedProject.title}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                    {selectedProject.tags.map(tag => (
                      <span 
                        key={tag}
                        className="font-mono text-[9px] uppercase font-bold text-primary px-2.5 py-0.5 rounded-full border border-primary/10 bg-primary/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* About the Project */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.15em] text-gray-400 font-bold flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-primary" /> Project Overview
                  </h4>
                  <p className="text-gray-600 text-sm font-normal leading-relaxed">
                    {selectedProject.longDescription || selectedProject.description}
                  </p>
                  {!selectedProject.longDescription && (
                    <p className="text-gray-500 text-xs font-normal leading-relaxed italic">
                      This system utilizes modular stateful patterns, real-time optimization layouts, and rich interfaces designed specifically for {selectedProject.category.toLowerCase()} integration.
                    </p>
                  )}
                </div>

                {/* Architecture & Engineering Highlights */}
                {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <h4 className="text-[10px] font-mono uppercase tracking-[0.15em] text-gray-400 font-bold flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-primary" /> Key Capabilities & Architecture
                    </h4>
                    
                    <div className="grid grid-cols-1 gap-2.5">
                      {selectedProject.highlights.map((hl, i) => (
                        <div 
                          key={i} 
                          className="flex items-start gap-3 bg-[#FAFAF8] p-3 rounded-xl border border-gray-100 text-gray-700 text-xs sm:text-sm font-normal leading-normal transition-all hover:bg-gray-50 hover:border-gray-200/60"
                        >
                          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 border border-primary/20 shrink-0 mt-0.5 text-primary text-[10px] font-mono font-bold">
                            {i + 1}
                          </span>
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Info Specs */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 text-xs font-mono">
                  <div className="bg-[#FAFAF8] p-3 rounded-xl border border-gray-100">
                    <span className="block text-[8px] uppercase font-bold text-gray-400 mb-0.5">Deployment</span>
                    <span className="text-gray-800 font-bold">Production Ready</span>
                  </div>
                  <div className="bg-[#FAFAF8] p-3 rounded-xl border border-gray-100">
                    <span className="block text-[8px] uppercase font-bold text-gray-400 mb-0.5">Source License</span>
                    <span className="text-gray-800 font-bold">Open Access</span>
                  </div>
                </div>

              </div>

              {/* Interactive Footer */}
              <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-4 rounded-b-3xl shrink-0 z-10">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 text-xs font-mono font-bold text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                >
                  Close Detail
                </button>

                <div className="flex items-center gap-2">
                  {selectedProject.githubUrl && (
                    <a 
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-100 text-gray-600 hover:text-black font-mono text-[11px] font-bold uppercase transition-all cursor-pointer shadow-sm"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && selectedProject.liveUrl !== '#' && (
                    <a 
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-mono text-[11px] font-bold uppercase transition-all cursor-pointer shadow-md shadow-primary/10"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
