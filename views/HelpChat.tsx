
import React, { useState, useEffect, useRef } from 'react';
import { SendIcon } from '../components/Icons';

interface Message {
  text: string;
  sender: 'user' | 'counselor';
}

const HelpChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { text: "Hello! I'm a certified counselor. Thank you for reaching out. How can I help you today?", sender: 'counselor' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (inputValue.trim()) {
      const newMessages: Message[] = [...messages, { text: inputValue, sender: 'user' }];
      setMessages(newMessages);
      setInputValue('');

      setTimeout(() => {
        setMessages(prev => [...prev, { text: "Thank you for sharing. Please remember this is a demo chat. In a real emergency, please contact your local emergency services.", sender: 'counselor' }]);
      }, 1500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-lg flex flex-col h-[calc(100vh-10rem)] transition-colors duration-300">
      <div className="p-4 border-b dark:border-slate-700">
        <h2 className="text-xl font-bold text-text-main dark:text-slate-200">Live Chat with a Counselor</h2>
        <p className="text-sm text-secondary">You are now connected.</p>
      </div>
      <div className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-slate-900">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-sm md:max-w-md p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-gray-200 dark:bg-slate-700 text-text-main dark:text-slate-200 rounded-bl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="p-4 border-t dark:border-slate-700 bg-white dark:bg-slate-800">
        <div className="flex items-center">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 p-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary focus:border-transparent transition bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
          />
          <button
            onClick={handleSend}
            className="ml-3 bg-secondary text-white p-3 rounded-full hover:bg-emerald-600 transition"
            aria-label="Send message"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpChat;