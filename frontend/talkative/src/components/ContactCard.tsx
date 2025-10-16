import { Video, Edit, Trash2 } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

interface ContactCardProps {
  name: string;
  phone?: string;
  avatar?: string;
  showVideoButton?: boolean;
  showEditButton?: boolean;
  showDeleteButton?: boolean;
  onClick?: () => void;
  onVideoCall?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function ContactCard({
  name,
  phone,
  avatar,
  showVideoButton = false,
  showEditButton = false,
  showDeleteButton = false,
  onClick,
  onVideoCall,
  onEdit,
  onDelete,
}: ContactCardProps) {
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
        <p className="text-white truncate">{name}</p>
        {phone && <p className="text-gray-400 text-sm truncate">{phone}</p>}
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        {showVideoButton && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onVideoCall?.();
            }}
            className="p-2.5 rounded-full bg-[#25D366] hover:bg-[#20BD5B] transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/50 min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <Video size={20} className="text-black" />
          </button>
        )}
        {showEditButton && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.();
            }}
            className="p-2.5 rounded-full bg-[#1F2C34] hover:bg-[#25D366]/20 hover:text-[#25D366] text-gray-400 transition-all duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <Edit size={18} />
          </button>
        )}
        {showDeleteButton && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
            className="p-2.5 rounded-full bg-[#1F2C34] hover:bg-red-500/20 hover:text-red-500 text-gray-400 transition-all duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
