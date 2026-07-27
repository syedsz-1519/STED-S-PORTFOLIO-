import React, { useState } from 'react';
import { motion } from 'motion/react';
import { skillsData } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Sparkles, BrainCircuit, Code2, Layers, Wrench } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);
  const [ref, isVisible] = useScrollReveal(0.08);

  const getCategoryIcon = (categoryName: string, isActive: boolean) => {
    const iconClass = isActive ? "w-5 h-5 text-white" : "w-5 h-5 text-primary";
    switch (categoryName) {
      case "Artificial Intelligence & ML":
        return <BrainCircuit className={iconClass} />;
      case "Languages & Core":
        return <Code2 className={iconClass} />;
      case "Web Development":
        return <Layers className={iconClass} />;
      case "Tools & DevOps":
        return <Wrench className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  return (
    <section 
      ref={ref as any}
      id="skills" 
      className={`py-24 px-6 md:px-10 bg-white relative border-b border-gray-200/50 premium-reveal ${
        isVisible ? 'visible' : ''
      }`}
    >
      {/* Background decoration */}
      <div className="absolute bottom-[10%] right-[10%] w-72 h-72 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">
            Technical Stack
          </h2>
          <p className="text-gray-500 font-sans text-sm mt-3 max-w-lg mx-auto">
            A comprehensive overview of my technical capabilities, ranging from foundational math/programming to cutting-edge deep learning systems.
          </p>
        </div>

        {/* Tab Headers */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 border-b border-gray-100 pb-4 print:hidden parallax-fast">
          {skillsData.map((category, index) => (
            <button
              key={category.name}
              id={`skills-tab-${index}`}
              onClick={() => setActiveTab(index)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                activeTab === index
                  ? 'bg-primary border-primary/20 text-white shadow-md'
                  : 'bg-transparent border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-100/50'
              }`}
            >
              {getCategoryIcon(category.name, activeTab === index)}
              {category.name}
            </button>
          ))}
        </div>

        {/* Tab Body - Skills Grid (Screen-only) */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 bg-[#fbfbf9] border border-gray-200/60 p-6 md:p-10 rounded-2xl skeuo-card shadow-sm print:hidden parallax-normal"
        >
          {skillsData[activeTab].skills.map((skill, index) => (
            <div key={skill.name} className="flex flex-col gap-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-gray-800">{skill.name}</span>
                <span className="text-primary font-bold">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden border border-gray-300/10 p-[1px] shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, ease: "easeOut", delay: index * 0.05 }}
                  className="h-full rounded-full bg-primary"
                />
              </div>
            </div>
          ))}
        </motion.div>

        {/* All Skills Grid (Print-only, showing all categories at once) */}
        <div className="hidden print:grid grid-cols-2 gap-6 w-full text-left mt-6">
          {skillsData.map((category) => (
            <div key={category.name} className="col-span-1 border border-gray-200/50 p-6 rounded-2xl bg-white skeuo-card page-break-inside-avoid">
              <h4 className="font-display font-bold text-xs text-[#1B4FFF] border-b border-gray-100 pb-2 mb-4 uppercase tracking-wider flex items-center gap-2">
                {getCategoryIcon(category.name, false)}
                {category.name}
              </h4>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-bold text-gray-800">{skill.name}</span>
                      <span className="text-primary font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden border border-gray-300/10">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Bottom Accent */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-12 p-6 rounded-2xl border border-gray-200/60 bg-white skeuo-card shadow-sm text-gray-600 print:hidden parallax-slow">
          <div className="flex items-center gap-2.5 font-mono text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            <span>Continuous Learning Cycles</span>
          </div>
          <div className="flex items-center gap-2.5 font-mono text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-hover animate-pulse"></span>
            <span>PyTorch Centric ML Flow</span>
          </div>
          <div className="flex items-center gap-2.5 font-mono text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            <span>Clean UI Architecture</span>
          </div>
        </div>
      </div>
    </section>
  );
}

