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
  Copy,
  Check,
  X,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

const WhatsappIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-0.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const [showOptionsModal, setShowOptionsModal] = useState(false);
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
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }
    setErrorMessage('');
    setShowOptionsModal(true);
  };

  const cleanPhone = personalInfo.phone.replace(/[^\d]/g, '');

  const getFormattedMessageText = () => {
    const senderName = formData.name || 'Visitor';
    const senderEmail = formData.email || 'Not provided';
    const subjectText = formData.subject ? `Subject: ${formData.subject}\n` : '';
    const bodyText = formData.message || 'Hi Syed Shahnawaz, I reached out through your portfolio!';

    return `Hi Syed Shahnawaz,\n\nName: ${senderName}\nEmail: ${senderEmail}\n${subjectText}\nMessage:\n${bodyText}`;
  };

  const handleSendWhatsapp = () => {
    const text = getFormattedMessageText();
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = () => {
    const mailSubject = formData.subject || `Portfolio Inquiry from ${formData.name || 'Visitor'}`;
    const mailBody = getFormattedMessageText();
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
    window.location.href = mailtoUrl;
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
            className="md:col-span-7 p-6 md:p-8 rounded-2xl border border-gray-200/60 bg-white skeuo-card shadow-sm flex flex-col justify-between parallax-normal relative"
          >
            <form onSubmit={handleSubmit} className="flex flex-col h-full justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-primary font-bold">Direct Message</h4>
                  <span className="text-[10px] text-gray-400 font-mono">Fast &amp; Direct</span>
                </div>
                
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
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-[#f9f9f7] text-gray-800 text-xs focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all font-sans resize-none shadow-inner"
                    placeholder="Type your message here..."
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  id="submit-contact-btn"
                  className="px-6 py-3.5 rounded-xl font-mono text-xs font-extrabold uppercase tracking-wider transition-all duration-300 w-full flex items-center justify-center gap-2 border bg-primary border-primary text-white hover:bg-primary-hover shadow-md shadow-primary/15 hover:shadow-xl cursor-pointer"
                >
                  <Send className="w-4 h-4 text-white" />
                  Transmit Message
                </button>

                {/* Instant Quick Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleSendWhatsapp}
                    id="quick-whatsapp-btn"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-emerald-200 bg-emerald-50/80 hover:bg-emerald-100/80 text-emerald-700 text-xs font-mono font-bold transition-all cursor-pointer shadow-sm"
                  >
                    <WhatsappIcon className="w-4 h-4 text-emerald-600" />
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={handleSendEmail}
                    id="quick-email-btn"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-red-200 bg-red-50/80 hover:bg-red-100/80 text-red-700 text-xs font-mono font-bold transition-all cursor-pointer shadow-sm"
                  >
                    <Mail className="w-4 h-4 text-red-600" />
                    Email Client
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Modal Popup for Transmitting Message with Email and WhatsApp Options */}
      <AnimatePresence>
        {showOptionsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-lg bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowOptionsModal(false)}
                id="close-options-modal-btn"
                className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary border border-primary/20">
                  <Send className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-extrabold text-gray-900">Transmit Message</h3>
                  <p className="text-xs text-gray-500 font-sans">Choose your preferred channel to send to Syed Shahnawaz</p>
                </div>
              </div>

              {/* Message Summary Preview Box */}
              <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-4 my-5 space-y-2 text-xs font-sans">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200/60">
                  <span className="font-mono text-gray-400 uppercase text-[10px] font-bold">From:</span>
                  <span className="font-semibold text-gray-800">{formData.name} ({formData.email})</span>
                </div>
                {formData.subject && (
                  <div className="flex items-center justify-between pb-2 border-b border-gray-200/60">
                    <span className="font-mono text-gray-400 uppercase text-[10px] font-bold">Subject:</span>
                    <span className="font-semibold text-gray-800">{formData.subject}</span>
                  </div>
                )}
                <div>
                  <span className="font-mono text-gray-400 uppercase text-[10px] font-bold block mb-1">Message Preview:</span>
                  <p className="text-gray-700 bg-white p-2.5 rounded-xl border border-gray-200/60 leading-relaxed font-sans max-h-32 overflow-y-auto whitespace-pre-wrap">
                    {formData.message}
                  </p>
                </div>
              </div>

              {/* Option Buttons: WhatsApp & Email */}
              <div className="space-y-3 pt-2">
                <p className="text-[11px] font-mono text-center uppercase tracking-wider text-gray-500 font-bold">
                  Select Channel
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* WhatsApp Option */}
                  <button
                    type="button"
                    onClick={() => {
                      handleSendWhatsapp();
                      setShowOptionsModal(false);
                    }}
                    id="modal-send-whatsapp-btn"
                    className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold transition-all shadow-md shadow-emerald-600/20 hover:shadow-lg cursor-pointer"
                  >
                    <WhatsappIcon className="w-5 h-5 text-white" />
                    <span>Send via WhatsApp</span>
                  </button>

                  {/* Email Option */}
                  <button
                    type="button"
                    onClick={() => {
                      handleSendEmail();
                      setShowOptionsModal(false);
                    }}
                    id="modal-send-email-btn"
                    className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-mono text-xs font-bold transition-all shadow-md shadow-primary/20 hover:shadow-lg cursor-pointer"
                  >
                    <Mail className="w-5 h-5 text-white" />
                    <span>Send via Email</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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

