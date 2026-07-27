import React from 'react';
import { motion } from 'motion/react';
import { educations } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GraduationCap, Award, Calendar, MapPin, Sparkles } from 'lucide-react';

export default function Education() {
  const [ref, isVisible] = useScrollReveal(0.08);

  return (
    <section 
      ref={ref as any}
      id="education" 
      className={`py-24 px-6 md:px-10 bg-[#FAFAF8] relative border-b border-gray-200/40 premium-reveal ${
        isVisible ? 'visible' : ''
      }`}
    >
      {/* Background soft blurs */}
      <div className="absolute top-[10%] left-[-10%] w-96 h-96 rounded-full bg-primary/3 blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">
            Education Timeline
          </h2>
          <p className="text-gray-500 font-sans text-sm mt-3 max-w-lg mx-auto">
            A chronological trace of my scholastic history, foundational courses, and academic achievements.
          </p>
        </div>

        {/* Timeline Path Container */}
        <div className="relative max-w-3xl mx-auto pl-6 md:pl-10 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-gray-200">
          {educations.map((edu, index) => (
            <motion.div
              key={index}
              id={`edu-node-${index}`}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative mb-14 last:mb-0 group"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 flex items-center justify-center w-[18px] h-[18px] rounded-full bg-white border border-gray-200 z-10 group-hover:border-primary group-hover:bg-primary/5 transition-colors duration-300 shadow-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-primary transition-colors duration-300 animate-pulse" />
              </div>

              {/* Education Main Info Card */}
              <div className={`p-6 md:p-8 rounded-2xl border border-gray-200/60 bg-white skeuo-card hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md ${index % 2 === 0 ? 'parallax-slow' : 'parallax-normal'}`}>
                {/* Timeline Header Tag */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-primary font-bold bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.duration}</span>
                  </div>
                  
                  {edu.score && (
                    <span className="font-mono text-xs font-bold text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                      {edu.score}
                    </span>
                  )}
                </div>

                <h4 className="text-xl font-display font-bold text-gray-900 mb-1 leading-tight">
                  {edu.degree}
                </h4>
                
                {edu.specialization && (
                  <p className="text-primary font-sans text-sm font-bold mb-3">
                    {edu.specialization}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 mb-5 font-mono">
                  <span className="font-bold text-gray-800">{edu.institution}</span>
                  <span className="hidden md:inline text-gray-200">|</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {edu.location}
                  </span>
                </div>

                {/* Achievements Bullet Points */}
                {edu.achievements && (
                  <div className="space-y-2 border-t border-gray-100 pt-4 mt-2">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold mb-2 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-primary" /> Key Milestones & Coursework
                    </p>
                    {edu.achievements.map((ach, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-gray-600 text-xs font-normal leading-relaxed">
                        <Award className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

