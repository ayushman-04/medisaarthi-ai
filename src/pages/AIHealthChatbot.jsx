import React, { useState, useRef, useEffect } from 'react';
import { useHealth } from '../context/HealthContext';
import { CHAT_RESPONSES, DEFAULT_BOT_REPLY } from '../data/chatResponses';
import { sendChatMessage } from '../services/api';
import { 
  MessageSquareText, 
  Send, 
  Sparkles, 
  RotateCcw, 
  Bot, 
  User, 
  ShieldCheck, 
  HelpCircle,
  PhoneCall,
  Globe,
  ExternalLink,
  BookOpen
} from 'lucide-react';

const SUGGESTED_PROMPTS_EN = [
  'What can cause a headache?',
  'What information should I record about my symptoms?',
  'How can I prepare for a doctor visit?',
  'What warning signs should I be aware of?',
  'What is Explainable AI and SHAP in health?'
];

const SUGGESTED_PROMPTS_HI = [
  'सिरदर्द के क्या कारण हो सकते हैं?',
  'डॉक्टर के पास जाने से पहले क्या तैयारी करें?',
  'कौन से आपातकालीन लक्षण खतरनाक होते हैं?',
  'खांसी और जुकाम में क्या सावधानियां बरतें?'
];

export default function AIHealthChatbot() {
  const { language, setLanguage, currentAssessment } = useHealth();
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: language === 'hi'
        ? 'नमस्ते! मैं आपका एआई हेल्थ असिस्टेंट हूँ। मैं सामान्य स्वास्थ्य जानकारी और आपके लक्षणों से जुड़े सवालों में मार्गदर्शन कर सकता हूँ। ध्यान दें: यह डॉक्टर के वास्तविक परामर्श का विकल्प नहीं है।'
        : 'Hello! I am your AI Health Assistant. I can help explain symptom patterns, guide you through our 3D anatomical checker, and help you prepare for a medical visit. How can I assist you today?',
      time: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (textToSend) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const apiRes = await sendChatMessage(
        query,
        messages.slice(-6).map(m => ({ sender: m.sender, text: m.text })),
        currentAssessment.selectedSymptoms,
        language
      );

      if (apiRes && apiRes.reply) {
        const botMessage = {
          id: Date.now() + 1,
          sender: 'bot',
          text: apiRes.reply,
          citations: apiRes.citations || [],
          warningFlag: apiRes.warning_flag,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
        return;
      }
    } catch (err) {
      console.warn('Backend chat error, using local fallback:', err);
    }

    // Fallback if backend offline
    setTimeout(() => {
      const list = CHAT_RESPONSES[language] || CHAT_RESPONSES.en;
      const lower = query.toLowerCase();

      let reply = DEFAULT_BOT_REPLY[language] || DEFAULT_BOT_REPLY.en;
      for (const item of list) {
        if (item.keywords.some(kw => lower.includes(kw.toLowerCase()))) {
          reply = item.reply;
          break;
        }
      }

      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 400);
  };

  const handleClear = () => {
    setMessages([
      {
        id: Date.now(),
        sender: 'bot',
        text: language === 'hi'
          ? 'चैट साफ़ कर दी गई है। आप नया प्रश्न पूछ सकते हैं।'
          : 'Chat history cleared. Feel free to ask a new question.',
        time: 'Just now'
      }
    ]);
  };

  const currentPrompts = language === 'hi' ? SUGGESTED_PROMPTS_HI : SUGGESTED_PROMPTS_EN;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              24/7 Intelligent Virtual Assistant
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            AI Health Assistant
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-xl leading-relaxed">
            Interactive health dialogue trained on clinical triage guidelines and patient symptom education.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                language === 'en' ? 'bg-white text-navy shadow-sm' : 'text-slate-500'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('hi')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                language === 'hi' ? 'bg-white text-navy shadow-sm' : 'text-slate-500'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            onClick={handleClear}
            className="p-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-navy border border-slate-200 transition-all"
            title="Clear Chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden flex flex-col h-[580px]">
        {/* Messages Stream */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'bot' && (
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-navy to-teal text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-navy text-white rounded-br-none shadow-md shadow-navy/10'
                    : 'bg-slate-50 border border-slate-200/80 text-slate-700 rounded-bl-none shadow-xs'
                }`}
              >
                <div className="whitespace-pre-line">{m.text}</div>
                {m.citations && m.citations.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-200/80 space-y-1.5">
                    <span className="text-[10px] font-bold text-teal flex items-center gap-1">
                      <BookOpen className="w-3 h-3" /> Grounded Evidence Sources:
                    </span>
                    {m.citations.map((c, i) => (
                      <div key={i} className="text-[10px] bg-white p-2 rounded-lg border border-slate-200 space-y-0.5">
                        <div className="font-bold text-navy flex items-center justify-between">
                          <span>{c.source_org}</span>
                          <a href={c.source_url} target="_blank" rel="noreferrer" className="text-teal hover:underline flex items-center gap-0.5">
                            Source <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </div>
                        <p className="text-slate-500 italic">{c.summary}</p>
                      </div>
                    ))}
                  </div>
                )}
                <span className="text-[10px] opacity-60 block mt-2 text-right">{m.time}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 justify-start items-center">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-navy to-teal text-white flex items-center justify-center font-bold text-xs shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-teal animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-teal animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompt Chips */}
        <div className="px-6 py-2 bg-slate-50/70 border-t border-slate-100 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold uppercase text-slate-400 shrink-0">Suggestions:</span>
          {currentPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSend(prompt)}
              className="text-xs px-3 py-1 rounded-full bg-white hover:bg-teal hover:text-white text-slate-600 border border-slate-200 shrink-0 transition-all shadow-xs"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 bg-white border-t border-slate-100 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={language === 'hi' ? 'अपना स्वास्थ्य प्रश्न यहाँ लिखें (Enter दबाएं)...' : 'Type your healthcare query (Press Enter to send)...'}
            className="flex-1 text-xs px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-3 rounded-2xl bg-teal hover:bg-teal-hover disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-md shadow-teal/20 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
