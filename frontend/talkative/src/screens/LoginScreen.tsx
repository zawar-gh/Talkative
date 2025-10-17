// src/screens/LoginScreen.tsx
import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Upload } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { ScrollArea } from '../components/ui/scroll-area';
import { loginUser, registerUser } from '../api';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    profilePicture: null as File | null,
  });
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, profilePicture: file });
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const username = formData.username.trim();
    const email = formData.email.trim();
    const password = formData.password.trim();

    if (!username || !email || !password) {
      setError('Please fill all required fields.');
      setLoading(false);
      return;
    }
    if (!isLogin && password !== formData.confirmPassword.trim()) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        const data = await loginUser(username, password);
        localStorage.setItem('access', data.access);
        localStorage.setItem('refresh', data.refresh);
        onLogin();
      } else {
        // Signup with proper error handling
        try {
          await registerUser(username, email, password, formData.profilePicture);
        } catch (err: any) {
          if (err.message.includes('already exists')) {
            throw new Error('User already registered. Please login.');
          } else {
            throw err;
          }
        }
        const loginData = await loginUser(username, password);
        localStorage.setItem('access', loginData.access);
        localStorage.setItem('refresh', loginData.refresh);
        onLogin();
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-[#0B141A] to-[#1F2C34]">
      {/* Top bar */}
      <div className="p-4 flex-shrink-0">
        <button
          className="text-gray-400 hover:text-[#25D366] transition-colors duration-300 p-2"
          onClick={() => setIsLogin(true)}
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      {/* Scrollable content */}
      <ScrollArea className="flex-1 min-h-0 overflow-auto bg-[#0B141A]">
        <div className="flex flex-col items-center px-6 pb-8 pt-4">
          {/* Profile picture for signup */}
          {!isLogin && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex flex-col items-center"
            >
              <input
                type="file"
                id="profile-picture"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="profile-picture" className="cursor-pointer">
                <Avatar className="w-24 h-24 border-2 border-[#25D366]/20 shadow-md">
                  <AvatarImage src={previewUrl} alt="Profile" />
                  <AvatarFallback className="bg-[#25D366] text-black">
                    <Upload size={32} />
                  </AvatarFallback>
                </Avatar>
              </label>
              <p className="text-xs text-gray-400 mt-2">Upload Profile Picture</p>
            </motion.div>
          )}

          {/* Login logo & heading */}
          {isLogin && (
            <>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-6"
              >
                <div className="w-20 h-20 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/50" />
              </motion.div>

              <motion.h1
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-white mb-2 text-center"
              >
                Welcome to Talkative
              </motion.h1>

              <motion.p
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-gray-400 text-sm mb-8 text-center"
              >
                Connect and communicate with ease
              </motion.p>
            </>
          )}

          {/* Form */}
          <div className="w-full max-w-sm">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Toggle login/signup */}
              <div className="flex gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-3 rounded-lg ${
                    isLogin
                      ? 'bg-[#25D366] text-black shadow-lg shadow-[#25D366]/30'
                      : 'bg-[#1F2C34] text-gray-400'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-3 rounded-lg ${
                    !isLogin
                      ? 'bg-[#25D366] text-black shadow-lg shadow-[#25D366]/30'
                      : 'bg-[#1F2C34] text-gray-400'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Username */}
              {!isLogin && (
                <div className="mb-4">
                  <Label htmlFor="username" className="text-gray-300 mb-1.5 block text-sm">
                    Username
                  </Label>
                  <Input
                    id="username"
                    autoFocus
                    type="text"
                    placeholder="Choose a username"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="bg-[#1F2C34] border-gray-700 text-white focus:border-[#25D366] h-11"
                  />
                </div>
              )}

              {/* Email */}
              <div className="mb-4">
                <Label htmlFor="email" className="text-gray-300 mb-1.5 block text-sm">
                  Email
                </Label>
                <Input
                  id="email"
                  autoFocus={isLogin}
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-[#1F2C34] border-gray-700 text-white focus:border-[#25D366] h-11"
                />
              </div>

              {/* Password */}
              <div className="mb-4">
                <Label htmlFor="password" className="text-gray-300 mb-1.5 block text-sm">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="bg-[#1F2C34] border-gray-700 text-white focus:border-[#25D366] h-11"
                />
              </div>

              {/* Confirm Password */}
              {!isLogin && (
                <div className="mb-4">
                  <Label htmlFor="confirmPassword" className="text-gray-300 mb-1.5 block text-sm">
                    Confirm Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="bg-[#1F2C34] border-gray-700 text-white focus:border-[#25D366] h-11"
                  />
                </div>
              )}

              {/* Error message */}
              {error && (
                <p className="text-[#FF6B6B] text-sm text-center mt-1">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#25D366] hover:bg-[#20BD5B] text-black transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/50 h-11"
              >
                {loading ? 'Please wait...' : isLogin ? 'Login' : 'Sign Up'}
              </Button>
            </form>

            <p className="text-xs text-gray-500 text-center mt-6">
              By continuing, you agree to our Terms of Service
            </p>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
