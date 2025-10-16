import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getContacts, getCallHistory } from "./api";
import { LoginScreen } from "./screens/LoginScreen";
import { ChatsScreen } from "./screens/ChatsScreen";
import { CallsScreen } from "./screens/CallsScreen";
import { ContactsScreen } from "./screens/ContactsScreen";
import { VideoCallScreen } from "./screens/VideoCallScreen";
import { SettingsScreen } from "./screens/SettingsScreen";
import { ManageContactsScreen } from "./screens/ManageContactsScreen";
import { MessagesScreen } from "./screens/MessagesScreen";
import { NewContactModal } from "./modals/NewContactModal";
import { EditContactModal } from "./modals/EditContactModal";

type Screen =
  | "login"
  | "chats"
  | "calls"
  | "contacts"
  | "video-call"
  | "settings"
  | "manage-contacts"
  | "new-contact"
  | "messages";

interface Message {
  id: number;
  text: string;
  sender: "user" | "contact";
  timestamp: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login");
  const [activeTab, setActiveTab] = useState<"chats" | "calls" | "home">("chats");
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [editingContact, setEditingContact] = useState<any>(null);
  const [screenHistory, setScreenHistory] = useState<Screen[]>([]);
  const [recentMessageContact, setRecentMessageContact] = useState<any>(null);

  const [contacts, setContacts] = useState<any[]>([]);
  const [calls, setCalls] = useState<any[]>([]);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [loadingCalls, setLoadingCalls] = useState(false);
  const [error, setError] = useState("");

  const [messagesByContact, setMessagesByContact] = useState<Record<number, Message[]>>({});

  const [userData] = useState({
    id: 0,
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    bio: "Connecting through conversations",
    avatar:
      "https://images.unsplash.com/photo-1599793829933-ffbb5dc35397?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  });

  // Fetch contacts
  const fetchContacts = async (token: string) => {
    setLoadingContacts(true);
    setError("");
    try {
      const data = await getContacts(token);
      setContacts(
        data.map((c: any) => ({
          id: c.id,
          name: c.name,
          phone: c.phone || "",
          avatar: c.profile_picture
            ? `http://127.0.0.1:8000${c.profile_picture}`
            : "https://via.placeholder.com/150x150.png?text=No+Image",
          videoUrl: c.prerecorded_video
            ? `http://127.0.0.1:8000${c.prerecorded_video}`
            : "",
        }))
      );
    } catch (err: any) {
      console.error("Failed to fetch contacts:", err);
      setError("Failed to load contacts.");
    } finally {
      setLoadingContacts(false);
    }
  };

  // Fetch call history
  const fetchCallHistory = async (token: string) => {
    setLoadingCalls(true);
    try {
      const data = await getCallHistory(token);
      setCalls(
        data.map((entry: any) => ({
          id: entry.id,
          name: entry.contact_name || "Unknown",
          avatar: entry.contact_picture
            ? `http://127.0.0.1:8000${entry.contact_picture}`
            : "https://via.placeholder.com/150x150.png?text=No+Image",
          time: new Date(entry.timestamp).toLocaleString(),
          type: "outgoing",
        }))
      );
    } catch (err) {
      console.error("Failed to fetch call history:", err);
    } finally {
      setLoadingCalls(false);
    }
  };

  const handleLogin = async () => {
    setCurrentScreen("chats");
    setActiveTab("chats");
    const token = localStorage.getItem("access");
    if (!token) return;
    await fetchContacts(token);
    await fetchCallHistory(token);
  };

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (token) {
      setCurrentScreen("chats");
      setActiveTab("chats");
      fetchContacts(token);
      fetchCallHistory(token);
    }
  }, []);

  const chats = contacts.map((contact) => ({
    id: contact.id,
    name: contact.name,
    avatar: contact.avatar,
    lastMessage: "Tap to start messaging",
    timestamp: "New",
    unreadCount: 0,
  }));

  const handleNavigate = (screen: Screen, data?: any) => {
    setScreenHistory([...screenHistory, currentScreen]);
    setCurrentScreen(screen);
    if (data) setSelectedContact(data);
  };

  const handleBack = () => {
    if (screenHistory.length > 0) {
      const previousScreen = screenHistory.pop()!;
      setScreenHistory([...screenHistory]);
      setCurrentScreen(previousScreen);
    } else {
      setCurrentScreen("chats");
    }
  };

