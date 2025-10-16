import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Video, Send, Smile } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Input } from '../components/ui/input';
import { ScrollArea } from '../components/ui/scroll-area';
import { motion } from 'motion/react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'contact';
  timestamp: string;
}

interface MessagesScreenProps {
  contact: any;
  onBack: () => void;
  onVideoCall: () => void;
  messages: Message[];
  onSendMessage: (text: string) => void;
}

export function MessagesScreen({
  contact,
  onBack,
  onVideoCall,
  messages,
  onSendMessage,
}: MessagesScreenProps) {
  const [inputMessage, setInputMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom when messages change
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage.trim());
      setInputMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-screen bg-[#0B141A] flex flex-col">
      {/* Header */}
      <div className="bg-[#1F2C34] border-b border-gray-800 flex-shrink-0">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              onClick={onBack}
              className="text-gray-300 hover:text-[#25D366] transition-colors duration-300 p-2"
            >
              <ArrowLeft size={24} />
            </button>

            <Avatar className="w-10 h-10 border-2 border-[#25D366]/20 flex-shrink-0">
              <AvatarImage src={contact.avatar} alt={contact.name} />
              <AvatarFallback className="bg-[#25D366] text-black">
                {contact.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <h2 className="text-white truncate">{contact.name}</h2>
              <p className="text-xs text-gray-400">Online</p>
            </div>
          </div>

          <button
            onClick={onVideoCall}
            className="p-2.5 rounded-full bg-[#25D366] hover:bg-[#20BD5B] transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/50 flex-shrink-0 ml-2"
          >
            <Video size={20} className="text-black" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-hidden bg-[#0B141A]">
        <ScrollArea className="h-full">
          <div ref={scrollRef} className="p-4 space-y-3 min-h-full">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <p className="text-sm">No messages yet</p>
                <p className="text-xs mt-2">Start the conversation!</p>
              </div>
            ) : (
              messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[75%] rounded-xl px-4 py-2 ${
                      message.sender === 'user'
                        ? 'bg-[#25D366] text-black'
                        : 'bg-[#1F2C34] text-white'
                    }`}
                  >
                    <p className="break-words">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === 'user'
                          ? 'text-black/70'
                          : 'text-gray-400'
                      }`}
                    >
                      {message.timestamp}
                    </p>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Input Area */}
      <div className="bg-[#1F2C34] border-t border-gray-800 p-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <button className="p-2 text-gray-400 hover:text-[#25D366] transition-colors duration-300">
            <Smile size={24} />
          </button>

          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 bg-[#0B141A] border-gray-700 text-white placeholder:text-gray-500 focus:border-[#25D366] focus:ring-[#25D366]/20 h-11"
          />

          <button
            onClick={handleSend}
            disabled={!inputMessage.trim()}
            className={`p-2.5 rounded-full transition-all duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center ${
              inputMessage.trim()
                ? 'bg-[#25D366] hover:bg-[#20BD5B] text-black hover:shadow-lg hover:shadow-[#25D366]/50'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
