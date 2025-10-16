import { RefreshCw, Plus, Users, Camera, Upload } from 'lucide-react';
import { BottomDock } from '../components/BottomDock';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { ScrollArea } from '../components/ui/scroll-area';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface SettingsScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
  activeTab: 'chats' | 'calls' | 'home';
  onTabChange: (tab: 'chats' | 'calls' | 'home') => void;
  userData: any;
  onUpdateProfile: (data: any) => void;
}

export function SettingsScreen({
  onNavigate,
  onBack,
  activeTab,
  onTabChange,
  userData,
  onUpdateProfile,
}: SettingsScreenProps) {
  const [profilePreview, setProfilePreview] = useState<string>('');
  const [profileFile, setProfileFile] = useState<File | null>(null);

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="h-screen bg-[#0B141A] flex flex-col">
      {/* Custom Header with Refresh Button */}
      <div className="bg-[#0B141A] border-b border-gray-800">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="text-gray-300 hover:text-[#25D366] transition-colors duration-300"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-white">Settings</h1>
          </div>
          <button
            onClick={handleRefresh}
            className="p-2 text-gray-300 hover:text-[#25D366] transition-all duration-300 hover:rotate-180"
            style={{ transition: 'transform 0.5s ease, color 0.3s ease' }}
          >
            <RefreshCw size={24} />
          </button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4 pb-20">
          {/* User Account Section */}
          <div className="bg-[#1F2C34] rounded-xl p-4 space-y-4">
            <h3 className="text-white mb-3">User Account</h3>

            <div className="flex items-center gap-3 mb-4">
              <input
                type="file"
                id="settings-profile-picture"
                accept="image/*"
                onChange={handleProfilePictureChange}
                className="hidden"
              />
              <label htmlFor="settings-profile-picture" className="cursor-pointer">
                <div className="relative">
                  <Avatar className="w-16 h-16 border-2 border-[#25D366]/20 shadow-md">
                    <AvatarImage src={profilePreview || userData.avatar} alt={userData.name} />
                    <AvatarFallback className="bg-[#25D366] text-black">
                      {userData.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#25D366] hover:bg-[#20BD5B] flex items-center justify-center transition-all duration-300 shadow-lg">
                    <Camera size={12} className="text-black" />
                  </div>
                </div>
              </label>
              <div className="flex-1 min-w-0">
                <p className="text-white truncate">{userData.name}</p>
                <p className="text-gray-400 text-sm truncate">{userData.email}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <Label htmlFor="name" className="text-gray-300 mb-2 block text-sm">
                  Display Name
                </Label>
                <Input
                  id="name"
                  defaultValue={userData.name}
                  className="bg-[#0B141A] border-gray-700 text-white focus:border-[#25D366] focus:ring-[#25D366]/20 h-11"
                />
              </div>

              <div>
                <Label htmlFor="bio" className="text-gray-300 mb-2 block text-sm">
                  Bio
                </Label>
                <Textarea
                  id="bio"
                  defaultValue={userData.bio}
                  rows={3}
                  className="bg-[#0B141A] border-gray-700 text-white focus:border-[#25D366] focus:ring-[#25D366]/20 resize-none"
                />
              </div>

              <Button className="w-full bg-[#25D366] hover:bg-[#20BD5B] text-black transition-all duration-300 h-11">
                Save Changes
              </Button>
            </div>
          </div>

          {/* New Contact Button */}
          <button
            onClick={() => onNavigate('new-contact')}
            className="w-full bg-[#1F2C34] hover:bg-[#25D366]/10 text-white p-4 rounded-xl transition-all duration-300 flex items-center gap-3 min-h-[60px]"
          >
            <div className="w-10 h-10 rounded-full bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
              <Plus size={20} className="text-[#25D366]" />
            </div>
            <span>New Contact</span>
          </button>

          {/* Manage Contacts Button */}
          <button
            onClick={() => onNavigate('manage-contacts')}
            className="w-full bg-[#1F2C34] hover:bg-[#25D366]/10 text-white p-4 rounded-xl transition-all duration-300 flex items-center gap-3 min-h-[60px]"
          >
            <div className="w-10 h-10 rounded-full bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
              <Users size={20} className="text-[#25D366]" />
            </div>
            <span>Manage Contacts</span>
          </button>
        </div>
      </ScrollArea>

      <BottomDock activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
