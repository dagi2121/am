import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Loader2, MapPin, ExternalLink } from 'lucide-react';
import { ChatMessage, Product } from '../types';
import { chatWithAddisAI } from '../services/geminiService';

interface ChatAssistantProps {
  products: Product[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  prefillMessage?: string;
}

const ChatAssistant: React.FC<ChatAssistantProps> = ({ 
  products,
  isOpen,
  onOpen,
  onClose,
  prefillMessage
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Selam! I am Addis AI. \n\nI can help you explore our traditional products or give cultural tips. Try asking me:\n\n• "Tell me about Yirgacheffe coffee"\n• "How do I make Doro Wat?"\n• "What is a Habesha Kemis?"',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Update input when prefillMessage changes and chat opens
  useEffect(() => {
    if (isOpen && prefillMessage) {
      setInput(prefillMessage);
    }
  }, [isOpen, prefillMessage]);

  const handleSend = async (textInput?: string) => {
    const messageText = textInput || input;
    if (!messageText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const { text, groundingMetadata } = await chatWithAddisAI(userMsg.text, products);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: text,
      timestamp: new Date(),
      groundingMetadata
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  if (!isOpen) {
    return (
      <button
        onClick={onOpen}
        className="fixed bottom-6 right-6 p-4 bg-gradient-to-tr from-orange-600 to-orange-500 text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all z-40 group"
      >
        <MessageCircle className="w-6 h-6 animate-pulse group-hover:animate-none" />
        <span className="absolute -top-2 -right-2 w-3 h-3 bg-green-500 rounded-full"></span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col border border-slate-200 z-50 overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
      {/* Chat Header */}
      <div className="p-4 bg-slate-900 text-white flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-orange-500/20 rounded-lg">
            <Bot className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Addis AI Assistant</h3>
            <p className="text-xs text-slate-400">Powered by Gemini & Maps</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed shadow-sm ${
                msg.role === 'user'
                  ? 'bg-slate-900 text-white rounded-tr-none'
                  : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
              }`}
            >
              {msg.text.split('\n').map((line, i) => (
                <p key={i} className={i > 0 ? 'mt-1' : ''}>{line}</p>
              ))}

              {/* Suggestions (only for welcome message) */}
              {msg.id === 'welcome' && (
                <div className="mt-4 flex flex-col gap-2">
                  <button 
                    onClick={() => handleSuggestionClick("Tell me about Yirgacheffe coffee")}
                    className="text-left text-xs bg-orange-50 hover:bg-orange-100 text-orange-700 py-2 px-3 rounded-lg transition-colors border border-orange-100"
                  >
                    ☕ Tell me about Yirgacheffe coffee
                  </button>
                  <button 
                    onClick={() => handleSuggestionClick("How do I make Doro Wat?")}
                    className="text-left text-xs bg-orange-50 hover:bg-orange-100 text-orange-700 py-2 px-3 rounded-lg transition-colors border border-orange-100"
                  >
                    🍗 How do I make Doro Wat?
                  </button>
                  <button 
                    onClick={() => handleSuggestionClick("What is a Habesha Kemis?")}
                    className="text-left text-xs bg-orange-50 hover:bg-orange-100 text-orange-700 py-2 px-3 rounded-lg transition-colors border border-orange-100"
                  >
                    👗 What is a Habesha Kemis?
                  </button>
                </div>
              )}

              {/* Maps Grounding Data */}
              {msg.groundingMetadata?.groundingChunks && (
                <div className="mt-3 grid gap-2">
                  {msg.groundingMetadata.groundingChunks.map((chunk: any, idx: number) => {
                    if (chunk.maps?.title && chunk.maps?.uri) {
                      return (
                        <a
                          key={idx}
                          href={chunk.maps.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all group/map"
                        >
                          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                            <MapPin className="w-4 h-4 text-red-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-slate-900 text-xs truncate">{chunk.maps.title}</p>
                            <p className="text-xs text-slate-500 flex items-center">
                              Open in Maps <ExternalLink className="w-2.5 h-2.5 ml-1 opacity-0 group-hover/map:opacity-100 transition-opacity" />
                            </p>
                          </div>
                        </a>
                      );
                    }
                    return null;
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none p-3 shadow-sm">
              <Loader2 className="w-5 h-5 text-orange-600 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-100">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex space-x-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about products..."
            className="flex-1 bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2 bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 text-white rounded-xl transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatAssistant;