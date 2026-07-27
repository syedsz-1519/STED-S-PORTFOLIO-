import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  CornerDownLeft, 
  AlertCircle,
  ArrowRight,
  RefreshCw
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Custom simple parser to render Markdown elements elegantly
function FormattedText({ text }: { text: string }) {
  // Replace triple backticks or single backticks, lists, bold text, and double line breaks
  const lines = text.split('\n');
  
  return (
    <div className="space-y-2 text-xs sm:text-sm leading-relaxed font-sans">
      {lines.map((line, idx) => {
        let trimmed = line.trim();
        
        // Handle headers
        if (trimmed.startsWith('### ')) {
          return (
            <h5 key={idx} className="font-bold text-gray-900 mt-3 mb-1 font-display">
              {trimmed.replace('### ', '')}
            </h5>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h4 key={idx} className="font-bold text-[#1B4FFF] mt-4 mb-1.5 font-display text-sm sm:text-base">
              {trimmed.replace('## ', '')}
            </h4>
          );
        }
        
        // Handle list items
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          const content = trimmed.substring(2);
          return (
            <div key={idx} className="flex items-start gap-1.5 ml-1 my-1">
              <span className="text-[#1B4FFF] mt-1 text-[10px] sm:text-xs">✦</span>
              <span className="text-gray-700">{renderInlineFormatting(content)}</span>
            </div>
          );
        }
        
        if (/^\d+\.\s/.test(trimmed)) {
          const match = trimmed.match(/^(\d+)\.\s(.*)/);
          if (match) {
            const [, num, content] = match;
            return (
              <div key={idx} className="flex items-start gap-1.5 ml-1 my-1">
                <span className="font-mono text-[10px] font-bold text-[#1B4FFF] mt-0.5">{num}.</span>
                <span className="text-gray-700">{renderInlineFormatting(content)}</span>
              </div>
            );
          }
        }

        // Default paragraph line
        if (trimmed === '') return <div key={idx} className="h-1.5" />;
        
        return (
          <p key={idx} className="text-gray-700">
            {renderInlineFormatting(line)}
          </p>
        );
      })}
    </div>
  );
}

// Parses bold **text** and `code` tags inline
function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let currentText = text;
  let keyIdx = 0;

  // Regex to match bold or backticks
  const regex = /(\*\*.*?\*\*|`.*?`|https?:\/\/[^\s]+)/g;
  const matches = currentText.split(regex);

  if (matches.length === 1) {
    return [text];
  }

  return matches.map((match, i) => {
    if (match.startsWith('**') && match.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-gray-950">
          {match.slice(2, -2)}
        </strong>
      );
    }
    if (match.startsWith('`') && match.endsWith('`')) {
      return (
        <code key={i} className="font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded text-rose-600 border border-slate-200">
          {match.slice(1, -1)}
        </code>
      );
    }
    if (match.startsWith('http://') || match.startsWith('https://')) {
      return (
        <a 
          key={i} 
          href={match} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#1B4FFF] underline hover:text-[#4D76FF] break-all"
        >
          {match}
        </a>
      );
    }
    return match;
  });
}

