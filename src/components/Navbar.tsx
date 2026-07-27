import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data';
import { Menu, X, Terminal, MessageSquare, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Escape key closes mobile menu
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Tools', href: '#tools' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-gray-100/30 z-[100] pointer-events-none">
        <div 
          className="h-full bg-primary transition-all duration-75 ease-out shadow-[0_0_8px_rgba(27,79,255,0.6)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-surface-raised/80 border-b border-border-subtle backdrop-blur-md py-4 shadow-sm' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto max-w-5xl px-4 md:px-6 flex items-center justify-between">
          {/* Logo / Brand signature */}
          <a 
            href="#hero" 
            id="nav-logo-link"
            className="flex items-center gap-2.5 font-display text-base sm:text-lg font-black tracking-wider text-[var(--kimi-color-text-primary)] group cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none rounded-lg p-1"
          >
            <div className="p-2 rounded-lg bg-primary/5 border border-primary/10 group-hover:border-primary/30 group-hover:bg-primary/10 transition-all duration-300 shadow-inner">
              <Terminal className="w-4 h-4 text-primary" />
            </div>
            <span className="font-extrabold tracking-wide uppercase text-sm sm:text-base font-display">
              SYED SHAHNAWAZ
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-wider font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                id={`nav-link-${link.name.toLowerCase()}`}
                className="text-[var(--kimi-color-text-secondary)] hover:text-primary transition-colors cursor-pointer relative py-1 group focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none rounded-md px-1.5"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              id="theme-toggle-btn"
              className="p-2.5 rounded-xl border border-gray-200/50 dark:border-gray-800 bg-surface-raised text-[var(--kimi-color-text-secondary)] hover:text-primary transition-all cursor-pointer shadow-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            {/* Quick action blue Connect button */}
            <a
              href="#contact"
              id="nav-connect-btn"
              className="px-5 py-2.5 rounded-xl bg-[#1B4FFF] hover:bg-[#0038D1] text-white font-bold tracking-wider transition-all duration-300 flex items-center gap-1.5 cursor-pointer uppercase text-xs clay-btn focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Connect
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              id="mobile-theme-toggle-btn-direct"
              className="p-2 rounded-lg border border-gray-200 bg-surface-raised text-gray-500 hover:text-primary cursor-pointer shadow-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-nav-toggle"
              className="p-2 rounded-lg border border-gray-200 bg-surface-raised text-gray-500 hover:text-primary cursor-pointer shadow-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            id="mobile-nav-drawer"
            className="fixed inset-x-0 top-[73px] bg-surface-raised/95 border-b border-border-subtle backdrop-blur-xl z-40 md:hidden py-8 px-6 flex flex-col gap-6 shadow-lg"
          >
            <div className="flex flex-col gap-4 text-xs font-semibold tracking-wider uppercase">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  id={`mobile-nav-link-${link.name.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-[var(--kimi-color-text-secondary)] hover:text-primary transition-colors py-2 border-b border-gray-100 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none rounded-md px-2"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex gap-4 items-center">
              <a
                href="#contact"
                id="mobile-nav-connect-btn"
                onClick={() => setIsOpen(false)}
                className="flex-1 py-3 rounded-xl bg-[#1B4FFF] hover:bg-[#0038D1] text-white font-bold text-xs uppercase tracking-wider text-center cursor-pointer shadow-md clay-btn focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Connect
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
