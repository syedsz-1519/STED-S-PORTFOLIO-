import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  ExternalLink, 
  Cpu, 
  Code, 
  Database, 
  Layers, 
  Wand2, 
  Workflow, 
  Terminal, 
  HelpCircle 
} from 'lucide-react';

interface ToolItem {
  name: string;
  category: 'AI & ML Tools' | 'Development & IDEs' | 'Frontend & Design' | 'Backend & Cloud';
  description: string;
  url: string;
  usage: string;
  isFavorite?: boolean;
}

const toolsData: ToolItem[] = [
  {
    name: 'PyTorch',
    category: 'AI & ML Tools',
    description: 'His primary open-source machine learning library used for building, training, and deploying deep neural networks.',
    url: 'https://pytorch.org',
    usage: 'Deep Learning',
    isFavorite: true
  },
  {
    name: 'TensorFlow',
    category: 'AI & ML Tools',
    description: 'An end-to-end open-source platform for machine learning, utilized for building complex computer vision and prediction models.',
    url: 'https://tensorflow.org',
    usage: 'Model Training'
  },
  {
    name: 'Jupyter Notebooks',
    category: 'AI & ML Tools',
    description: 'An interactive web-based computing environment used for exploratory data analysis, visualization, and ML prototyping.',
    url: 'https://jupyter.org',
    usage: 'Exploratory Prototyping',
    isFavorite: true
  },
  {
    name: 'Scikit-Learn',
    category: 'AI & ML Tools',
    description: 'A robust Python library for classical machine learning, providing efficient tools for data mining, fitting, and predictive analysis.',
    url: 'https://scikit-learn.org',
    usage: 'Machine Learning'
  },
  {
    name: 'OpenCV',
    category: 'AI & ML Tools',
    description: 'An open-source computer vision library used for real-time image processing, object detection, and visual computing.',
    url: 'https://opencv.org',
    usage: 'Computer Vision'
  },
  {
    name: 'VS Code',
    category: 'Development & IDEs',
    description: 'His primary, highly customized code editor configured with rich extensions for Python, TypeScript, and developer workflows.',
    url: 'https://code.visualstudio.com',
    usage: 'Code Editing',
    isFavorite: true
  },
  {
    name: 'Git & GitHub',
    category: 'Development & IDEs',
    description: 'Distributed version control and collaboration platform hosting his open-source repositories and development pipelines.',
    url: 'https://github.com',
    usage: 'Version Control',
    isFavorite: true
  },
  {
    name: 'FastAPI',
    category: 'Development & IDEs',
    description: 'A modern, fast, high-performance web framework for building APIs with Python, utilized in AutoSouq.',
    url: 'https://fastapi.tiangolo.com',
    usage: 'Backend APIs'
  },
  {
    name: 'React & Vite',
    category: 'Frontend & Design',
    description: 'The dynamic web library and ultra-fast build tool powering his responsive, interactive, and stateful web applications.',
    url: 'https://react.dev',
    usage: 'SPA Framework',
    isFavorite: true
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend & Design',
    description: 'A utility-first CSS framework used to build customized, beautiful interfaces with responsive details.',
    url: 'https://tailwindcss.com',
    usage: 'Responsive Styling',
    isFavorite: true
  },
  {
    name: 'Framer Motion',
    category: 'Frontend & Design',
    description: 'A production-ready motion library for React, enabling polished gesture interactions and responsive layout transitions.',
    url: 'https://motion.dev',
    usage: 'Interactive Motion'
  },
  {
    name: 'Figma',
    category: 'Frontend & Design',
    description: 'The collaborative interface design tool used to plan layout structures, component typography, and color palettes.',
    url: 'https://figma.com',
    usage: 'UI/UX Mockups'
  },
  {
    name: 'Firebase',
    category: 'Backend & Cloud',
    description: 'Google\'s backend-as-a-service suite, providing secure real-time Firestore database persistence and user authentication.',
    url: 'https://firebase.google.com',
    usage: 'Database & Auth',
    isFavorite: true
  },
  {
    name: 'Supabase',
    category: 'Backend & Cloud',
    description: 'An open-source Firebase alternative based on PostgreSQL, powering backend datastores and real-time bids for AutoSouq.',
    url: 'https://supabase.com',
    usage: 'PostgreSQL Backend'
  },
  {
    name: 'Vercel',
    category: 'Backend & Cloud',
    description: 'His preferred serverless hosting platform for deploying production SPAs and dynamic microservices with automated CI/CD.',
    url: 'https://vercel.com',
    usage: 'Cloud Deployment',
    isFavorite: true
  },
  {
    name: 'Docker',
    category: 'Backend & Cloud',
    description: 'A containerization tool used to create isolated development and production environments, ensuring build reproducibility.',
    url: 'https://docker.com',
    usage: 'Containerization'
  }
];

