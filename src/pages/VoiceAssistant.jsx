import React, { useState, useEffect, useRef } from 'react';
import { useHealth } from '../context/HealthContext';
import { CHAT_RESPONSES, DEFAULT_BOT_REPLY } from '../data/chatResponses';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Globe, 
  RotateCcw, 
  Sparkles, 
  Activity, 
  Send,
  AlertCircle,
  ShieldCheck,
  Check
} from 'lucide-react';

export default function VoiceAssistant() {
  const { language, setLanguage } = useHealth();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [webSpeechSupported, setWebSpeechSupported] = useState(true);
  const [ttsSupported, setTtsSupported] = useState(true);
  const [manualInput, setManualInput] = useState('');

  const [conversation, setConversation] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: language === 'hi' 
        ? 'नमस्ते! मैं आपका वॉइस हेल्थ असिस्टेंट हूँ। आप बोलकर या लिखकर अपने लक्षणों के बारे में पूछ सकते हैं।' 
        : 'Hello! I am your Multilingual Voice Health Assistant. Speak or type to discuss symptoms, preparation for appointments, or health terminology.',
      time: 'Just now'
    }
  ]);

  const recognitionRef = useRef(null);
  const chatBottomRef = useRef(null);

  // Initialize Web Speech API
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setWebSpeechSupported(false);
    } else {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }

    if (!('speechSynthesis' in window)) {
      setTtsSupported(false);
    }
  }, [language]);

  // Scroll chat down
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation]);

  const toggleListen = () => {
    if (!webSpeechSupported || !recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      if (transcript.trim()) {
        handleUserSpoke(transcript.trim());
      }
    } else {
      setTranscript('');
      try {
        recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : 'en-US';
        recognitionRef.current.start();
      } catch (e) {
        console.warn('Recognition start error:', e);
      }
    }
  };

  const handleUserSpoke = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConversation(prev => [...prev, userMsg]);
    setTranscript('');
    setManualInput('');

    // Formulate response
    setTimeout(() => {
      const replyText = matchIntelligentResponse(text, language);
      const botMsg = {
        id: Date.now() + 1,
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setConversation(prev => [...prev, botMsg]);

      // Speak response aloud if TTS supported
      speakText(replyText, language);
    }, 700);
  };

  const matchIntelligentResponse = (query, lang) => {
    const list = CHAT_RESPONSES[lang] || CHAT_RESPONSES.en;
    const lower = query.toLowerCase();

    for (const item of list) {
      if (item.keywords.some(kw => lower.includes(kw.toLowerCase()))) {
        return item.reply;
      }
    }
    return DEFAULT_BOT_REPLY[lang] || DEFAULT_BOT_REPLY.en;
  };

  const speakText = (text, lang) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    // Clean plain text for speech
    const clean = text.replace(/[*#•⚠️]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
    utterance.rate = 0.95;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    handleUserSpoke(manualInput);
  };

  const clearChat = () => {
    stopSpeaking();
    setConversation([
      {
        id: Date.now(),
        sender: 'assistant',
        text: language === 'hi' ? 'बातचीत रीसेट हो गई है। आप पुनः पूछ सकते हैं।' : 'Conversation reset. How may I assist you now?',
        time: 'Just now'
      }
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal block">
              Web Speech API Voice Portal
            </span>
            <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1">
            Multilingual Voice Health Assistant
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-xl leading-relaxed">
            Hands-free spoken health consultation with Speech-to-Text and Text-to-Speech synthesis in English and Hindi.
          </p>
        </div>

        {/* Controls: Language & Reset */}
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                language === 'en' ? 'bg-white text-navy shadow-sm' : 'text-slate-500'
              }`}
            >
              English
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
            onClick={clearChat}
            className="p-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-navy border border-slate-200 transition-all"
            title="Reset Conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Voice Visualizer / Microphone Centerpiece */}
      <div className="bg-gradient-to-b from-[#153B72] to-[#0A1B36] rounded-3xl p-8 text-white shadow-2xl border border-blue-900/40 text-center relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(#159C9A_1px,transparent_1px)] [background-size:20px_20px] opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-md mx-auto space-y-4">
          <span className="text-[11px] uppercase tracking-wider font-bold text-teal-light">
            {isListening ? 'Listening to speech...' : isSpeaking ? 'Speaking Response...' : 'Tap to start voice recognition'}
          </span>

          {/* Central Animated Mic Orb */}
          <div className="flex justify-center my-6">
            <button
              onClick={toggleListen}
              disabled={!webSpeechSupported}
              className={`w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 relative ${
                isListening
                  ? 'bg-rose-500 text-white shadow-2xl scale-110 pulse-animation ring-8 ring-rose-400/30'
                  : 'bg-teal hover:bg-teal-hover text-white shadow-xl hover:scale-105 ring-8 ring-teal/20'
              } ${!webSpeechSupported ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isListening ? (
                <MicOff className="w-10 h-10 animate-bounce" />
              ) : (
                <Mic className="w-10 h-10" />
              )}
            </button>
          </div>

          {/* Transcript live preview */}
          {isListening && (
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs text-slate-200 min-h-[44px] flex items-center justify-center">
              <span>{transcript || 'Listening for speech input...'}</span>
            </div>
          )}

          {isSpeaking && (
            <div className="flex items-center justify-center gap-2 text-xs text-teal-light">
              <Volume2 className="w-4 h-4 animate-pulse" />
              <span>Voice response playing aloud...</span>
              <button
                onClick={stopSpeaking}
                className="ml-2 text-rose-400 hover:text-rose-300 underline font-semibold"
              >
                Mute
              </button>
            </div>
          )}

          {!webSpeechSupported && (
            <div className="p-3 bg-amber-500/20 border border-amber-400/40 rounded-xl text-xs text-amber-200">
              Web Speech recognition is not available in this browser environment. You can use the text field below to interact seamlessly.
            </div>
          )}
        </div>
      </div>

      {/* Voice Interaction History */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-4">
        <h3 className="text-xs font-bold text-navy uppercase tracking-wider flex items-center gap-2">
          <Activity className="w-4 h-4 text-medical" />
          Voice Session Transcripts
        </h3>

        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
          {conversation.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-teal text-white flex items-center justify-center text-xs font-bold shrink-0">
                  AI
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-navy text-white rounded-br-none shadow-sm'
                    : 'bg-slate-50 border border-slate-200/80 text-slate-700 rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>
                <span className="text-[10px] opacity-60 block mt-1.5 text-right">{msg.time}</span>
              </div>
            </div>
          ))}
          <div ref={chatBottomRef} />
        </div>

        {/* Fallback Text Input */}
        <form onSubmit={handleManualSubmit} className="pt-3 border-t border-slate-100 flex gap-2">
          <input
            type="text"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            placeholder={language === 'hi' ? 'यहाँ टाइप करें या ऊपर माइक दबाएं...' : 'Type health query or tap microphone above...'}
            className="flex-1 text-xs px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-teal hover:bg-teal-hover text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Ask</span>
          </button>
        </form>
      </div>
    </div>
  );
}