const STARTER_PROMPTS = [
  "Tell me about Syed's projects.",
  "What are Syed's core technical skills?",
  "Is Syed available for internships?",
  "What's his academic background?"
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hi there! I'm Syed Shahnawaz's virtual assistant. 🚀\n\nAsk me anything about Syed's projects, technical skill stack, academic background, or availability for internships!",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Trigger brief tooltip reminder
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  // Dismiss tooltip after a delay
  useEffect(() => {
    if (showTooltip) {
      const timer = setTimeout(() => {
        setShowTooltip(false);
      }, 9000);
      return () => clearTimeout(timer);
    }
  }, [showTooltip]);

  // Smooth scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Focus input when opening widget
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setError(null);
    setInputValue('');
    
    const userMsg: Message = {
      id: Math.random().toString(),
      role: 'user',
      content: trimmed,
      timestamp: new Date()
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          // Send chat history formatted properly
          messages: updatedMessages.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        }),
      });

      if (!response.ok) {
        throw new Error('Could not connect to Syed\'s assistant backend. Please try again.');
      }

      const data = await response.json();
      
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          role: 'assistant',
          content: data.text || "I apologize, but I could not formulate a response. Please ask me another question about Syed Shahnawaz.",
          timestamp: new Date()
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected connection issue occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: "Let's restart! 🚀 Ask me anything about Syed's machine learning, full-stack work, or certifications.",
        timestamp: new Date()
      }
    ]);
    setError(null);
  };

  return (
    <div id="ai-assistant-widget" className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {/* Floating Tooltip Callout */}
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            onClick={() => {
              setIsOpen(true);
              setShowTooltip(false);
            }}
            className="absolute bottom-16 right-2 w-48 sm:w-56 bg-slate-900 text-white text-xs py-2.5 px-3 rounded-2xl shadow-xl border border-slate-800/80 cursor-pointer flex items-center gap-2 select-none"
          >
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <p className="flex-1 text-[11px] font-normal leading-normal">
              Ask Syed's AI assistant about his skills & projects!
            </p>
            <ArrowRight className="w-3 h-3 text-primary-hover shrink-0" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {/* Expanded Chat Dialog */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.93 }}
            transition={{ type: "spring", damping: 25, stiffness: 280 }}
            className="absolute bottom-16 right-0 w-[calc(100vw-2rem)] sm:w-[400px] h-[550px] max-h-[calc(100vh-8rem)] bg-white rounded-3xl shadow-2xl border border-gray-200/50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-950 p-4 flex items-center justify-between border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 border border-primary/20">
                  <Bot className="w-5 h-5 text-primary" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-950 rounded-full" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-display font-bold text-white leading-none flex items-center gap-1.5">
                    Syed's AI Partner <Sparkles className="w-3 h-3 text-primary-hover" />
                  </h4>
                  <span className="text-[10px] text-emerald-400/90 font-mono font-medium">Assistant Live</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={clearChat}
                  title="Restart Chat"
                  className="flex items-center justify-center w-7 h-7 rounded-lg hover:bg-slate-800 text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-7 h-7 rounded-lg hover:bg-slate-800 text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Messages Panel */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 scrollbar-thin scrollbar-thumb-gray-200">
              {messages.map((message) => {
                const isAI = message.role === 'assistant';
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex gap-3 max-w-[85%] ${isAI ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
                  >
                    <div className={`flex items-center justify-center w-7 h-7 rounded-full shrink-0 border mt-1 ${
                      isAI 
                        ? 'bg-white text-primary border-gray-100 shadow-sm' 
                        : 'bg-[#1B4FFF] text-white border-primary/30 shadow-md'
                    }`}>
                      {isAI ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>

                    <div className={`p-3.5 rounded-2xl text-xs sm:text-sm ${
                      isAI 
                        ? 'bg-white text-gray-800 shadow-sm border border-gray-200/40 rounded-tl-sm' 
                        : 'bg-[#1B4FFF] text-white shadow-sm rounded-tr-sm'
                    }`}>
                      {isAI ? (
                        <FormattedText text={message.content} />
                      ) : (
                        <p className="font-sans leading-relaxed">{message.content}</p>
                      )}
                      
                      <span className={`block text-[8px] font-mono mt-1.5 text-right ${isAI ? 'text-gray-400' : 'text-blue-100/70'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </motion.div>
                );
              })}

              {/* Loader Animating Bubble */}
              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3 max-w-[80%] mr-auto"
                >
                  <div className="flex items-center justify-center w-7 h-7 rounded-full bg-white text-primary border border-gray-100 shadow-sm mt-1">
                    <Bot className="w-4 h-4 animate-bounce" />
                  </div>
                  <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm border border-gray-200/40 shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#1B4FFF] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-[#1B4FFF] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-[#1B4FFF] rounded-full animate-bounce"></span>
                  </div>
                </motion.div>
              )}

              {/* Error State Banner */}
              {error && (
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold">Backend Connection Issue</p>
                    <p className="text-rose-600 mt-0.5">{error}</p>
                    <button 
                      onClick={() => handleSendMessage(messages[messages.length - 1].content)}
                      className="mt-2 text-[10px] font-bold text-rose-700 hover:text-rose-900 underline flex items-center gap-1 cursor-pointer"
                    >
                      Retry Sending
                    </button>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions Shelf */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-slate-50 border-t border-gray-100 shrink-0">
                <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block mb-1.5">Suggested Questions</span>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleSendMessage(prompt)}
                      className="text-[10px] sm:text-xs text-slate-700 hover:text-primary bg-white hover:bg-slate-100 border border-slate-200/60 rounded-xl px-2.5 py-1.5 font-normal transition-all text-left shadow-sm cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message Input Panel */}
            <div className="p-3 bg-white border-t border-gray-100 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="flex items-center gap-2 bg-[#FAFAF8] border border-gray-200/80 rounded-2xl p-1.5 transition-all focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/10"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                  placeholder="Ask me about Syed Shahnawaz..."
                  className="flex-1 bg-transparent px-2.5 py-1 text-xs sm:text-sm text-gray-800 outline-none placeholder-gray-400 disabled:opacity-50"
                />
                
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="flex items-center justify-center w-8 h-8 rounded-xl bg-[#1B4FFF] hover:bg-[#1B4FFF]/90 text-white shadow-md disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none transition-all cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              <div className="flex items-center justify-between text-[9px] font-mono text-gray-400 mt-1.5 px-1 select-none">
                <span>Powered by Gemini 3.5 Flash</span>
                <span className="flex items-center gap-1">Press <kbd className="bg-gray-100 border px-1 rounded text-[8px] font-bold">Enter</kbd> to Send</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Action Trigger Button with ambient ring animations */}
      <motion.button
        onClick={() => {
          setIsOpen(!isOpen);
          setShowTooltip(false);
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`relative flex items-center justify-center w-12 h-12 rounded-full cursor-pointer shadow-xl transition-all duration-300 outline-none group z-50 ${
          isOpen 
            ? 'bg-slate-900 text-white hover:bg-black shadow-slate-900/10' 
            : 'bg-[#1B4FFF] text-white hover:bg-[#1B4FFF]/90 hover:shadow-primary/25 shadow-primary/15'
        }`}
      >
        {/* Animated breathing glow surrounding the button */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-[#1B4FFF]/25 animate-ping opacity-60 pointer-events-none group-hover:scale-125 transition-transform" />
        )}

        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-5 h-5" />
            </motion.div>
          ) : (
            <motion.div
              key="chat-icon"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-center justify-center"
            >
              <MessageSquare className="w-5.5 h-5.5" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
