import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Send, Sparkles, ArrowUpRight, Trash2 } from 'lucide-react';
import { getChatbotReply, QUICK_PROMPTS } from '../data/acmKnowledge';

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    sender: 'bot',
    text:
      'Welcome to the ACM RSCOE Assistant! Ask me anything about JSPM RSCOE ACM — upcoming 2026–2027 academic calendar events, where ACM traveled for hackathons, past campus events, Winter & Summer School scholars, team leadership, blogs, or our Tathawade campus.',
    links: [
      { label: 'Event Calendar', to: '/calendar' },
      { label: 'Winter & Summer Schools', to: '/schools' },
      { label: 'Alumni Network', to: '/alumni' },
    ],
  },
];

export default function ChatbotPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;

    const userMsg = { id: `user-${Date.now()}`, sender: 'user', text: query };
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

  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: '88px',
        background: 'linear-gradient(180deg, #030712 0%, #071226 55%, #030712 100%)',
        position: 'relative',
        overflowX: 'hidden',
      }}
      aria-label="ACM RSCOE Assistant Page"
    >
      <div className="chatbot-page-wrap" style={{ maxWidth: '980px', margin: '0 auto', padding: '36px 24px 80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '999px',
              background: '#ffffff',
              color: '#030712',
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            <Bot size={14} color="#0284c7" />
            <span>Interactive Chapter Assistant</span>
          </span>

          <h1
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 'clamp(1.85rem, 4vw, 3rem)',
              fontWeight: 900,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#fff',
              margin: '0 0 10px',
            }}
          >
            ACM RSCOE <span style={{ color: '#38bdf8' }}>CHATBOT</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.9rem', maxWidth: '580px', margin: '0 auto' }}>
            Ask about upcoming events, hackathon travel history, Winter &amp; Summer School scholars, team leadership, or JSPM RSCOE Tathawade.
          </p>
        </div>

        {/* White + Navy High-Contrast Chat Container */}
        <div
          style={{
            borderRadius: '22px',
            overflow: 'hidden',
            background: 'rgba(255, 255, 255, 0.97)',
            border: '1px solid rgba(56, 189, 248, 0.45)',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.55)',
            display: 'flex',
            flexDirection: 'column',
            minHeight: '520px',
          }}
        >
          {/* Top Bar */}
          <div
            style={{
              padding: '14px 20px',
              background: '#0f172a',
              borderBottom: '1px solid rgba(56,189,248,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(56,189,248,0.2)',
                  border: '1px solid rgba(56,189,248,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bot size={18} color="#38bdf8" />
              </div>
              <div>
                <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.85rem', fontWeight: 800, color: '#fff' }}>
                  ACM RSCOE Assistant
                </div>
                <div style={{ fontSize: '0.68rem', color: '#7dd3fc' }}>
                  Instant Q&amp;A • Events, Travel, Team &amp; Campus
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMessages(INITIAL_MESSAGES)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.16)',
                color: '#e2e8f0',
                fontSize: '0.72rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Trash2 size={13} />
              <span>Reset Chat</span>
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: '22px',
              overflowY: 'auto',
              maxHeight: '420px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              background: '#f8fafc',
            }}
            className="chatbot-page-msgs"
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
                      maxWidth: '82%',
                      padding: '12px 16px',
                      borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      background: isUser ? 'linear-gradient(135deg, #0284c7, #0ea5e9)' : '#ffffff',
                      border: isUser ? 'none' : '1px solid #cbd5e1',
                      color: isUser ? '#ffffff' : '#0f172a',
                      fontSize: '0.88rem',
                      lineHeight: 1.6,
                      fontWeight: isUser ? 600 : 500,
                      whiteSpace: 'pre-line',
                      boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
                    }}
                  >
                    {msg.text}
                  </div>

                  {!isUser && msg.links && msg.links.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {msg.links.map((lnk) => (
                        <Link
                          key={lnk.to + lnk.label}
                          to={lnk.to}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '5px 12px',
                            borderRadius: '999px',
                            background: '#e0f2fe',
                            border: '1px solid #7dd3fc',
                            color: '#0369a1',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            textDecoration: 'none',
                          }}
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight size={12} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          {/* Suggested Prompts */}
          <div
            style={{
              padding: '10px 18px',
              background: '#ffffff',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              alignItems: 'center',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase' }}>
              <Sparkles size={12} />
              Try asking:
            </span>
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                style={{
                  padding: '5px 11px',
                  borderRadius: '999px',
                  background: '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: '#0f172a',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            style={{
              padding: '14px 18px',
              background: '#ffffff',
              borderTop: '1px solid #e2e8f0',
              display: 'flex',
              gap: '10px',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about ACM RSCOE, upcoming events, travel, schools, or JSPM..."
              aria-label="Ask ACM RSCOE chatbot"
              style={{
                flex: 1,
                minWidth: 0,
                padding: '11px 14px',
                borderRadius: '12px',
                border: '1.5px solid #cbd5e1',
                background: '#f8fafc',
                color: '#0f172a',
                fontSize: '16px',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              className="membership-btn-premium"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '11px 20px', fontSize: '0.72rem' }}
            >
              <span>Send</span>
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .chatbot-page-wrap {
            padding: 20px 12px 56px !important;
          }
          .chatbot-page-msgs {
            padding: 14px !important;
            max-height: 55dvh !important;
          }
        }
      `}</style>
    </main>
  );
}
