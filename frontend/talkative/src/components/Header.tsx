import { ArrowLeft, X, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  showClose?: boolean;
  onBack?: () => void;
  onClose?: () => void;
  menuItems?: Array<{ label: string; onClick: () => void }>;
  profileSection?: React.ReactNode;
}

export function Header({ 
  title, 
  showBack, 
  showClose, 
  onBack, 
  onClose, 
  menuItems,
  profileSection 
}: HeaderProps) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="relative bg-[#0B141A] border-b border-gray-800">
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          {showBack && (
            <button 
              onClick={onBack}
              className="text-gray-300 hover:text-[#25D366] transition-colors duration-300"
            >
              <ArrowLeft size={24} />
            </button>
          )}
          {showClose && (
            <button 
              onClick={onClose}
              className="text-gray-300 hover:text-[#25D366] transition-colors duration-300"
            >
              <X size={24} />
            </button>
          )}
          <h1 className="text-white">{title}</h1>
        </div>

        {menuItems && (
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="text-gray-300 hover:text-[#25D366] transition-colors duration-300"
          >
            <MoreVertical size={24} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showMenu && (
          <>
            <div 
              className="fixed inset-0 z-40"
              onClick={() => setShowMenu(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute right-4 top-16 z-50 bg-[#1F2C34] rounded-lg shadow-lg overflow-hidden min-w-[200px]"
            >
              {profileSection && (
                <div className="border-b border-gray-700 p-4">
                  {profileSection}
                </div>
              )}
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    item.onClick();
                    setShowMenu(false);
                  }}
                  className="w-full text-left px-4 py-3 text-gray-200 hover:bg-[#25D366]/10 hover:text-[#25D366] transition-colors duration-300"
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
