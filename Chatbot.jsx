import React, { useState, useRef, useEffect } from 'react';
import { productDatabase } from './data';

const STEPS = { GREETING: 'greeting', CATEGORY: 'category', BUDGET: 'budget', PREFERENCE: 'preference', RESULTS: 'results', FREE: 'free' };

const budgetRanges = [
  { label: 'Under ₹20,000', max: 20000 },
  { label: '₹20,000 – ₹50,000', min: 20000, max: 50000 },
  { label: '₹50,000 – ₹1,00,000', min: 50000, max: 100000 },
  { label: 'Above ₹1,00,000', min: 100000 },
];

const allProducts = Object.values(productDatabase).flat();

function parsePrice(p) { return parseInt(p.replace(/[₹,A-Za-z]/g, '')) || 0; }

function searchProducts(query) {
  const q = query.toLowerCase();
  return allProducts.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    Object.keys(productDatabase).some(cat =>
      cat.toLowerCase().includes(q) && productDatabase[cat].includes(p)
    )
  ).slice(0, 4);
}

// ── Robot SVG Logo ──
function RobotLogo({ size = 44, animate = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"
      className={animate ? 'robot-wave' : ''}>
      {/* Antenna */}
      <line x1="40" y1="8" x2="40" y2="18" stroke="#C9A84C" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="40" cy="6" r="4" fill="#C9A84C"/>
      {/* Head */}
      <rect x="14" y="18" width="52" height="40" rx="12" fill="#1A2340"/>
      <rect x="14" y="18" width="52" height="40" rx="12" stroke="#C9A84C" strokeWidth="2.5"/>
      {/* Ears */}
      <rect x="8" y="28" width="8" height="14" rx="4" fill="#1A2340" stroke="#C9A84C" strokeWidth="2"/>
      <rect x="64" y="28" width="8" height="14" rx="4" fill="#1A2340" stroke="#C9A84C" strokeWidth="2"/>
      {/* Eyes */}
      <circle cx="30" cy="32" r="5" fill="#C9A84C"/>
      <circle cx="50" cy="32" r="5" fill="#C9A84C"/>
      <circle cx="30" cy="32" r="2.5" fill="#1A2340"/>
      <circle cx="50" cy="32" r="2.5" fill="#1A2340"/>
      {/* D arrow mouth */}
      <rect x="22" y="42" width="36" height="10" rx="5" fill="#F5C518"/>
      <polygon points="36,44 36,50 44,47" fill="#1A2340"/>
      <line x1="44" y1="47" x2="38" y2="47" stroke="#1A2340" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

<<<<<<< HEAD
export default function Chatbot({ addToCart, openProduct, inline = false }) {
=======
export default function Chatbot({ addToCart, openProduct }) {
>>>>>>> 0fe78f97be45d48e24b354d1a6aa7f310da3191b
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [step, setStep] = useState(STEPS.GREETING);
  const [data, setData] = useState({ category: '', budget: null });
  const [input, setInput] = useState('');
  const [fabHi, setFabHi] = useState(true);
  const bottomRef = useRef(null);

  // Show "Hi!" bubble on FAB after 2s
  useEffect(() => {
    const t = setTimeout(() => setFabHi(false), 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (open && messages.length === 0) {
      setTimeout(() => addMsg('bot', "Hi there! 👋 I'm your Darling shopping assistant.", null, null, true), 200);
      setTimeout(() => addMsg('bot', "How can I help you today?", [
        { value: 'guided', label: '🎯 Help me find a product' },
        { value: 'chat', label: '💬 I want to search / chat' },
      ]), 900);
      setStep(STEPS.GREETING);
    }
  }, [open]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  function addMsg(from, text, options = null, products = null, typing = false) {
    setMessages(prev => [...prev, { from, text, options, products, typing }]);
  }

  function handleGreetingChoice(val) {
    addMsg('user', val === 'guided' ? '🎯 Help me find a product' : '💬 Search / Chat');
    if (val === 'guided') {
      setTimeout(() => {
        addMsg('bot', "Great! What category are you looking for?",
          Object.keys(productDatabase).map(c => ({ value: c, label: c }))
        );
        setStep(STEPS.CATEGORY);
      }, 400);
    } else {
      setTimeout(() => {
        addMsg('bot', "Sure! Type a product name, brand, or category and I'll find the best matches for you. 🔍");
        setStep(STEPS.FREE);
      }, 400);
    }
  }

  function handleOptionClick(value, label) {
    addMsg('user', label);
    if (step === STEPS.CATEGORY) {
      const nd = { ...data, category: value };
      setData(nd);
      setTimeout(() => {
        addMsg('bot', `What's your budget for ${value}?`, budgetRanges.map(b => ({ value: b, label: b.label })));
        setStep(STEPS.BUDGET);
      }, 400);
    } else if (step === STEPS.BUDGET) {
      const nd = { ...data, budget: value };
      setData(nd);
      const brands = [...new Set(productDatabase[nd.category].map(p => p.brand))];
      setTimeout(() => {
        addMsg('bot', "Any preferred brand?", [
          { value: 'any', label: 'Any Brand ✨' },
          ...brands.map(b => ({ value: b, label: b }))
        ]);
        setStep(STEPS.PREFERENCE);
      }, 400);
    } else if (step === STEPS.PREFERENCE) {
      handlePreference(value, label);
    } else if (step === STEPS.GREETING) {
      handleGreetingChoice(value);
    }
  }

  function handlePreference(pref, label) {
    addMsg('user', label || (pref === 'any' ? 'Any Brand ✨' : pref));
    let results = productDatabase[data.category].filter(p => {
      const price = parsePrice(p.price);
      const { min = 0, max = Infinity } = data.budget;
      return price >= min && price <= max;
    });
    if (pref !== 'any') results = results.filter(p => p.brand === pref);
    results = results.slice(0, 4);
    setTimeout(() => {
      if (results.length > 0) {
        addMsg('bot', `Here are the best picks for you! 🎉`, null, results);
      } else {
        addMsg('bot', "Sorry, no products match. Try a different budget or category!");
      }
      setTimeout(() => addMsg('bot', "Want to explore more?", [
        { value: 'restart_guided', label: '🎯 Find another product' },
        { value: 'restart_chat', label: '💬 Search by name' },
      ]), 700);
      setStep(STEPS.RESULTS);
    }, 400);
  }

  function handleFreeChat(query) {
    addMsg('user', query);
    const results = searchProducts(query);
    setTimeout(() => {
      if (results.length > 0) {
        addMsg('bot', `Found ${results.length} result(s) for "${query}" 🔍`, null, results);
      } else {
        addMsg('bot', `No results for "${query}". Try another keyword!`);
      }
    }, 400);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const val = input.trim();
    setInput('');
    if (step === STEPS.FREE || step === STEPS.RESULTS) {
      handleFreeChat(val);
    } else if (step === STEPS.PREFERENCE) {
      handlePreference(val, val);
    }
  }

  function handleOptionClickWrapper(value, label) {
    if (value === 'restart_guided') {
      addMsg('user', '🎯 Find another product');
      setTimeout(() => {
        setData({ category: '', budget: null });
        addMsg('bot', "What category are you looking for?",
          Object.keys(productDatabase).map(c => ({ value: c, label: c }))
        );
        setStep(STEPS.CATEGORY);
      }, 300);
    } else if (value === 'restart_chat') {
      addMsg('user', '💬 Search by name');
      setTimeout(() => {
        addMsg('bot', "Type a product name or brand to search! 🔍");
        setStep(STEPS.FREE);
      }, 300);
    } else {
      handleOptionClick(value, label);
    }
  }

  function restart() {
    setMessages([]);
    setStep(STEPS.GREETING);
    setData({ category: '', budget: null });
    setInput('');
    setTimeout(() => {
      addMsg('bot', "Hi again! 👋 How can I help you?", [
        { value: 'guided', label: '🎯 Help me find a product' },
        { value: 'chat', label: '💬 I want to search / chat' },
      ]);
      setStep(STEPS.GREETING);
    }, 200);
  }

  const showInput = [STEPS.FREE, STEPS.PREFERENCE, STEPS.RESULTS].includes(step);

<<<<<<< HEAD
  if (inline) {
    return (
      <div className="navbar-chatbot">
        <button 
          className="navbar-chat-btn"
          onClick={() => setOpen(o => !o)}
          title="Chat with AI Assistant"
        >
          <RobotLogo size={24} />
          <span>AI Assistant</span>
        </button>
        
        {open && (
          <div className="navbar-chat-dropdown">
            <div className="chat-header">
              <div className="chat-header-left">
                <RobotLogo size={24} />
                <div>
                  <div className="chat-header-title">Darling Assistant</div>
                  <div className="chat-header-status"><span className="chat-online-dot" />Online</div>
                </div>
              </div>
              <button onClick={restart} className="chat-restart" title="Restart">🔄</button>
            </div>

            <div className="chat-body">
              {messages.map((msg, i) => (
                <div key={i} className={`chat-msg ${msg.from}`}>
                  {msg.from === 'bot' && <div className="chat-avatar"><RobotLogo size={20} /></div>}
                  <div className="chat-msg-content">
                    {msg.text && <div className="chat-bubble">{msg.text}</div>}
                    {msg.options && (
                      <div className="chat-options">
                        {msg.options.map((opt, j) => (
                          <button key={j} className="chat-option-btn"
                            onClick={() => handleOptionClickWrapper(opt.value, opt.label)}>
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                    {msg.products?.length > 0 && (
                      <div className="chat-products">
                        {msg.products.map((p, j) => (
                          <div key={j} className="chat-product-card">
                            <img src={p.img} alt={p.name} />
                            <div className="chat-product-info">
                              <div className="chat-product-name">{p.name}</div>
                              <div className="chat-product-price">{p.price}</div>
                              <div className="chat-product-actions">
                                <button onClick={() => addToCart(p)}>🛒 Add</button>
                                <button onClick={() => { openProduct(p); setOpen(false); }}>👁 View</button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {showInput && (
              <form className="chat-input-row" onSubmit={handleSubmit}>
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder={step === STEPS.FREE ? "Search products, brands..." : "Type brand or 'any'..."}
                  autoFocus
                />
                <button type="submit">➤</button>
              </form>
            )}
          </div>
        )}
      </div>
    );
  }

=======
>>>>>>> 0fe78f97be45d48e24b354d1a6aa7f310da3191b
  return (
    <>
      {/* FAB */}
      <div className="chat-fab-wrap">
        {fabHi && !open && <div className="chat-hi-bubble">Hi! 👋 Need help?</div>}
        <button className="chat-fab" onClick={() => setOpen(o => !o)}>
          {open
            ? <span className="chat-fab-close">✕</span>
            : <RobotLogo size={40} animate />
          }
        </button>
        {!open && <span className="chat-fab-label">ChatBot</span>}
      </div>

      {/* Window */}
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-left">
              <RobotLogo size={34} />
              <div>
                <div className="chat-header-title">Darling Assistant</div>
                <div className="chat-header-status"><span className="chat-online-dot" />Online</div>
              </div>
            </div>
            <button onClick={restart} className="chat-restart" title="Restart">🔄</button>
          </div>

          <div className="chat-body">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.from}`}>
                {msg.from === 'bot' && <div className="chat-avatar"><RobotLogo size={26} /></div>}
                <div className="chat-msg-content">
                  {msg.text && <div className="chat-bubble">{msg.text}</div>}
                  {msg.options && (
                    <div className="chat-options">
                      {msg.options.map((opt, j) => (
                        <button key={j} className="chat-option-btn"
                          onClick={() => handleOptionClickWrapper(opt.value, opt.label)}>
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                  {msg.products?.length > 0 && (
                    <div className="chat-products">
                      {msg.products.map((p, j) => (
                        <div key={j} className="chat-product-card">
                          <img src={p.img} alt={p.name} />
                          <div className="chat-product-info">
                            <div className="chat-product-name">{p.name}</div>
                            <div className="chat-product-price">{p.price}</div>
                            <div className="chat-product-actions">
                              <button onClick={() => addToCart(p)}>🛒 Add</button>
                              <button onClick={() => { openProduct(p); setOpen(false); }}>👁 View</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {showInput && (
            <form className="chat-input-row" onSubmit={handleSubmit}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={step === STEPS.FREE ? "Search products, brands..." : "Type brand or 'any'..."}
                autoFocus
              />
              <button type="submit">➤</button>
            </form>
          )}
        </div>
      )}
    </>
  );
}
