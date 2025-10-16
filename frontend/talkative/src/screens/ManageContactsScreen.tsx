import { Header } from '../components/Header';
import { BottomDock } from '../components/BottomDock';
import { ContactCard } from '../components/ContactCard';
import { ScrollArea } from '../components/ui/scroll-area';

interface ManageContactsScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  activeTab: 'chats' | 'calls' | 'home';
  onTabChange: (tab: 'chats' | 'calls' | 'home') => void;
  contacts: any[];
  onEditContact: (contact: any) => void;
  onDeleteContact: (contactId: number) => void;
}

export function ManageContactsScreen({
  onNavigate,
  onBack,
  activeTab,
  onTabChange,
  contacts,
  onEditContact,
  onDeleteContact,
}: ManageContactsScreenProps) {
  return (
    <div className="h-screen bg-[#0B141A] flex flex-col">
      <Header title="Manage Contacts" showBack onBack={onBack} />

      <ScrollArea className="flex-1">
        <div className="pb-20">
          {contacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <p>No contacts yet</p>
              <button
                onClick={() => onNavigate('new-contact')}
                className="mt-4 text-[#25D366] hover:underline"
              >
                Add your first contact
              </button>
            </div>
          ) : (
            contacts.map((contact) => (
              <ContactCard
                key={contact.id}
                name={contact.name}
                phone={contact.phone}
                avatar={contact.avatar}
                showEditButton
                showDeleteButton
                onEdit={() => onEditContact(contact)}
                onDelete={() => onDeleteContact(contact.id)}
              />
            ))
          )}
        </div>
      </ScrollArea>

      <BottomDock activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
