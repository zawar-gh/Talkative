//ContactsScreen.ts
import { Plus } from 'lucide-react';
import { Header } from '../components/Header';
import { BottomDock } from '../components/BottomDock';
import { ContactCard } from '../components/ContactCard';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { ScrollArea } from '../components/ui/scroll-area';
import { Button } from '../components/ui/button';

interface ContactsScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  activeTab: 'chats' | 'calls' | 'home';
  onTabChange: (tab: 'chats' | 'calls' | 'home') => void;
  userData: any;
  contacts: any[];
}

export function ContactsScreen({
  onNavigate,
  onBack,
  activeTab,
  onTabChange,
  userData,
  contacts,
}: ContactsScreenProps) {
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
  ];

  return (
    <div className="h-screen bg-[#0B141A] flex flex-col">
      <Header
        title="Contacts"
        showBack
        onBack={onBack}
        menuItems={menuItems}
        profileSection={profileSection}
      />

      <ScrollArea className="flex-1">
        <div className="p-4">
          <Button
            onClick={() => onNavigate('new-contact')}
            className="w-full bg-[#25D366] hover:bg-[#20BD5B] text-black transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/50"
          >
            <Plus size={20} className="mr-2" />
            New Contact
          </Button>
        </div>

        <div className="pb-20">
          {contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              name={contact.name}
              phone={contact.phone}
              avatar={contact.avatar}
              showVideoButton
              onVideoCall={() => onNavigate('video-call', contact)}
            />
          ))}
        </div>
      </ScrollArea>

      <BottomDock activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
