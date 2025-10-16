import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

interface ChatCardProps {
  name: string;
  avatar?: string;
  lastMessage: string;
  timestamp: string;
  unreadCount?: number;
  onClick: () => void;
}

export function ChatCard({
  name,
  avatar,
  lastMessage,
  timestamp,
  unreadCount = 0,
  onClick,
}: ChatCardProps) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 p-4 hover:bg-[#1F2C34] transition-all duration-300 cursor-pointer border-b border-gray-800/50 min-h-[72px]"
    >
      <Avatar className="w-12 h-12 border-2 border-[#25D366]/20 shadow-md flex-shrink-0">
        <AvatarImage src={avatar} alt={name} />
        <AvatarFallback className="bg-[#25D366] text-black">
          {name.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1 gap-2">
          <p className="text-white truncate flex-1">{name}</p>
          <span className="text-xs text-gray-400 flex-shrink-0">{timestamp}</span>
        </div>
        <p className="text-gray-400 text-sm truncate">{lastMessage}</p>
      </div>

      {unreadCount > 0 && (
        <div className="min-w-[20px] h-5 px-2 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
          <span className="text-xs text-black">{unreadCount}</span>
        </div>
      )}
    </div>
  );
}