  const handleTabChange = (tab: "chats" | "calls" | "home") => {
    setActiveTab(tab);
    if (tab === "chats") {
      if (recentMessageContact) {
        setSelectedContact(recentMessageContact);
        setCurrentScreen("messages");
      } else setCurrentScreen("chats");
    } else if (tab === "calls") setCurrentScreen("calls");
    else setCurrentScreen("chats");
  };

  const handleAddContact = (newContact: any) => setContacts([...contacts, newContact]);
  const handleEditContact = (contact: any) => setEditingContact(contact);
  const handleSaveEditedContact = (updatedContact: any) => {
    setContacts((prev) => prev.map((c) => (c.id === updatedContact.id ? updatedContact : c)));
    setEditingContact(null);
  };
  const handleDeleteContact = (id: number) => {
    if (confirm("Are you sure you want to delete this contact?")) {
      setContacts((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleSendMessage = (contactId: number, text: string) => {
    const newMsg: Message = {
      id: Date.now(),
      text,
      sender: "user",
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessagesByContact((prev) => ({
      ...prev,
      [contactId]: [...(prev[contactId] || []), newMsg],
    }));

    const contact = contacts.find((c) => c.id === contactId);
    if (contact) setRecentMessageContact(contact);

    setTimeout(() => {
      const reply: Message = {
        id: Date.now() + 1,
        text: "Thanks for your message! I'll get back to you soon.",
        sender: "contact",
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessagesByContact((prev) => ({
        ...prev,
        [contactId]: [...(prev[contactId] || []), reply],
      }));
    }, 1000);
  };

  const renderScreen = () => {
    if (loadingContacts || loadingCalls)
      return <div className="flex h-screen items-center justify-center text-gray-400">Loading...</div>;
    if (error)
      return <div className="flex h-screen items-center justify-center text-red-400">{error}</div>;

    switch (currentScreen) {
      case "login":
        return <LoginScreen onLogin={handleLogin} />;
      case "chats":
        return <ChatsScreen onNavigate={handleNavigate} activeTab={activeTab} onTabChange={handleTabChange} userData={userData} contacts={contacts} chats={chats} />;
      case "calls":
        return <CallsScreen onNavigate={handleNavigate} activeTab={activeTab} onTabChange={handleTabChange} userData={userData} calls={calls} />;
      case "contacts":
        return <ContactsScreen onNavigate={handleNavigate} onBack={handleBack} activeTab={activeTab} onTabChange={handleTabChange} userData={userData} contacts={contacts} />;
      case "video-call":
        return <VideoCallScreen contact={selectedContact} onEndCall={() => setCurrentScreen("chats")} />;
      case "settings":
        return <SettingsScreen onNavigate={handleNavigate} onBack={handleBack} activeTab={activeTab} onTabChange={handleTabChange} userData={userData} onUpdateProfile={(d) => console.log("Update:", d)} />;
      case "manage-contacts":
        return <ManageContactsScreen onNavigate={handleNavigate} onBack={handleBack} activeTab={activeTab} onTabChange={handleTabChange} contacts={contacts} onEditContact={handleEditContact} onDeleteContact={handleDeleteContact} />;
      case "messages":
        return selectedContact ? (
          <MessagesScreen contact={selectedContact} onBack={handleBack} onVideoCall={() => setCurrentScreen("video-call")} messages={messagesByContact[selectedContact.id] || []} onSendMessage={(text) => handleSendMessage(selectedContact.id, text)} />
        ) : (
          <ChatsScreen onNavigate={handleNavigate} activeTab={activeTab} onTabChange={handleTabChange} userData={userData} contacts={contacts} chats={chats} />
        );
      default:
        return <ChatsScreen onNavigate={handleNavigate} activeTab={activeTab} onTabChange={handleTabChange} userData={userData} contacts={contacts} chats={chats} />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#0B141A]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="flex-1 min-h-0 overflow-auto"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Modals */}
      <NewContactModal
        isOpen={currentScreen === "new-contact"}
        onClose={handleBack}
        onSave={(c) => {
          handleAddContact(c);
          handleBack();
        }}
      />
      <EditContactModal
        isOpen={!!editingContact}
        contact={editingContact}
        onClose={() => setEditingContact(null)}
        onSave={handleSaveEditedContact}
      />
    </div>
  );
}
