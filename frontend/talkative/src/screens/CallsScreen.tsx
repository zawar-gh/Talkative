//CallsScreen.tsx
import { Plus } from 'lucide-react';
import { Header } from '../components/Header';
import { BottomDock } from '../components/BottomDock';
import { CallCard } from '../components/CallCard';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { ScrollArea } from '../components/ui/scroll-area';

interface CallsScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  activeTab: 'chats' | 'calls' | 'home';
  onTabChange: (tab: 'chats' | 'calls' | 'home') => void;
  userData: any;
  calls: any[];
}

export function CallsScreen({
  onNavigate,
  activeTab,
  onTabChange,
  userData,
  calls,
}: CallsScreenProps) {
  const profileSection = (
    <div className="flex items-center gap-3">
      <Avatar className="w-12 h-12 border-2 border-[#25D366]/20">
        <AvatarImage src={userData.avatar} alt={userData.name} />
        <AvatarFallback className="bg-[#25D366] text-black">
          {userData.name.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div>
        <p className="text-white">{userData.name}</p>
        <p className="text-xs text-gray-400">{userData.bio}</p>
      </div>
    </div>
  );

  const menuItems = [
    { label: 'Settings', onClick: () => onNavigate('settings') },
    { label: 'Recent Contacts', onClick: () => onNavigate('contacts') },
  ];

  return (
    <div className="h-screen bg-[#0B141A] flex flex-col">
      <Header title="Calls" menuItems={menuItems} profileSection={profileSection} />

      <ScrollArea className="flex-1">
        <div className="pb-20">
          {calls.map((call) => (
            <CallCard
              key={call.id}
              name={call.name}
              avatar={call.avatar}
              time={call.time}
              type={call.type}
              onVideoCall={() => onNavigate('video-call', call)}
            />
          ))}
        </div>
      </ScrollArea>

      <button
        onClick={() => onNavigate('contacts')}
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5B] shadow-lg shadow-[#25D366]/50 flex items-center justify-center transition-all duration-300 hover:scale-110 z-20 min-w-[56px] min-h-[56px]"
      >
        <Plus size={28} className="text-black" />
      </button>

      <BottomDock activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
