import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface AIChatProps {
  contextData?: any;
  rawData?: any[] | null;
  onDiscoveryGenerated?: (insights: string[]) => void;
  onLoadingChange?: (loading: boolean) => void;
}

const AIChat: React.FC<AIChatProps> = ({ contextData, rawData, onDiscoveryGenerated, onLoadingChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am your AutoInsight assistant. I can analyze your JSON analytics and raw CSV data. How can I help you today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasGeneratedInitial, setHasGeneratedInitial] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (rawData && !hasGeneratedInitial && isOpen) {
      generateInitialInsights();
    }
  }, [rawData, isOpen, hasGeneratedInitial]);

  const generateInitialInsights = async () => {
    if (isLoading) return;
    setIsLoading(true);
    onLoadingChange?.(true);
    setHasGeneratedInitial(true);

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      setIsLoading(false);
      onLoadingChange?.(false);
      return;
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      // Switching to 'v1' as 'v1beta' is returning 404 for this model/key combination
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }, { apiVersion: 'v1' });

      const csvSample = JSON.stringify(rawData?.slice(0, 50));
      const prompt = `Based on this raw CSV data sample: ${csvSample} 
      And these existing insights: ${JSON.stringify(contextData?.insights || [])}.
      Please find 5 NEW, interesting, and non-obvious insights that are NOT already mentioned. 
      Focus on correlations or anomalies. Format them as a simple numbered list without any extra text or intro.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse numbered list into array
      const insightList = text.split('\n')
        .map(line => line.replace(/^\d+\.\s*/, '').trim())
        .filter(line => line.length > 5);

      onDiscoveryGenerated?.(insightList);

      setMessages(prev => [...prev, { role: 'model', text: `✨ **Advanced Data Discovery:**\n\nI've analyzed your raw CSV data and found some additional insights:\n\n${text}` }]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
      onLoadingChange?.(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('VITE_GEMINI_API_KEY is missing from .env');
      setMessages(prev => [...prev,
      { role: 'user', text: input },
      { role: 'model', text: 'Error: GEMINI_API_KEY is not set in environment variables.' }
      ]);
      setInput('');
      return;
    }

    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }, { apiVersion: 'v1' });

      const csvSample = rawData ? `Raw CSV Sample (First 100 rows): ${JSON.stringify(rawData.slice(0, 100))}` : '';
      const systemPrompt = `You are a helpful data analyst AI for the "AutoInsight Viewer" dashboard. 
      You have access to:
      1. Aggregated Analytics: ${JSON.stringify(contextData || {})}
      2. ${csvSample}
      
      Your goal is to help the user understand their data deeply by combining the high-level analytics with the underlying raw data. 
      Be concise, professional, and highlight hidden patterns.`;

      const result = await model.generateContent([systemPrompt, ...messages.map(m => `${m.role}: ${m.text}`), `user: ${userMessage}`]);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (err: any) {
      const errorMessage = err.message || 'Unknown error occurred';
      setMessages(prev => [...prev, { role: 'model', text: `❌ **API Error:** ${errorMessage}\n\nPlease check your API key and ensure the Generative Language API is enabled in your Google Cloud Project or AI Studio.` }]);
      console.error('Gemini API Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 no-print">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[350px] sm:w-[400px] h-[500px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-border bg-accent/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">AutoInsight AI</h3>
                  <p className="text-[10px] text-blue-500 font-bold uppercase tracking-wider">Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-accent rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {/* Chat Body */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
            >
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-accent text-foreground rounded-tl-none'
                    }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-accent text-foreground p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm italic">AI is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-border bg-accent/30">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about your data..."
                  className="w-full bg-background border border-border rounded-xl px-4 py-2.5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-800 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-xl flex items-center justify-center relative group"
      >
        <div className="absolute inset-0 bg-blue-600 rounded-full animate-ping opacity-20 group-hover:block hidden"></div>
        {isOpen ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
      </motion.button>
    </div>
  );
};

export default AIChat;
