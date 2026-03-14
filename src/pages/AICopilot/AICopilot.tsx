import { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  MessageCircle,
  History,
  Info,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Languages
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useAI } from '../../hooks/useAI';
import { useVoice } from '../../hooks/useVoice';

const SUGGESTED_PROMPTS = [
  "Why are my tomato leaves turning yellow?",
  "Best organic fertilizer for wheat?",
  "When is the best time to plant rice in monsoon?",
  "How to treat armyworm infestation organically?"
];

export default function AICropAdvisor() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello! I'm your AgroSense AI Advisor. How can I help you with your crops today?" }
  ]);
  const [input, setInput] = useState('');
  const [currentLang, setCurrentLang] = useState('en-US');
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const { sendMessage, isStreaming } = useAI();
  const { 
    isListening, 
    startListening, 
    speak, 
    voices, 
    selectedVoice, 
    setSelectedVoice, 
    autoRead, 
    setAutoRead 
  } = useVoice(currentLang);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (textOverride?: string) => {
    const text = textOverride || input;
    if (!text.trim() || isStreaming) return;
    
    const userMessage = { role: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Add empty AI message for streaming
    setMessages(prev => [...prev, { role: 'assistant', text: '' }]);

    await sendMessage(
      text,
      (chunk) => {
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].text = chunk;
          return newMessages;
        });
      },
      (fullText) => {
        if (autoRead) {
          speak(fullText);
        }
      },
      messages.filter(m => m.text !== '')
    );
  };

  const handleMic = () => {
    if (isListening) return;
    startListening((transcript) => {
      handleSend(transcript);
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] gap-6">
      <div className="flex flex-col md:flex-row gap-6 h-full">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Card className="flex-1 flex flex-col p-0 overflow-hidden relative">
            {/* Header */}
            <div className="p-6 border-b border-sage-100 flex items-center justify-between bg-primary-900 text-white">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-xl">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-bold">AgroSense AI Advisor</h2>
                  <p className="text-xs text-primary-200">{isStreaming ? 'AI is thinking...' : 'Online | Powered by Agri-GPT'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white/10 rounded-lg px-2 py-1">
                  <Languages className="w-4 h-4 text-primary-300" />
                  <select 
                    value={currentLang} 
                    onChange={(e) => setCurrentLang(e.target.value)}
                    className="bg-transparent text-xs font-bold outline-none border-none cursor-pointer"
                  >
                    <option value="en-US">English</option>
                    <option value="hi-IN">Hindi</option>
                    <option value="te-IN">Telugu</option>
                  </select>
                </div>
                <Sparkles className="w-5 h-5 text-primary-300" />
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
              <AnimatePresence initial={false}>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        msg.role === 'user' ? 'bg-primary-100 text-primary-700' : 'bg-sage-100 text-sage-700'
                      }`}>
                        {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </div>
                      <div className="space-y-1">
                        <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                          msg.role === 'user' 
                            ? 'bg-primary-600 text-white rounded-tr-none' 
                            : 'bg-sage-50 text-sage-800 rounded-tl-none border border-sage-100'
                        }`}>
                          {msg.text || (isStreaming && idx === messages.length - 1 ? '...' : '')}
                        </div>
                        {msg.role === 'assistant' && msg.text && (
                          <button 
                            onClick={() => speak(msg.text)}
                            className="flex items-center gap-1 text-[10px] text-sage-400 hover:text-primary-600 transition-colors font-bold px-1"
                          >
                            <Volume2 className="w-3 h-3" /> READ ALOUD
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-sage-100 bg-white">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={isListening ? "Listening..." : "Ask about crop health, weather impacts, or market trends..."}
                    className={`w-full bg-sage-50 border-none rounded-2xl px-6 py-3 outline-none focus:ring-2 focus:ring-primary-100 text-sm transition-all ${isListening ? 'ring-2 ring-primary-300' : ''}`}
                  />
                  <button 
                    onClick={handleMic}
                    className={`absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors ${
                      isListening ? 'bg-red-100 text-red-600' : 'text-sage-400 hover:text-primary-600 hover:bg-primary-50'
                    }`}
                  >
                    {isListening ? <MicOff className="w-4 h-4 animate-pulse" /> : <Mic className="w-4 h-4" />}
                  </button>
                </div>
                <Button 
                  onClick={() => handleSend()} 
                  disabled={!input.trim() || isStreaming}
                  className="rounded-2xl px-6 min-w-[100px]"
                >
                  {isStreaming ? (
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </Button>
              </div>
              <p className="text-[10px] text-center text-sage-400 mt-4 flex items-center justify-center gap-1">
                <Info className="w-3 h-3" />
                AI can make mistakes. Consult with local agricultural experts for critical decisions.
              </p>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="w-full md:w-80 space-y-6">
          <Card>
            <h3 className="font-bold text-sage-900 mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-primary-600" />
                Voice Settings
              </div>
              <button 
                onClick={() => setAutoRead(!autoRead)}
                className={`w-8 h-4 rounded-full transition-colors relative ${autoRead ? 'bg-primary-500' : 'bg-sage-200'}`}
              >
                <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${autoRead ? 'left-4.5' : 'left-0.5'}`}></div>
              </button>
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] font-bold text-sage-400 uppercase tracking-widest">
                <span>Auto-Read Responses</span>
                <span className={autoRead ? 'text-primary-600' : ''}>{autoRead ? 'ON' : 'OFF'}</span>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-sage-400 tracking-wider">System Voice</label>
                <select 
                  value={selectedVoice}
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  className="w-full bg-sage-50 border border-sage-100 rounded-xl px-3 py-2 text-xs font-medium outline-none focus:ring-1 focus:ring-primary-100"
                >
                  {voices.map(v => (
                    <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                  ))}
                </select>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-bold text-sage-900 mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary-600" />
              Suggested Topics
            </h3>
            <div className="space-y-2">
              {SUGGESTED_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left p-3 text-xs bg-sage-50 hover:bg-primary-50 hover:text-primary-700 rounded-xl transition-colors border border-transparent hover:border-primary-100 disabled:opacity-50"
                  disabled={isStreaming}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-bold text-sage-900 mb-4 flex items-center gap-2">
              <History className="w-4 h-4 text-sage-500" />
              Recent Consultations
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <p className="text-xs font-medium text-sage-700">Rice fertilization plan</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <p className="text-xs font-medium text-sage-700">Aphid control measures</p>
              </div>
              <button className="text-xs text-primary-600 font-bold hover:underline">View all history</button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
