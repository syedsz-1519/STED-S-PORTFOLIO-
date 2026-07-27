import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { personalInfo } from '../data';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowDown, 
  Play, 
  Square, 
  Volume2, 
  VolumeX, 
  Cpu 
} from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [synthPlaying, setSynthPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  
  // Interactive Typewriter Effect
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ['AIML Developer', 'Full Stack Engineer', 'AI Context Engineer'];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % words.length;
      const fullWord = words[i];

      if (isDeleting) {
        setTypedText(fullWord.substring(0, typedText.length - 1));
        setTypingSpeed(45);
      } else {
        setTypedText(fullWord.substring(0, typedText.length + 1));
        setTypingSpeed(95);
      }

      if (!isDeleting && typedText === fullWord) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
        setTypingSpeed(300);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum, typingSpeed]);

  // Neural Connection Grid Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);
    
    const nodes: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      label?: string;
    }> = [];
    
    const numNodes = Math.min(45, Math.floor((width * height) / 18000));
    const labels = ['AI', 'ML', 'Python', 'PyTorch', 'TensorFlow', 'LLMs', 'NLP', 'CV', 'React', 'TypeScript', 'RAG'];
    
    // Create random particles
    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1.5,
        label: i < labels.length ? labels[i] : undefined,
      });
    }
    
    const mouse = { x: -1000, y: -1000 };
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      
      // If synth is playing, modulate pitch with mouse position!
      if (synthPlaying && oscRef.current && osc2Ref.current && filterRef.current) {
        const xRatio = Math.max(0, Math.min(1, mouse.x / width));
        const yRatio = Math.max(0, Math.min(1, mouse.y / height));
        
        // Map X to filter cutoff frequency (higher = brighter)
        filterRef.current.frequency.setValueAtTime(200 + xRatio * 2000, audioContextRef.current?.currentTime || 0);
        // Map Y to fundamental frequencies (Pentatonic-ish scales)
        const baseFreq = 110; // A2
        const harmonics = [1, 1.25, 1.5, 1.875, 2]; // Major pentatonic ratios
        const pickedHarmonic = harmonics[Math.floor((1 - yRatio) * harmonics.length)];
        oscRef.current.frequency.setValueAtTime(baseFreq * pickedHarmonic, audioContextRef.current?.currentTime || 0);
        osc2Ref.current.frequency.setValueAtTime(baseFreq * pickedHarmonic * 1.5, audioContextRef.current?.currentTime || 0);
      }
    };
    
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || 650;
    };
    
    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw grid pattern background
      ctx.strokeStyle = 'rgba(0, 56, 209, 0.025)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      
      // Update & Draw nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        
        // Bounce off walls
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
        
        // Attract gently to mouse
        if (mouse.x > 0) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            node.x += (dx / dist) * 0.2;
            node.y += (dy / dist) * 0.2;
          }
        }
        
        // Render node dot
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 56, 209, 0.4)';
        ctx.shadowColor = 'rgba(0, 56, 209, 0.6)';
        ctx.shadowBlur = 3;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
        
        // Draw tech labels
        if (node.label) {
          ctx.font = '300 9px "JetBrains Mono", monospace';
          ctx.fillStyle = 'rgba(75, 85, 99, 0.45)';
          ctx.fillText(node.label, node.x + 8, node.y + 3);
        }
      });
      
      // Draw connecting lines
      ctx.lineWidth = 0.8;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          
          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.12;
            ctx.strokeStyle = `rgba(0, 56, 209, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        
        // Connect to mouse
        if (mouse.x > 0) {
          const dx = mouse.x - nodes[i].x;
          const dy = mouse.y - nodes[i].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.25;
            ctx.strokeStyle = `rgba(0, 56, 209, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
      
      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [synthPlaying]);

  // Ambient sound synthesizer logic (Web Audio API)
  const toggleSynth = () => {
    if (synthPlaying) {
      stopSynth();
    } else {
      startSynth();
    }
  };

  const startSynth = () => {
    try {
      // Initialize AudioContext
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      // Filter to make it warmer
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(440, ctx.currentTime);
      filter.Q.setValueAtTime(1.5, ctx.currentTime);
      filterRef.current = filter;

      // Primary warm drone oscillator (Triangle wave)
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(110, ctx.currentTime); // A2 fundamental
      oscRef.current = osc;

      // Secondary fifth drone oscillator (Sine wave)
      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(165, ctx.currentTime); // E3 (Fifth interval)
      osc2Ref.current = osc2;

      // Master Gain Node for volume gating and envelope
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      // Gentle linear fade-in
      gainNode.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 1.2);
      gainNodeRef.current = gainNode;

      // Connections: Oscillators -> Filter -> Gain -> Destination (Speakers)
      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Start sound
      osc.start();
      osc2.start();
      setSynthPlaying(true);
    } catch (e) {
      console.warn("AudioContext failed to start:", e);
    }
  };

  const stopSynth = () => {
    const ctx = audioContextRef.current;
    const gainNode = gainNodeRef.current;
    const osc = oscRef.current;
    const osc2 = osc2Ref.current;

    if (ctx && gainNode) {
      try {
        // Fast fade out to prevent pops
        gainNode.gain.cancelScheduledValues(ctx.currentTime);
        gainNode.gain.setValueAtTime(gainNode.gain.value, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
        
        setTimeout(() => {
          try {
            osc?.stop();
            osc2?.stop();
            ctx.close();
          } catch (err) {}
          setSynthPlaying(false);
        }, 600);
      } catch (e) {
        setSynthPlaying(false);
      }
    } else {
      setSynthPlaying(false);
    }
  };

  // Clean up synth on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        try {
          oscRef.current?.stop();
          osc2Ref.current?.stop();
          audioContextRef.current.close();
        } catch (e) {}
      }
    };
  }, []);

  return (
    <section 
      id="hero" 
      className="relative min-h-[921px] flex items-center justify-center py-24 px-6 md:px-10 overflow-hidden bg-white border-b border-gray-200/50"
    >
      {/* Interactive canvas backdrop */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full opacity-40" />
      </div>

      {/* Decorative soft blue gradients */}
      <div className="absolute top-[20%] left-[20%] w-[30rem] h-[30rem] rounded-full bg-primary/5 blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[25rem] h-[25rem] rounded-full bg-primary/5 blur-[100px] pointer-events-none z-0" />

      <div className="container mx-auto max-w-5xl relative z-10 flex flex-col items-center gap-10">
        
        {/* Centered Name and Typewriter Header */}
        <div className="w-full text-center flex flex-col items-center space-y-3 max-w-4xl px-2">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-gray-900 tracking-tight leading-[1.15]"
          >
            Hey, I'm <span className="text-primary drop-shadow-sm">SYED SHAHNAWAZ</span>
          </motion.h1>

          {/* Typewriter text animation beneath */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.85 }}
            className="inline-flex items-center gap-2 font-mono text-base sm:text-lg md:text-xl font-bold text-gray-800 bg-gray-50/90 border border-gray-200/80 px-3.5 sm:px-5 py-2 rounded-2xl shadow-sm mt-1 max-w-full overflow-hidden"
          >
            <span className="text-primary font-extrabold shrink-0">&gt;</span>
            <span className="text-gray-900 tracking-wide min-w-[170px] sm:min-w-[220px] text-left truncate">
              {typedText}
              <span className="inline-block w-[3px] h-[0.85em] bg-primary ml-1 cursor-blink align-middle" />
            </span>
          </motion.div>
        </div>

        {/* Content Columns split below the Centered Name */}
        <div className="w-full flex flex-col md:flex-row items-center gap-12 text-left">
          {/* Left Side: Bio & Stats */}
          <div className="flex-1 space-y-6">
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.8 }}
              className="text-gray-600 max-w-xl text-sm md:text-base font-normal leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

          {/* Premium Skeuomorphic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.05 }}
            className="flex flex-wrap gap-4 pt-1 print:hidden"
          >
            <a 
              href="#projects"
              className="px-6 py-3.5 bg-[#1B4FFF] text-white font-sans font-semibold rounded-xl border border-blue-500/10 shadow-sm hover:bg-[#0038D1] transition-all duration-300 text-sm tracking-wide clay-btn cursor-pointer"
            >
              Explore Projects
            </a>
            <a 
              href="#contact"
              className="px-6 py-3.5 text-gray-800 font-sans font-semibold rounded-xl transition-all duration-300 text-sm tracking-wide skeuo-card cursor-pointer"
            >
              Get In Touch
            </a>
          </motion.div>

          {/* Warm skeuomorphic ambient synthesizer card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 2.1 }}
            className="p-4 max-w-md w-full flex flex-col gap-2.5 skeuo-card print:hidden"
          >
            <div className="flex items-center justify-between w-full border-b border-gray-100 pb-2">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider font-bold">Ambient Synthesizer</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-gray-400">
                <span className={`w-1.5 h-1.5 rounded-full ${synthPlaying ? 'bg-green-500 animate-ping' : 'bg-gray-300'}`}></span>
                <span>{synthPlaying ? 'ONLINE' : 'MUTED'}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4 py-1 w-full justify-between">
              <button
                onClick={toggleSynth}
                id="ambient-synthesizer-btn"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-[10px] font-bold uppercase transition-all duration-300 cursor-pointer border ${
                  synthPlaying 
                    ? 'bg-red-50/80 border-red-200 text-red-600 hover:bg-red-100' 
                    : 'bg-primary/5 border-primary/20 text-primary hover:bg-primary/10 shadow-sm'
                }`}
              >
                {synthPlaying ? (
                  <>
                    <Square className="w-3 h-3 fill-red-600 text-red-600" />
                    Mute Drone
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-primary text-primary" />
                    Activate Drone
                  </>
                )}
              </button>
              <div className="text-right">
                <p className="text-[9px] font-mono text-gray-400">Move mouse to modulate drone frequencies</p>
              </div>
            </div>
            
            {synthPlaying && (
              <div className="flex items-center gap-1 w-full justify-center h-4 py-0.5">
                <span className="w-1 h-full bg-primary rounded-full animate-[bounce_0.6s_infinite_0.1s]"></span>
                <span className="w-1 h-[80%] bg-primary-hover rounded-full animate-[bounce_0.6s_infinite_0.2s]"></span>
                <span className="w-1 h-[60%] bg-primary rounded-full animate-[bounce_0.6s_infinite_0.3s]"></span>
                <span className="w-1 h-[90%] bg-primary-hover rounded-full animate-[bounce_0.6s_infinite_0.15s]"></span>
                <span className="w-1 h-[40%] bg-primary rounded-full animate-[bounce_0.6s_infinite_0.4s]"></span>
              </div>
            )}
          </motion.div>

          {/* Stats card row/grid (Skeuomorphic + Premium White) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.15 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-2"
          >
            <div className="p-4 bg-white border border-gray-200/60 rounded-xl skeuo-card text-center shadow-sm">
              <div className="font-mono text-[9px] text-[#1B4FFF] tracking-wider uppercase font-bold mb-1">PROJECTS</div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-gray-900">15</div>
              <div className="text-[9px] text-gray-400 font-mono mt-1">Self-Built / Live</div>
            </div>
            <div className="p-4 bg-white border border-gray-200/60 rounded-xl skeuo-card text-center shadow-sm">
              <div className="font-mono text-[9px] text-[#1B4FFF] tracking-wider uppercase font-bold mb-1">REPLIT AGENT</div>
              <div className="font-display text-xl sm:text-2xl font-bold text-gray-900 leading-normal">TOP 10%</div>
              <div className="text-[9px] text-gray-400 font-mono mt-1">Global User</div>
            </div>
            <div className="p-4 bg-white border border-gray-200/60 rounded-xl skeuo-card text-center shadow-sm">
              <div className="font-mono text-[9px] text-[#1B4FFF] tracking-wider uppercase font-bold mb-1">CERTS</div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-gray-900">6</div>
              <div className="text-[9px] text-gray-400 font-mono mt-1">AI & Python</div>
            </div>
          </motion.div>

          {/* Social Links Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.2 }}
            className="flex items-center gap-4 pt-4"
          >
            <a 
              href={personalInfo.github} 
              id="github-hero-link"
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-primary transition-all p-2.5 rounded-full border border-gray-200 bg-white hover:border-primary/30 shadow-sm"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href={personalInfo.linkedin} 
              id="linkedin-hero-link"
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-primary transition-all p-2.5 rounded-full border border-gray-200 bg-white hover:border-primary/30 shadow-sm"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href={`mailto:${personalInfo.email}`} 
              id="mail-hero-link"
              className="hover:text-primary transition-all p-2.5 rounded-full border border-gray-200 bg-white hover:border-primary/30 shadow-sm"
              title="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <div className="h-5 w-px bg-gray-200 hidden sm:block mx-1" />
            <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-gray-500">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>{personalInfo.location}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Professional Portrait / Coding Setup Illustration */}
        <div className="flex-1 flex justify-center relative">
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl z-0 pointer-events-none" />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.9 }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[350px] md:h-[350px] z-10"
          >
            {/* Skeuomorphic rotating border outline panels */}
            <div className="absolute inset-0 border border-gray-200 rotate-6 rounded-2xl shadow-sm bg-white/20 pointer-events-none transition-transform duration-500 hover:rotate-3"></div>
            <div className="absolute inset-0 border border-primary/10 -rotate-3 rounded-2xl shadow-sm bg-white/20 pointer-events-none transition-transform duration-500 hover:rotate-1"></div>
            
            <div className="relative w-full h-full bg-[#f4f4f2] rounded-2xl overflow-hidden border border-gray-200 shadow-md flex items-center justify-center">
              <svg viewBox="0 0 400 500" className="w-full h-full object-cover select-none pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                {/* Background: Deep crimson red to dark red gradient */}
                <defs>
                  <linearGradient id="bgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#e11d48" />
                    <stop offset="50%" stopColor="#be123c" />
                    <stop offset="100%" stopColor="#881337" />
                  </linearGradient>
                  <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1a050d" />
                    <stop offset="100%" stopColor="#0a0205" />
                  </linearGradient>
                  <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9f1239" />
                    <stop offset="50%" stopColor="#e11d48" />
                    <stop offset="100%" stopColor="#4c0519" />
                  </linearGradient>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Solid Background */}
                <rect width="400" height="500" fill="url(#bgGrad)" />

                {/* Vertical Background Matrix/Tech Lines */}
                <g opacity="0.15">
                  <line x1="40" y1="0" x2="40" y2="500" stroke="#ffffff" strokeWidth="1" strokeDasharray="10,15" />
                  <line x1="80" y1="0" x2="80" y2="500" stroke="#ffffff" strokeWidth="1.5" />
                  <line x1="120" y1="0" x2="120" y2="500" stroke="#ffffff" strokeWidth="1" strokeDasharray="5,10" />
                  <line x1="160" y1="0" x2="160" y2="500" stroke="#ffffff" strokeWidth="1" />
                  <line x1="200" y1="0" x2="200" y2="500" stroke="#ffffff" strokeWidth="2" strokeDasharray="15,20" />
                  <line x1="240" y1="0" x2="240" y2="500" stroke="#ffffff" strokeWidth="1" />
                  <line x1="280" y1="0" x2="280" y2="500" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="8,8" />
                  <line x1="320" y1="0" x2="320" y2="500" stroke="#ffffff" strokeWidth="1" />
                  <line x1="360" y1="0" x2="360" y2="500" stroke="#ffffff" strokeWidth="2" strokeDasharray="20,10" />
                </g>

                {/* Desk Surface (White/Light Gray) */}
                <path d="M 0 420 L 400 420 L 400 500 L 0 500 Z" fill="#f8fafc" />
                <line x1="0" y1="420" x2="400" y2="420" stroke="#cbd5e1" strokeWidth="2" />

                {/* Coffee Cup on Desk */}
                <path d="M 45 440 C 45 460 50 465 65 465 C 80 465 85 460 85 440 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                {/* Cup Handle */}
                <path d="M 85 445 C 93 445 93 457 85 457" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
                {/* Saucer */}
                <ellipse cx="65" cy="466" rx="22" ry="4" fill="#cbd5e1" />
                {/* Coffee Liquid */}
                <path d="M 50 440 C 55 440 60 442 65 442 C 70 442 75 440 80 440 Z" fill="#7c2d12" />
                {/* Steam lines */}
                <path d="M 58 433 Q 60 427 58 423" fill="none" stroke="#e2e8f0" strokeWidth="1" opacity="0.7" />
                <path d="M 65 435 Q 67 428 65 422" fill="none" stroke="#e2e8f0" strokeWidth="1" opacity="0.7" />
                <path d="M 72 433 Q 70 426 72 421" fill="none" stroke="#e2e8f0" strokeWidth="1" opacity="0.7" />

                {/* Pen Holder / Cup on Desk */}
                <rect x="15" y="430" width="22" height="35" rx="3" fill="#475569" />
                {/* Pens */}
                <line x1="18" y1="430" x2="12" y2="412" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" />
                <line x1="26" y1="430" x2="26" y2="408" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="32" y1="430" x2="38" y2="415" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

                {/* Keyboard */}
                <rect x="110" y="445" width="110" height="15" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="115" y1="449" x2="215" y2="449" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,2" />
                <line x1="115" y1="454" x2="215" y2="454" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,1" />

                {/* Computer Monitor Base */}
                <path d="M 130 420 L 150 360 L 170 360 L 190 420 Z" fill="#1e293b" />
                <ellipse cx="160" cy="420" rx="40" ry="6" fill="#0f172a" />

                {/* Computer Monitor Body */}
                <rect x="40" y="80" width="240" height="165" rx="10" fill="#0f172a" stroke="#1e293b" strokeWidth="4" />
                <rect x="44" y="84" width="232" height="157" rx="6" fill="url(#screenGrad)" />

                {/* Glowing Red Lines of Code on Monitor */}
                <circle cx="54" cy="94" r="3" fill="#f43f5e" />
                <circle cx="64" cy="94" r="3" fill="#fbbf24" />
                <circle cx="74" cy="94" r="3" fill="#34d399" />
                <rect x="90" y="91" width="60" height="6" rx="2" fill="#1e293b" />

                {/* Code Line Group with Glow */}
                <g filter="url(#glow)" opacity="0.9">
                  <rect x="52" y="112" width="50" height="4" rx="1" fill="#f43f5e" />
                  <rect x="52" y="120" width="75" height="4" rx="1" fill="#fda4af" />
                  <rect x="64" y="128" width="85" height="4" rx="1" fill="#f43f5e" />
                  <rect x="64" y="136" width="60" height="4" rx="1" fill="#ffffff" />
                  <rect x="130" y="136" width="35" height="4" rx="1" fill="#f43f5e" />
                  <rect x="76" y="144" width="110" height="4" rx="1" fill="#fda4af" />
                  <rect x="76" y="152" width="70" height="4" rx="1" fill="#ffffff" opacity="0.8" />
                  <rect x="152" y="152" width="40" height="4" rx="1" fill="#f43f5e" />
                  <rect x="76" y="160" width="95" height="4" rx="1" fill="#fda4af" />
                  <rect x="64" y="168" width="40" height="4" rx="1" fill="#f43f5e" />
                  <rect x="64" y="176" width="80" height="4" rx="1" fill="#ffffff" />
                  <rect x="52" y="184" width="30" height="4" rx="1" fill="#f43f5e" />
                  <rect x="52" y="192" width="120" height="4" rx="1" fill="#fda4af" />
                  <rect x="52" y="200" width="90" height="4" rx="1" fill="#ffffff" />
                  <rect x="52" y="208" width="45" height="4" rx="1" fill="#f43f5e" />
                </g>

                {/* Side Panel / File Tree */}
                <rect x="238" y="112" width="30" height="110" rx="2" fill="#111827" opacity="0.6" />
                <rect x="242" y="118" width="22" height="3" fill="#4b5563" />
                <rect x="242" y="125" width="18" height="2" fill="#4b5563" />
                <rect x="246" y="131" width="14" height="2" fill="#f43f5e" opacity="0.5" />
                <rect x="246" y="137" width="16" height="2" fill="#4b5563" />
                <rect x="242" y="143" width="20" height="2" fill="#4b5563" />
                <rect x="246" y="149" width="12" height="2" fill="#4b5563" />

                {/* Programmer Character */}
                <ellipse cx="260" cy="460" rx="75" ry="25" fill="#000000" opacity="0.3" />

                {/* Torso (Red Hoodie) */}
                <path d="M 180 500 L 195 440 C 195 380 230 360 270 360 C 310 360 345 380 345 440 L 360 500 Z" fill="url(#hoodieGrad)" stroke="#1e050d" strokeWidth="1.5" />
                <path d="M 230 362 C 240 380 250 385 270 385 C 290 385 300 380 310 362" fill="none" stroke="#4c0519" strokeWidth="2.5" />
                <path d="M 195 440 Q 220 410 240 440" fill="none" stroke="#4c0519" strokeWidth="2" />
                <path d="M 345 440 Q 320 410 300 440" fill="none" stroke="#4c0519" strokeWidth="2" />
                <path d="M 220 470 Q 270 450 320 470" fill="none" stroke="#4c0519" strokeWidth="1.5" />
                <path d="M 205 485 Q 270 475 335 485" fill="none" stroke="#1e050d" strokeWidth="1" />

                {/* Head */}
                <rect x="254" y="325" width="28" height="25" rx="4" fill="#fda4af" stroke="#4c0519" strokeWidth="1" />
                <path d="M 240 280 C 240 250 255 240 275 240 C 295 240 310 250 310 280 C 310 305 295 325 275 325 C 255 325 240 305 240 280 Z" fill="#fda4af" stroke="#4c0519" strokeWidth="1.5" />

                {/* Hair */}
                <path d="M 240 275 C 235 260 245 240 265 238 C 285 236 305 242 310 260 C 315 270 312 285 305 290 C 295 270 280 265 265 270 C 255 272 248 278 240 275 Z" fill="#1e293b" />
                <path d="M 250 242 L 245 235 L 255 238 L 260 230 L 268 238 L 275 228 L 282 238 L 290 232 L 295 242" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
                <path d="M 305 265 L 312 268 L 306 273 L 311 278 L 302 282" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />

                {/* Headphones */}
                <path d="M 246 250 A 30 30 0 0 1 304 250" fill="none" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M 246 250 A 30 30 0 0 1 304 250" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
                <rect x="238" y="265" width="10" height="25" rx="5" fill="#1e293b" transform="rotate(-10, 243, 277)" />
                <g transform="rotate(10, 302, 277)">
                  <rect x="295" y="262" width="14" height="30" rx="6" fill="#0f172a" />
                  <rect x="297" y="265" width="10" height="24" rx="4" fill="#334155" />
                  <rect x="300" y="269" width="4" height="16" rx="2" fill="#f43f5e" filter="url(#glow)" />
                  <rect x="300" y="255" width="4" height="8" fill="#94a3b8" />
                </g>

                {/* Left hand typing */}
                <path d="M 175 440 C 165 440 145 445 135 455 C 130 460 135 468 145 465 C 155 462 170 455 180 445 Z" fill="#fda4af" stroke="#4c0519" strokeWidth="1" />

                {/* Floating Tech Accents */}
                <circle cx="310" cy="120" r="4" fill="#fda4af" opacity="0.6" filter="url(#glow)" />
                <circle cx="90" cy="310" r="3" fill="#f43f5e" opacity="0.5" filter="url(#glow)" />
                <circle cx="340" cy="220" r="5" fill="#f43f5e" opacity="0.4" filter="url(#glow)" />
                <path d="M 325 180 L 335 180 M 330 175 L 330 185" stroke="#fda4af" strokeWidth="1.5" opacity="0.7" />
                <path d="M 75 340 L 85 340 M 80 335 L 80 345" stroke="#f43f5e" strokeWidth="1.5" opacity="0.6" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </div>

      {/* Floating scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none opacity-40">
        <span className="text-[10px] font-mono tracking-widest uppercase text-gray-500">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-1.5 h-3 bg-primary rounded-full"
        />
      </div>
    </section>
  );
}