export default function ToolsStack() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'AI & ML Tools', 'Development & IDEs', 'Frontend & Design', 'Backend & Cloud'];

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'AI & ML Tools':
        return <Cpu className="w-4 h-4 text-primary" />;
      case 'Development & IDEs':
        return <Code className="w-4 h-4 text-primary" />;
      case 'Frontend & Design':
        return <Layers className="w-4 h-4 text-primary" />;
      case 'Backend & Cloud':
        return <Database className="w-4 h-4 text-primary" />;
      default:
        return <HelpCircle className="w-4 h-4 text-primary" />;
    }
  };

  const filteredTools = toolsData.filter((tool) => {
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tool.usage.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section 
      id="tools" 
      className="py-24 bg-white relative border-b border-gray-200/40 overflow-hidden"
    >
      {/* Decorative clean line background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none z-0 opacity-80" />
      
      {/* Visual glowing layout backdrop */}
      <div className="absolute top-[20%] right-[10%] w-[32rem] h-[32rem] rounded-full bg-primary/2 blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[10%] w-[28rem] h-[28rem] rounded-full bg-primary/3 blur-[120px] pointer-events-none z-0" />

      <div className="container mx-auto max-w-5xl relative z-10 px-6 md:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">
            Tools & Technologies I Use
          </h2>
          <p className="text-gray-500 font-sans text-sm mt-3 max-w-lg mx-auto">
            A curated index of the core libraries, development platforms, and cloud technologies I utilize to design, build, and deploy production software.
          </p>
        </div>

        {/* Filter and Search Panel */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 mb-12 bg-white p-4 rounded-2xl border border-gray-200/40 shadow-sm skeuo-card print:hidden">
          {/* Categories Tab list */}
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl font-mono text-[11px] font-bold tracking-wide transition-all duration-300 cursor-pointer border ${
                  activeCategory === cat
                    ? 'bg-primary text-white border-primary/20 shadow-sm clay-btn'
                    : 'bg-white border-gray-200/60 text-gray-500 hover:text-gray-900 hover:border-gray-300 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Real-time search bar */}
          <div className="relative min-w-[240px] flex-shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white skeuo-input rounded-xl py-2 pl-10 pr-4 text-xs font-sans text-gray-800 placeholder-gray-400 outline-none transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-mono font-bold"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Tools Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool, index) => (
              <motion.div
                layout
                key={tool.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(0.18, index * 0.035) }}
                className="group relative flex flex-col justify-between overflow-hidden skeuo-card p-6"
              >
                {/* Blue border hover slide effect */}
                <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top pointer-events-none" />
                
                {/* Glow backdrop on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.015] via-transparent to-primary/[0.005] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Top bar (Category Icon & Step / Favorite Tag) */}
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10 group-hover:bg-primary/10 group-hover:border-primary/25 transition-all duration-300">
                      {getCategoryIcon(tool.category)}
                    </div>
                    
                    <div className="flex items-center gap-1.5">
                      {tool.isFavorite && (
                        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/5 border border-primary/20 text-[9px] font-mono font-bold text-primary uppercase tracking-wider">
                          <Sparkles className="w-2.5 h-2.5 text-primary animate-pulse" /> Fav
                        </span>
                      )}
                      <span className="text-[9px] font-mono text-gray-400 font-bold uppercase tracking-wider">
                        {tool.usage}
                      </span>
                    </div>
                  </div>

                  {/* Tool Meta */}
                  <div className="relative z-10 mb-3">
                    <h4 className="text-base font-display font-bold text-gray-900 group-hover:text-primary transition-colors flex items-center gap-1.5">
                      {tool.name}
                    </h4>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                      {tool.category}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-500 font-sans text-xs font-normal leading-relaxed mb-6">
                    {tool.description}
                  </p>
                </div>

                {/* Footer Link Button */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between relative z-10">
                  <span className="text-[9px] font-mono text-gray-400">Open Resource</span>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-primary hover:text-white hover:border-primary text-gray-500 font-mono text-[10px] font-bold uppercase transition-all duration-300 cursor-pointer"
                  >
                    <span>Launch</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty fallback screen if search yields zero tools */}
          {filteredTools.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-12 flex flex-col items-center justify-center text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200"
            >
              <HelpCircle className="w-8 h-8 text-gray-300 mb-2" />
              <p className="text-gray-600 font-sans text-xs font-bold uppercase tracking-wider">No matching tools found</p>
              <p className="text-gray-400 font-sans text-xs mt-1">Try searching for a different keyword or category</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
