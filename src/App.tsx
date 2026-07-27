/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import GithubStats from './components/GithubStats';
import ToolsStack from './components/ToolsStack';
import Skills from './components/Skills';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import SEOManager from './components/SEOManager';
import InitialLoader from './components/InitialLoader';
import AnimatedBackground from './components/AnimatedBackground';

export default function App() {
  useEffect(() => {
    // Set up IntersectionObserver to trigger .premium-reveal animations on scroll
    const setupObserver = () => {
      const elementsToObserve = document.querySelectorAll('.premium-reveal, section');

      elementsToObserve.forEach((el) => {
        if (!el.classList.contains('premium-reveal')) {
          el.classList.add('premium-reveal');
        }
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              // Unobserve after revealing to prevent unnecessary recalculations
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      elementsToObserve.forEach((el) => observer.observe(el));

      return observer;
    };

    const observer = setupObserver();

    // Re-check after initial loader animation completes (e.g. 800ms)
    const timeoutId = setTimeout(() => {
      const refreshedElements = document.querySelectorAll('.premium-reveal, section');
      refreshedElements.forEach((el) => {
        if (!el.classList.contains('premium-reveal')) {
          el.classList.add('premium-reveal');
        }
      });
    }, 800);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FFFFFF] text-gray-800 overflow-x-hidden select-none selection:bg-primary/10 selection:text-primary-hover">
      {/* Initial load sequence animation */}
      <InitialLoader />

      {/* Dynamic dynamic SEO & Meta Tag Head Manager */}
      <SEOManager />

      {/* Decorative and hardware-accelerated fluid background animations */}
      <AnimatedBackground />
      
      {/* Fixed navbar */}
      <Navbar />
      <main className="relative z-10 flex flex-col">
        <Hero />
        <Projects />
        <GithubStats />
        <ToolsStack />
        <Skills />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      {/* Floating Gemini AI Assistant Chat Widget */}
      <ChatWidget />
    </div>
  );
}
