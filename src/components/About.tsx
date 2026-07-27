import React from 'react';
import { motion } from 'motion/react';
import { personalInfo } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { 
  User, 
  MapPin, 
  Mail, 
  Phone, 
  Sparkles, 
  Rocket, 
  Compass, 
  Briefcase 
} from 'lucide-react';

export default function About() {
  const [ref, isVisible] = useScrollReveal(0.08);
  const details = [
    { icon: <User className="w-5 h-5 text-primary" />, label: "Name", value: personalInfo.name, id: "detail-name" },
    { icon: <Briefcase className="w-5 h-5 text-primary" />, label: "Role", value: "AI/ML Developer", id: "detail-role" },
    { icon: <MapPin className="w-5 h-5 text-primary" />, label: "Location", value: personalInfo.location, id: "detail-loc" },
    { icon: <Mail className="w-5 h-5 text-primary" />, label: "Email", value: personalInfo.email, link: `mailto:${personalInfo.email}`, id: "detail-email" },
    { icon: <Phone className="w-5 h-5 text-primary" />, label: "Phone", value: personalInfo.phone, link: `tel:${personalInfo.phone.replace(/\s+/g, '')}`, id: "detail-phone" },
  ];

  return (
    <section 
      ref={ref as any}
      id="about" 
      className={`py-24 px-6 md:px-10 bg-[#fbfbf9] relative border-b border-gray-200/50 transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      {/* Background ambient light */}
      <div className="absolute top-[20%] left-[5%] w-80 h-80 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 tracking-tight">
            SYED SHAHNAWAZ
          </h2>
          <p className="text-gray-500 font-mono text-xs mt-2">
            AI/ML Developer &middot; Full-Stack Engineer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Main Biography Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 flex flex-col justify-between p-6 md:p-8 rounded-2xl border border-gray-200/60 bg-white skeuo-card shadow-sm parallax-slow"
          >
            <div>
              <h4 className="text-lg font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Compass className="w-5 h-5 text-primary" /> Executive Summary
              </h4>
              <p className="text-gray-600 leading-relaxed font-normal text-sm mb-6">
                I am an energetic, highly driven engineering student specializing in <strong className="font-semibold text-gray-900">Artificial Intelligence & Machine Learning</strong>. I love constructing advanced predictive models, configuring and fine-tuning Deep Neural Networks, and creating highly functional systems that utilize the latest transformer-based LLMs.
              </p>
              <p className="text-gray-600 leading-relaxed font-normal text-sm mb-6">
                As a developer, I excel in rapid system orchestration, building modular frontends with beautiful micro-interactions, and launching polished digital tools. I believe that engineering without styling is incomplete, and styling without heavy engineering is static. My goal is to merge these elements into high-performance web spaces.
              </p>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 text-primary flex items-start gap-3">
                <Rocket className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider mb-1">Internship Focus</p>
                  <p className="text-xs font-normal text-gray-700">
                    Currently seeking <strong className="text-primary font-bold">Summer / Fall 2026 internships</strong> in AI Engineering, Machine Learning, Data Science, or Full-Stack Development. Eager to solve real-world industry challenges within dynamic, fast-paced product teams.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Details Column */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 flex flex-col justify-between gap-6 parallax-normal"
          >
            {/* Details Bento Card */}
            <div className="p-6 md:p-8 rounded-2xl border border-gray-200/60 bg-white skeuo-card shadow-sm flex-1">
              <h4 className="text-sm font-mono uppercase tracking-wider text-primary font-bold mb-6 border-b border-gray-100 pb-3">
                Personal Credentials
              </h4>
              <div className="flex flex-col gap-5">
                {details.map((detail) => (
                  <div key={detail.id} className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg border border-gray-200 bg-white shadow-inner flex items-center justify-center">
                      {detail.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold">{detail.label}</p>
                      {detail.link ? (
                        <a 
                          href={detail.link} 
                          id={`${detail.id}-link`}
                          className="text-sm font-semibold text-gray-700 hover:text-primary transition-colors"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-gray-800">{detail.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Micro Quote */}
            <div className="p-5 rounded-2xl border border-gray-200/60 bg-white shadow-sm font-mono text-[11px] text-gray-500 italic flex items-center justify-between gap-4">
              <span>"The code determines what the machine does. The craftsmanship determines how elegantly it solves the problem."</span>
              <span className="text-primary font-bold not-italic font-sans">_SZ</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

