import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { personalInfo } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Github, 
  Linkedin, 
  Instagram,
  CheckCircle2, 
  Sparkles, 
  Clock,
  Copy,
  Check
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [ref, isVisible] = useScrollReveal(0.08);
  const [showToast, setShowToast] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(personalInfo.email).then(() => {
      setCopied(true);
      setShowToast(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }
    setErrorMessage('');
    setIsSubmitting(true);

    // Simulate sending email api
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  return (
    <section 
      ref={ref as any}
      id="contact" 
      className={`py-24 px-6 md:px-10 bg-[#FAFAF8] relative overflow-hidden border-b border-gray-200/40 premium-reveal ${
        isVisible ? 'visible' : ''
      }`}
    >
      {/* Interactive top ambient mesh background */}
      <div className="absolute top-[20%] right-[5%] w-96 h-96 rounded-full bg-primary/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-primary/3 blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">
            Get In Touch
          </h2>
          <p className="text-gray-500 font-sans text-sm mt-3 max-w-lg mx-auto">
            Have an internship opening, a project proposal, or just want to discuss deep learning? Reach out anytime!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Quick Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 flex flex-col justify-between p-6 md:p-8 rounded-2xl border border-gray-200/60 bg-white skeuo-card shadow-sm parallax-slow"
          >
            <div>
              <h4 className="text-lg font-display font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" /> Let's Collaborate
              </h4>
              <p className="text-gray-600 text-xs font-normal leading-relaxed mb-8">
                I am actively seeking <strong className="text-primary font-bold">internship opportunities</strong> and collaborative open-source or commercial AI projects. I am ready to relocate or work remotely.
              </p>

              {/* Direct Info Links */}
              <div className="space-y-6">
                <div 
                  onClick={handleCopyEmail}
                  id="contact-mail-copy-card"
                  className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-white hover:border-primary/30 transition-all duration-300 group cursor-pointer shadow-sm relative overflow-hidden"
                  title="Click to copy email address"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg border border-gray-200 bg-white group-hover:border-primary/50 transition-colors shadow-inner flex items-center justify-center">
                      <Mail className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold">Email Address</p>
                      <p className="text-xs font-semibold text-gray-700 group-hover:text-primary transition-colors">{personalInfo.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyEmail(e);
                    }}
                    type="button"
                    className={`p-1.5 rounded-md border transition-all cursor-pointer shadow-sm flex items-center justify-center ${
                      copied 
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-600' 
                        : 'border-gray-200 bg-gray-50 text-gray-400 hover:text-primary hover:border-primary/30'
                    }`}
                    title="Copy to clipboard"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <a 
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} 
                  id="contact-phone-link"
                  className="flex items-start gap-4 p-3 rounded-xl border border-gray-100 bg-white hover:border-primary/30 transition-all duration-300 group cursor-pointer shadow-sm"
                >
                  <div className="p-2.5 rounded-lg border border-gray-200 bg-white group-hover:border-primary/50 transition-colors shadow-inner flex items-center justify-center">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold">Phone Number</p>
                    <p className="text-xs font-semibold text-gray-700 group-hover:text-primary transition-colors">{personalInfo.phone}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-3 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="p-2.5 rounded-lg border border-gray-200 bg-white shadow-inner flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold">Location Base</p>
                    <p className="text-xs font-semibold text-gray-700">{personalInfo.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro details / Social Links */}
            <div className="mt-8 border-t border-gray-100 pt-6">
              <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold mb-4">Connect Socially</p>
              <div className="flex flex-wrap items-center gap-3">
                <a 
                  href={personalInfo.github} 
                  id="contact-github-link"
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-xs font-mono text-gray-600 hover:text-primary hover:border-primary/30 transition-all duration-300 cursor-pointer shadow-sm"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a 
                  href={personalInfo.linkedin} 
                  id="contact-linkedin-link"
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-xs font-mono text-gray-600 hover:text-primary hover:border-primary/30 transition-all duration-300 cursor-pointer shadow-sm"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a 
                  href={personalInfo.instagram} 
                  id="contact-instagram-link"
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-xs font-mono text-gray-600 hover:text-pink-600 hover:border-pink-300 transition-all duration-300 cursor-pointer shadow-sm"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-500" />
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 p-6 md:p-8 rounded-2xl border border-gray-200/60 bg-white skeuo-card shadow-sm flex flex-col justify-between parallax-normal"
          >
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16 h-full"
              >
                <div className="p-4 rounded-full bg-primary/10 border border-primary/20 text-primary mb-5 animate-bounce">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h4 className="text-xl font-display font-bold text-gray-900 mb-2">Message Dispatched!</h4>
                <p className="text-gray-500 text-xs max-w-sm font-normal leading-relaxed mb-6">
                  Thank you for reaching out, Syed Shahnawaz will receive this message shortly and respond to your email.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  id="contact-reset-btn"
                  className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-xs font-mono text-gray-600 hover:text-primary hover:bg-gray-50 transition-all cursor-pointer shadow-sm"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col h-full justify-between gap-6">
                <div className="space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-primary font-bold mb-4 border-b border-gray-100 pb-2">Direct Message</h4>
                  
                  {errorMessage && (
                    <p className="text-xs text-red-600 border border-red-200 bg-red-50 px-3 py-2 rounded-lg font-mono">
                      {errorMessage}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name-input" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold">Your Name *</label>
                      <input 
                        type="text" 
                        name="name"
                        id="name-input"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-[#f9f9f7] text-gray-800 text-xs focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all font-sans shadow-inner"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="email-input" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold">Email Address *</label>
                      <input 
                        type="email" 
                        name="email"
                        id="email-input"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-[#f9f9f7] text-gray-800 text-xs focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all font-sans shadow-inner"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="subject-input" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold">Subject</label>
                    <input 
                      type="text" 
                      name="subject"
                      id="subject-input"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-[#f9f9f7] text-gray-800 text-xs focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all font-sans shadow-inner"
                      placeholder="Opportunity Details"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message-input" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold">Message *</label>
                    <textarea 
                      name="message"
                      id="message-input"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-[#f9f9f7] text-gray-800 text-xs focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all font-sans resize-none shadow-inner"
                      placeholder="Type your message here..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  id="submit-contact-btn"
                  disabled={isSubmitting}
                  className={`px-6 py-3.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 w-full flex items-center justify-center gap-2 border cursor-pointer ${
                    isSubmitting 
                      ? 'bg-gray-100 border-gray-200 text-gray-400' 
                      : 'bg-primary border-primary text-white hover:bg-primary-hover hover:border-primary shadow-md shadow-primary/10 hover:shadow-lg'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin text-gray-400" />
                      Dispatching Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      Transmit Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Subtle Success Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-white border border-gray-200/80 rounded-xl shadow-lg shadow-black/[0.04]"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center">
              <Check className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <p className="text-xs font-semibold text-gray-900">Email Copied!</p>
              <p className="text-[10px] text-gray-500 font-mono">{personalInfo.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

