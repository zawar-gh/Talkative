import { MessageCircle, Phone, Home } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomDockProps {
  activeTab: 'chats' | 'calls' | 'home';
  onTabChange: (tab: 'chats' | 'calls' | 'home') => void;
}

export function BottomDock({ activeTab, onTabChange }: BottomDockProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0B141A] border-t border-gray-800 z-30 safe-area-inset-bottom">
      <div className="flex items-center justify-around py-2 px-4 min-h-[60px]">
        <button
          onClick={() => onTabChange('chats')}
          className="relative flex flex-col items-center gap-1 transition-colors duration-300 p-2 min-w-[48px] min-h-[48px]"
          title="Messages"
        >
          <MessageCircle 
            size={26} 
            className={activeTab === 'chats' ? 'text-[#25D366]' : 'text-gray-400'}
          />
          {activeTab === 'chats' && (
            <motion.div
              layoutId="activeTab"
              className="absolute bottom-1 w-8 h-0.5 bg-[#25D366]"
              transition={{ duration: 0.3 }}
            />
          )}
        </button>

        <button
          onClick={() => onTabChange('home')}
          className="relative flex flex-col items-center p-1"
          title="Home"
        >
          <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
            activeTab === 'home' 
              ? 'bg-[#25D366] shadow-lg shadow-[#25D366]/50' 
              : 'bg-[#1F2C34]'
          }`}>
            <Home 
              size={26} 
              className={activeTab === 'home' ? 'text-black' : 'text-gray-400'}
            />
          </div>
        </button>

        <button
          onClick={() => onTabChange('calls')}
          className="relative flex flex-col items-center gap-1 transition-colors duration-300 p-2 min-w-[48px] min-h-[48px]"
          title="Calls"
        >
          <Phone 
            size={26} 
            className={activeTab === 'calls' ? 'text-[#25D366]' : 'text-gray-400'}
          />
          {activeTab === 'calls' && (
            <motion.div
              layoutId="activeTab"
              className="absolute bottom-1 w-8 h-0.5 bg-[#25D366]"
              transition={{ duration: 0.3 }}
            />
          )}
        </button>
      </div>
    </div>
  );
}
