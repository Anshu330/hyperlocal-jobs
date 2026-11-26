import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Mic,
  MicOff,
  Volume2,
  Send,
  Sparkles,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';

const SUGGESTED_PROMPTS = [
  'Find electrician jobs near me.',
  'Show jobs paying more than ₹700.',
  'Find construction work.',
  'Plumbing repair nearby.',
];

export default function VoiceAssistantModal() {
  const {
    voiceModalOpen,
    setVoiceModalOpen,
    language,
    setLanguage,
    t,
    jobs,
    setSelectedJob,
    setSearchQuery,
    setSelectedCategory,
  } = useApp();

  const [status, setStatus] = useState('idle'); // 'idle' | 'listening' | 'speaking'
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Namaste! I am RozgarNow Voice Helper. Tap the mic and tell me what work you are looking for — like "Electrician near me" or "Jobs paying more than ₹700".',
      matchedJobs: [],
    },
  ]);

  const recognitionRef = useRef(null);
  const chatEndRef = useRef(null);

  const SpeechRecognition =
    typeof window !== 'undefined' &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);
  const speechSupported = Boolean(SpeechRecognition);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!voiceModalOpen) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setStatus('idle');
    }
  }, [voiceModalOpen]);

  const speakResponse = (text) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : language === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.rate = 0.98;
    utterance.onstart = () => setStatus('speaking');
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('idle');
    window.speechSynthesis.speak(utterance);
  };

  const processUserQuery = (query) => {
    const clean = query.trim();
    if (!clean) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: clean };
    const lower = clean.toLowerCase();

    let matched = [];
    let replyText = '';

    // Parse intent from natural query
    const wageMatch = lower.match(/(\d{3,4})/);
    const minWage = wageMatch ? Number(wageMatch[1]) : null;

    if (lower.includes('electric') || lower.includes('wiring') || lower.includes('बिजली')) {
      matched = jobs.filter((j) => j.category === 'electrician');
      setSelectedCategory('electrician');
      replyText = `I found ${matched.length} electrician jobs near Hubballi. The closest pays ₹${matched[0]?.wage || 800} ${matched[0]?.wageType || 'per day'}.`;
    } else if (lower.includes('plumb') || lower.includes('tap') || lower.includes('pipe') || lower.includes('नल')) {
      matched = jobs.filter((j) => j.category === 'plumber');
      setSelectedCategory('plumber');
      replyText = `I found ${matched.length} plumbing job nearby, paying ₹${matched[0]?.wage || 500} ${matched[0]?.wageType || 'per job'}.`;
    } else if (
      lower.includes('construct') ||
      lower.includes('mason') ||
      lower.includes('helper') ||
      lower.includes('मिस्त्री')
    ) {
      matched = jobs.filter((j) => j.category === 'mason' || j.category === 'helper');
      setSelectedCategory('mason');
      replyText = `I found ${matched.length} construction and mason jobs nearby, paying up to ₹${Math.max(...matched.map((m) => m.wage), 900)} per day.`;
    } else if (lower.includes('paint')) {
      matched = jobs.filter((j) => j.category === 'painter');
      setSelectedCategory('painter');
      replyText = `I found ${matched.length} painting job near you.`;
    } else if (lower.includes('carpent') || lower.includes('furniture')) {
      matched = jobs.filter((j) => j.category === 'carpenter');
      setSelectedCategory('carpenter');
      replyText = `I found ${matched.length} carpentry job nearby.`;
    } else if (lower.includes('driv') || lower.includes('delivery')) {
      matched = jobs.filter((j) => j.category === 'driver');
      setSelectedCategory('driver');
      replyText = `I found ${matched.length} delivery driver job near you.`;
    } else if (lower.includes('clean') || lower.includes('housekeep')) {
      matched = jobs.filter((j) => j.category === 'housekeeping');
      setSelectedCategory('housekeeping');
      replyText = `I found ${matched.length} housekeeping job nearby.`;
    } else if (minWage) {
      matched = jobs.filter((j) => j.wage >= minWage).sort((a, b) => b.wage - a.wage);
      setSelectedCategory('all');
      setSearchQuery('');
      replyText = `Here are ${matched.length} nearby jobs paying ₹${minWage} or more.`;
    } else {
      matched = [...jobs].sort((a, b) => a.distanceKm - b.distanceKm).slice(0, 3);
      setSearchQuery(clean);
      replyText = `Showing the nearest jobs around you in Hubballi. The closest is ${matched[0]?.distanceKm} km away for ₹${matched[0]?.wage}.`;
    }

    const assistantMsg = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: replyText,
      matchedJobs: matched.slice(0, 3),
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    speakResponse(replyText);
  };

  const toggleListening = () => {
    if (!speechSupported) return;

    if (status === 'listening') {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setStatus('idle');
      return;
    }

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : language === 'kn' ? 'kn-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setStatus('listening');
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      setStatus('idle');
      if (transcript) {
        processUserQuery(transcript);
      }
    };
    recognition.onerror = () => {
      setStatus('idle');
    };
    recognition.onend = () => {
      setStatus((prev) => (prev === 'listening' ? 'idle' : prev));
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setStatus('idle');
    }
  };

  if (!voiceModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => setVoiceModalOpen(false)}
    >
      <div
        className="bg-[#FAF9F6] w-full sm:max-w-xl max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-3xl shadow-2xl border border-stone-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-green-900 text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold leading-tight">{t.voice.title}</h2>
              <p className="text-xs text-green-100">{t.voice.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language switcher inside voice modal */}
            <div className="flex bg-green-950/60 p-0.5 rounded-lg">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLanguage(l.code)}
                  className={`px-2 py-1 rounded-md text-xs font-bold cursor-pointer ${
                    language === l.code ? 'bg-white text-green-950' : 'text-green-100'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setVoiceModalOpen(false)}
              aria-label="Close voice assistant"
              className="w-9 h-9 rounded-full bg-green-800 hover:bg-green-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Animated Microphone Hero */}
        <div className="bg-white border-b border-stone-200 py-6 px-4 flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center">
            {status === 'listening' && (
              <>
                <span className="absolute w-24 h-24 rounded-full bg-orange-400/40 animate-mic-ripple" />
                <span className="absolute w-28 h-28 rounded-full bg-orange-300/30 animate-mic-ripple" />
              </>
            )}
            <button
              type="button"
              onClick={toggleListening}
              disabled={!speechSupported}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition-all cursor-pointer ${
                status === 'listening'
                  ? 'bg-red-600 scale-105'
                  : status === 'speaking'
                  ? 'bg-green-700'
                  : speechSupported
                  ? 'bg-orange-600 hover:bg-orange-700 animate-voice-pulse'
                  : 'bg-stone-400 cursor-not-allowed'
              }`}
              aria-label="Toggle microphone"
            >
              {status === 'speaking' ? (
                <Volume2 className="w-9 h-9 animate-pulse" />
              ) : speechSupported ? (
                <Mic className="w-9 h-9" />
              ) : (
                <MicOff className="w-9 h-9" />
              )}
            </button>
          </div>

          <p className="mt-3 text-sm font-bold text-stone-800 text-center">
            {!speechSupported
              ? t.voice.unsupported
              : status === 'listening'
              ? t.voice.listening
              : status === 'speaking'
              ? t.voice.speaking
              : t.voice.tapToSpeak}
          </p>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-green-900 text-white rounded-br-xs font-medium'
                    : 'bg-white text-stone-800 border border-stone-200 rounded-bl-xs'
                }`}
              >
                {msg.text}
              </div>

              {/* Matching Job Mini-Cards */}
              {msg.matchedJobs && msg.matchedJobs.length > 0 && (
                <div className="w-full mt-2.5 space-y-2">
                  {msg.matchedJobs.map((job) => (
                    <div
                      key={job.id}
                      onClick={() => {
                        setVoiceModalOpen(false);
                        setSelectedJob(job);
                      }}
                      className="bg-white border border-stone-200 hover:border-green-500 rounded-2xl p-3.5 flex items-center justify-between gap-3 cursor-pointer shadow-xs transition-all"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-stone-900 text-sm truncate">{job.title}</p>
                        <div className="flex items-center gap-2 text-xs text-stone-600 mt-1">
                          <span className="font-extrabold text-green-900 bg-green-50 px-2 py-0.5 rounded-md">
                            ₹{job.wage} {job.wageType}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-orange-600" />
                            {job.distanceKm} km
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 w-9 h-9 rounded-xl bg-green-900 text-white flex items-center justify-center">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 py-2.5 bg-white border-t border-stone-200">
          <p className="text-[11px] font-bold uppercase tracking-wide text-stone-500 mb-2">
            {t.voice.suggestionsTitle}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => processUserQuery(prompt)}
                className="px-3 py-1.5 rounded-full bg-orange-50 hover:bg-orange-100 text-orange-900 border border-orange-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                “{prompt}”
              </button>
            ))}
          </div>
        </div>

        {/* Text Input Fallback */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            processUserQuery(inputText);
            setInputText('');
          }}
          className="p-3 bg-white border-t border-stone-200 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t.voice.typePlaceholder}
            className="flex-1 px-4 py-3 rounded-xl bg-stone-100 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-700"
          />
          <button
            type="submit"
            className="px-4 py-3 rounded-xl bg-green-900 hover:bg-green-800 text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t.voice.send}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
