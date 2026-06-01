'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Assalam o Alaikum! 👋 I\'m your Pakistan travel guide. Ask me anything about destinations, best time to visit, travel tips, food, or anything else about exploring Pakistan!',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: userMessage }],
        }),
      });

      if (!response.ok) throw new Error('Failed to get response');
      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'assistant', content: data.message }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'I\'m sorry, I couldn\'t process your request right now. Please try again or browse our destinations directly!',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#01411C] hover:bg-[#025d28] text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label="Open travel guide chat"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col"
          style={{ height: '480px' }}>
          {/* Header */}
          <div className="bg-[#01411C] px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 bg-[#C9A84C] rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-[#01411C]" />
            </div>
            <div>
              <p className="text-white font-sans font-semibold text-sm">Pakistan Travel Guide</p>
              <p className="text-[#C9A84C] text-xs font-sans">Ask me anything about Pakistan</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FBF7EE]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 items-start ${
                  msg.role === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === 'user'
                      ? 'bg-[#01411C]'
                      : 'bg-[#C9A84C]'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-[#01411C]" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] px-3 py-2 rounded-xl text-sm font-sans leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#01411C] text-white chat-bubble-out'
                      : 'bg-white text-gray-800 shadow-sm chat-bubble-in'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2 items-start">
                <div className="w-7 h-7 bg-[#C9A84C] rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-[#01411C]" />
                </div>
                <div className="bg-white px-4 py-3 rounded-xl shadow-sm flex gap-1 items-center">
                  <span className="w-2 h-2 bg-[#01411C] rounded-full typing-dot" />
                  <span className="w-2 h-2 bg-[#01411C] rounded-full typing-dot" />
                  <span className="w-2 h-2 bg-[#01411C] rounded-full typing-dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100">
            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about destinations..."
                className="flex-1 px-3 py-2 text-sm font-sans border border-gray-200 rounded-full focus:outline-none focus:border-[#01411C] bg-[#FBF7EE]"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                className="w-9 h-9 bg-[#01411C] hover:bg-[#025d28] disabled:opacity-40 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
