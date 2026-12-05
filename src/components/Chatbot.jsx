import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, Send, X, Sparkles, ArrowUpRight, Bot } from 'lucide-react';
import { getChatbotReply, QUICK_PROMPTS } from '../data/acmKnowledge';

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    sender: 'bot',
    text:
      'Hi! I’m the ACM RSCOE Assistant 🤖\nAsk me anything about JSPM RSCOE ACM — upcoming 2026–2027 events, hackathon travels, Winter/Summer School selections, team members, blogs, or campus directions.',
    links: [
      { label: 'Event Calendar', to: '/calendar' },
      { label: 'Schools & Alumni', to: '/schools' },
    ],
  },
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendMessage = (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
    };

    const botResult = getChatbotReply(query);
    const botMsg = {
      id: `bot-${Date.now() + 1}`,
      sender: 'bot',
      text: botResult.text,
      links: botResult.links || [],
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (textToSend === undefined) setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="acm-chatbot-dock" style={{ position: 'fixed', right: '20px', bottom: '20px', zIndex: 1150 }}>
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            aria-label="ACM RSCOE Chatbot"
            className="acm-chatbot-drawer"
            style={{
              width: 'min(385px, calc(100vw - 24px))',
              height: 'min(560px, calc(100dvh - 96px))',
              marginBottom: '12px',
              borderRadius: '20px',
              overflow: 'hidden',
              background: 'rgba(6, 12, 26, 0.96)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(56, 189, 248, 0.36)',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.75), 0 0 32px rgba(56, 189, 248, 0.22)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '14px 16px',
                borderBottom: '1px solid rgba(56,189,248,0.2)',
                background: 'linear-gradient(135deg, rgba(56,189,248,0.16), rgba(14,165,233,0.04))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: 'rgba(56,189,248,0.2)',
                    border: '1px solid rgba(56,189,248,0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Bot size={18} color="#38bdf8" />
                </div>
                <div>
                  <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.82rem', fontWeight: 800, color: '#fff', letterSpacing: '0.06em' }}>
                    ACM RSCOE AI
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.66rem', color: '#7dd3fc' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }} />
                    <span>Ask about events, travel &amp; JSPM RSCOE</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chatbot"
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: isUser ? 'flex-end' : 'flex-start',
                      gap: '6px',
                    }}
                  >
                    <div
                      style={{
                        maxWidth: '88%',
                        padding: '10px 13px',
                        borderRadius: isUser ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                        background: isUser
                          ? 'linear-gradient(135deg, #38bdf8, #0284c7)'
                          : 'rgba(255, 255, 255, 0.05)',
                        border: isUser ? 'none' : '1px solid rgba(56,189,248,0.2)',
                        color: isUser ? '#030712' : 'rgba(255,255,255,0.9)',
                        fontSize: '0.8rem',
                        lineHeight: 1.55,
                        fontWeight: isUser ? 600 : 400,
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {msg.text}
                    </div>

                    {!isUser && msg.links && msg.links.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', maxWidth: '88%' }}>
                        {msg.links.map((lnk) => (
                          <Link
                            key={lnk.to + lnk.label}
                            to={lnk.to}
                            onClick={() => setOpen(false)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '4px 10px',
                              borderRadius: '999px',
                              background: 'rgba(56,189,248,0.12)',
                              border: '1px solid rgba(56,189,248,0.35)',
                              color: '#7dd3fc',
                              fontSize: '0.68rem',
                              fontWeight: 600,
                              textDecoration: 'none',
                            }}
                          >
                            <span>{lnk.label}</span>
                            <ArrowUpRight size={11} />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Quick prompts */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '4px' }}>
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '999px',
                      background: 'rgba(56,189,248,0.08)',
                      border: '1px solid rgba(56,189,248,0.24)',
                      color: '#bae6fd',
                      fontSize: '0.68rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <div ref={endRef} />
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleSubmit}
              style={{
                padding: '10px 12px',
                borderTop: '1px solid rgba(56,189,248,0.18)',
                background: 'rgba(3,7,18,0.8)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about events, travel, team, JSPM..."
                aria-label="Ask ACM RSCOE chatbot"
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(56,189,248,0.28)',
                  background: 'rgba(255,255,255,0.04)',
                  color: '#fff',
                  fontSize: '16px',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                aria-label="Send message"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
                  border: 'none',
                  color: '#030712',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close ACM RSCOE Assistant' : 'Open ACM RSCOE Assistant'}
        style={{
          marginLeft: 'auto',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '9px',
          padding: open ? '12px' : '12px 18px',
          borderRadius: '999px',
          background: 'linear-gradient(135deg, #38bdf8, #0284c7)',
          color: '#030712',
          border: '1px solid rgba(186, 230, 253, 0.7)',
          boxShadow: '0 10px 30px rgba(56, 189, 248, 0.45)',
          cursor: 'pointer',
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '0.7rem',
          fontWeight: 800,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        {open ? <X size={18} /> : <MessageSquare size={18} />}
        {!open && (
          <>
            <span>Ask ACM</span>
            <Sparkles size={14} />
          </>
        )}
      </button>
      <style>{`
        @media (max-width: 640px) {
          .acm-chatbot-dock {
            right: 12px !important;
            bottom: 12px !important;
          }
          .acm-chatbot-drawer {
            height: min(500px, calc(100dvh - 84px)) !important;
          }
        }
      `}</style>
    </div>
  );
}
