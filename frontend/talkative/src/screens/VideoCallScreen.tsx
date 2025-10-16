// src/screens/VideoCallScreen.tsx
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PhoneOff, Mic, MicOff, Video, VideoOff } from 'lucide-react';
import { addCallRecord } from '../api'; // ✅ import backend helper

interface VideoCallScreenProps {
  contact: any;
  onEndCall: () => void;
}

export function VideoCallScreen({ contact, onEndCall }: VideoCallScreenProps) {
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [saving, setSaving] = useState(false);

  // Timer for call duration
  useEffect(() => {
    const timer = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // ✅ Handle call end → record to backend → navigate back
  const handleEndCall = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const token = localStorage.getItem('access');
      if (token && contact?.id) {
        await addCallRecord(token, contact.id, duration);
      }
    } catch (err) {
      console.error('Failed to save call history:', err);
    } finally {
      setSaving(false);
      onEndCall();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-screen bg-[#0B141A] relative overflow-hidden"
    >
      {/* Background / contact video simulation */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-32 h-32 rounded-full bg-[#25D366] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#25D366]/50">
            <span className="text-black text-5xl">
              {contact.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <p className="text-white mb-2">{contact.name}</p>
          <p className="text-gray-400 text-sm">
            Video Call • {formatDuration(duration)}
          </p>
        </div>
      </div>

      {/* Self video (mini overlay) */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="absolute top-6 right-6 w-24 h-32 bg-gray-800 rounded-lg overflow-hidden border-2 border-[#25D366]/30 shadow-lg"
      >
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
          <div className="w-12 h-12 rounded-full bg-[#1F2C34] flex items-center justify-center">
            <span className="text-white text-xl">You</span>
          </div>
        </div>
      </motion.div>

      {/* Top info bar */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/70 to-transparent p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white">{contact.name}</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span className="text-xs text-gray-300">{formatDuration(duration)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8"
      >
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
              isMuted
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-[#1F2C34] hover:bg-[#2A3942]'
            }`}
          >
            {isMuted ? (
              <MicOff size={24} className="text-white" />
            ) : (
              <Mic size={24} className="text-white" />
            )}
          </button>

          <button
            onClick={handleEndCall}
            disabled={saving}
            className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg shadow-red-500/50"
          >
            <PhoneOff size={28} className="text-white" />
          </button>

          <button
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
              isVideoOff
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-[#1F2C34] hover:bg-[#2A3942]'
            }`}
          >
            {isVideoOff ? (
              <VideoOff size={24} className="text-white" />
            ) : (
              <Video size={24} className="text-white" />
            )}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
