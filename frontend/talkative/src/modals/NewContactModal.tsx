// src/modals/NewContactModal.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Camera } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { ScrollArea } from '../components/ui/scroll-area';
import { createContact } from '../api'; // ✅ import API helper

interface NewContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (contact: any) => void;
}

export function NewContactModal({ isOpen, onClose, onSave }: NewContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    avatarFile: null as File | null,
    videoFile: null as File | null,
  });
  const [avatarPreview, setAvatarPreview] = useState<string>('');
  const [videoPreview, setVideoPreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, avatarFile: file });
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, videoFile: file });
      const reader = new FileReader();
      reader.onloadend = () => setVideoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('access');
      if (!token) throw new Error('You must be logged in');

      // ✅ Prepare FormData for image + video upload
      const data = new FormData();
      data.append('name', formData.name);
      data.append('phone', formData.phone);
      if (formData.avatarFile) data.append('profile_picture', formData.avatarFile);
      if (formData.videoFile) data.append('prerecorded_video', formData.videoFile);

      const created = await createContact(token, data);

      // ✅ Map backend fields into frontend contact object
      const newContact = {
        id: created.id,
        name: created.name,
        phone: created.phone || '',
        avatar: created.profile_picture
          ? `http://127.0.0.1:8000${created.profile_picture}`
          : 'https://via.placeholder.com/150x150.png?text=No+Image',
        videoUrl: created.prerecorded_video
          ? `http://127.0.0.1:8000${created.prerecorded_video}`
          : '',
      };

      onSave(newContact);
      handleClose();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to create contact');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({ name: '', phone: '', avatarFile: null, videoFile: null });
    setAvatarPreview('');
    setVideoPreview('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            onClick={handleClose}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 bg-[#1F2C34] rounded-xl shadow-2xl max-w-md mx-auto max-h-[90vh] flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-700 flex-shrink-0">
              <h2 className="text-white">New Contact</h2>
              <button
                onClick={handleClose}
                type="button"
                className="text-gray-400 hover:text-[#25D366] transition-colors duration-300"
              >
                <X size={24} />
              </button>
            </div>

            <ScrollArea className="flex-1 overflow-y-auto">
              <form onSubmit={handleSubmit} className="p-4 space-y-4">
                {/* Avatar Upload */}
                <div className="flex flex-col items-center mb-3">
                  <input
                    type="file"
                    id="contact-avatar"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                  <label htmlFor="contact-avatar" className="cursor-pointer">
                    <div className="relative">
                      <Avatar className="w-20 h-20 border-2 border-[#25D366]/20 shadow-md">
                        <AvatarImage src={avatarPreview} alt="Contact" />
                        <AvatarFallback className="bg-[#25D366] text-black">
                          {formData.name
                            ? formData.name.charAt(0).toUpperCase()
                            : <Camera size={24} />}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#25D366] hover:bg-[#20BD5B] flex items-center justify-center transition-all duration-300 shadow-lg">
                        <Upload size={14} className="text-black" />
                      </div>
                    </div>
                  </label>
                  <p className="text-xs text-gray-400 mt-2">Upload Profile Picture</p>
                </div>

                {/* Contact Info */}
                <div>
                  <Label htmlFor="name" className="text-gray-300 mb-1.5 block text-sm">
                    Contact Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter contact name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-[#0B141A] border-gray-700 text-white focus:border-[#25D366] h-11"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-gray-300 mb-1.5 block text-sm">
                    Contact Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-[#0B141A] border-gray-700 text-white focus:border-[#25D366] h-11"
                  />
                </div>

                {/* Video Upload */}
                <div>
                  <Label className="text-gray-300 mb-1.5 block text-sm">Pre-recorded Video</Label>
                  <input
                    type="file"
                    id="contact-video"
                    accept="video/*"
                    onChange={handleVideoChange}
                    className="hidden"
                  />
                  <label htmlFor="contact-video" className="cursor-pointer">
                    <div className="bg-[#0B141A] border border-gray-700 rounded-lg p-3 hover:border-[#25D366] transition-all duration-300 flex items-center gap-3 min-h-[44px]">
                      <Upload size={20} className="text-[#25D366]" />
                      <span className="text-gray-400 text-sm flex-1 truncate">
                        {formData.videoFile ? formData.videoFile.name : 'Upload video file'}
                      </span>
                    </div>
                  </label>
                  {videoPreview && <p className="text-xs text-[#25D366] mt-1">✓ Video uploaded</p>}
                </div>

                {/* Error message */}
                {error && <p className="text-red-400 text-sm text-center">{error}</p>}

                {/* Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    type="button"
                    onClick={handleClose}
                    variant="outline"
                    className="flex-1 bg-transparent border-gray-700 text-gray-300 hover:bg-[#0B141A] h-11"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-[#25D366] hover:bg-[#20BD5B] text-black transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/50 h-11"
                  >
                    {loading ? 'Saving...' : 'Save'}
                  </Button>
                </div>
              </form>
            </ScrollArea>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
