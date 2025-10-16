//ChatsScreen
import { Header } from '../components/Header';
import { BottomDock } from '../components/BottomDock';
import { ChatCard } from '../components/ChatCard';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { ScrollArea } from '../components/ui/scroll-area';

interface ChatsScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  activeTab: 'chats' | 'calls' | 'home';
  onTabChange: (tab: 'chats' | 'calls' | 'home') => void;
  userData: any;
  contacts: any[];
  chats: any[];
}

export function ChatsScreen({
  onNavigate,
  activeTab,
  onTabChange,
  userData,
  contacts,
  chats,
}: ChatsScreenProps) {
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
      <Header
        title="Talkative"
        menuItems={menuItems}
        profileSection={profileSection}
      />

      <ScrollArea className="flex-1">
        <div className="pb-20">
          {chats.map((chat) => (
            <ChatCard
              key={chat.id}
              name={chat.name}
              avatar={chat.avatar}
              lastMessage={chat.lastMessage}
              timestamp={chat.timestamp}
              unreadCount={chat.unreadCount}
              onClick={() => onNavigate('messages', chat)}
            />
          ))}
        </div>
      </ScrollArea>

      <BottomDock activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
