import React, { useEffect, useRef } from 'react';
import { certificationsData } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Award, CheckCircle2, Bookmark } from 'lucide-react';

export default function Certifications() {
  const [ref, isVisible] = useScrollReveal(0.08);

  const outerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const xRef = useRef(0);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationFrameId: number;
    const speed = 0.5; // Smooth gentle slide speed

    const animate = () => {
      if (!hoveredRef.current && !draggingRef.current) {
        let x = xRef.current;
        x += speed;
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0 && x >= halfWidth) {
          x = 0;
        }
        xRef.current = x;
        track.style.transform = `translateX(${-x}px)`;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    draggingRef.current = true;
    startXRef.current = e.clientX;
    startScrollRef.current = xRef.current;
    if (outerRef.current) {
      outerRef.current.style.cursor = 'grabbing';
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current || !trackRef.current) return;
      const deltaX = startXRef.current - e.clientX;
      let newX = startScrollRef.current + deltaX;

      const halfWidth = trackRef.current.scrollWidth / 2;
      if (halfWidth > 0) {
        if (newX < 0) {
          newX += halfWidth;
        } else if (newX >= halfWidth) {
          newX -= halfWidth;
        }
      }
      xRef.current = newX;
      trackRef.current.style.transform = `translateX(${-newX}px)`;
    };

    const handleMouseUp = () => {
      draggingRef.current = false;
      if (outerRef.current) {
        outerRef.current.style.cursor = 'grab';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <section 
      ref={ref as any}
      id="certifications" 
      className={`py-24 px-6 md:px-10 bg-white relative border-b border-gray-200/40 premium-reveal ${
        isVisible ? 'visible' : ''
      }`}
    >
      {/* Background decoration */}
      <div className="absolute top-[20%] right-[-10%] w-80 h-80 rounded-full bg-primary/3 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto max-w-5xl relative z-10 mb-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">
            Certifications & Badges
          </h2>
          <p className="text-gray-500 font-sans text-sm mt-3 max-w-lg mx-auto">
            Professional certifications, advanced training completions, and platform achievements.
          </p>
        </div>
      </div>

      {/* Infinite Scroll Outer */}
      <div 
        ref={outerRef}
        className="w-full overflow-hidden cursor-grab select-none pb-8 relative"
        onMouseEnter={() => { hoveredRef.current = true; }}
        onMouseLeave={() => { hoveredRef.current = false; }}
        onMouseDown={handleMouseDown}
      >
        {/* Shadow Overlays to fade-out the edges beautifully */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scroll Track */}
        <div 
          ref={trackRef}
          className="flex gap-6 w-max will-change-transform py-2 parallax-normal"
        >
          {/* Duplicated list of certifications to guarantee a seamless infinite loop */}
          {[...certificationsData, ...certificationsData].map((cert, index) => {
            const isReplit = cert.issuer === 'Replit';
            return (
              <div
                key={index}
                className={`p-6 w-[340px] md:w-[380px] flex-shrink-0 flex items-start gap-4 group skeuo-card ${
                  isReplit ? 'border-[#1B4FFF]/25 bg-gradient-to-br from-white to-blue-50/20' : ''
                }`}
              >
                {/* Badge/Icon container */}
                <div className={`p-3.5 rounded-xl border text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 ${
                  isReplit ? 'bg-[#EEF2FF] border-blue-100 text-[#1B4FFF]' : 'bg-primary/5 border-primary/10'
                }`}>
                  <Bookmark className="w-5 h-5" />
                </div>

                {/* Text content */}
                <div className="flex-1 min-w-0 font-sans">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className={`font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      isReplit ? 'text-[#1B4FFF] bg-[#EEF2FF] border-blue-100' : 'text-primary bg-primary/5 border-primary/10'
                    }`}>
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-[10px] text-gray-400 font-medium">
                      {cert.date}
                    </span>
                    {cert.badge && (
                      <span className={`font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        isReplit ? 'text-[#1B4FFF] bg-[#EEF2FF] border-blue-200' : 'text-emerald-600 bg-emerald-50 border-emerald-100'
                      }`}>
                        {cert.badge}
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm font-display font-bold text-gray-900 leading-snug group-hover:text-primary transition-colors duration-300 line-clamp-2">
                    {cert.title}
                  </h4>
                  
                  <p className="text-xs text-gray-400 mt-2 flex items-center gap-1 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                    Verified credential
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
