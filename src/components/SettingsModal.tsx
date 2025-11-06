import {
  ArrowRight,
  Upload,
  User,
  Edit2,
  Settings as SettingsIcon,
  ArrowLeft,
} from "lucide-react";
import * as Switch from "@radix-ui/react-switch";
import { useState, useRef, useEffect } from "react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  setUserName: (name: string) => void;
  userAvatar: string;
  setUserAvatar: (avatar: string) => void;
  onUploadBackground: (file: File) => void;
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
  showAllCharactersPanel: boolean;
  setShowAllCharactersPanel: (value: boolean) => void;
  onOpenAllCharacters: () => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  userName,
  setUserName,
  userAvatar,
  setUserAvatar,
  onUploadBackground,
  isDarkMode,
  setIsDarkMode,
  onOpenAllCharacters,
}: SettingsModalProps) {
  const [localUserName, setLocalUserName] = useState(userName);
  const [localUserAvatar, setLocalUserAvatar] = useState(userAvatar);
  const [isEditingName, setIsEditingName] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  // Sync local state with props when modal opens
  useEffect(() => {
    if (isOpen) {
      setLocalUserName(userName);
      setLocalUserAvatar(userAvatar);
      setIsEditingName(false);
    }
  }, [isOpen, userName, userAvatar]);

  if (!isOpen) return null;

  // Determine if this is first-time setup (simplified mode)
  const isFirstTimeSetup = !userName;

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadBackground(file);
    }
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
      if (!validTypes.includes(file.type)) {
        alert("Please upload a valid image file (JPEG, PNG, or WebP)");
        return;
      }

      // Validate file size (max 2MB for avatar)
      const maxSize = 2 * 1024 * 1024; // 2MB in bytes
      if (file.size > maxSize) {
        alert("Avatar file size must be less than 2MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setLocalUserAvatar(result);
      };
      reader.onerror = () => {
        alert("Failed to read the image file. Please try another file.");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveFirstTime = () => {
    // Validate name has at least 1 character
    if (localUserName.trim().length === 0) {
      alert("Please enter your name");
      return;
    }

    // Save to localStorage
    localStorage.setItem("userName", localUserName.trim());
    if (localUserAvatar) {
      try {
        localStorage.setItem("userAvatar", localUserAvatar);
      } catch (error) {
        console.error("Failed to save avatar:", error);
        alert("Failed to save avatar. The image might be too large.");
      }
    }

    // Update parent state
    setUserName(localUserName.trim());
    setUserAvatar(localUserAvatar);

    // Close modal
    onClose();
  };

  const handleSaveChanges = () => {
    // Save to localStorage
    if (localUserName.trim().length > 0) {
      localStorage.setItem("userName", localUserName.trim());
      setUserName(localUserName.trim());
    }

    if (localUserAvatar !== userAvatar) {
      try {
        localStorage.setItem("userAvatar", localUserAvatar);
        setUserAvatar(localUserAvatar);
      } catch (error) {
        console.error("Failed to save avatar:", error);
        alert("Failed to save avatar. The image might be too large.");
      }
    }

    setIsEditingName(false);
    onClose();
  };

  const handleEditAvatar = () => {
    avatarInputRef.current?.click();
  };

  const handleEditName = () => {
    setIsEditingName(true);
  };

  // Render simplified first-time setup mode
  if (isFirstTimeSetup) {
    return (
      <>
        {/* Overlay */}
        <div className="fixed inset-0 z-30" onClick={onClose} />

        {/* First-Time Setup Panel */}
        <div className="fixed bottom-24 right-4 z-40 animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-[#1a1a1a]/95 backdrop-blur-xl rounded-2xl shadow-2xl w-[340px] p-6 border border-green-700/30">
            {/* Back Button */}
            <button
              onClick={onClose}
              className="mb-4 p-2 hover:bg-neutral-900/40 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>

            {/* User Setup Section */}
            <div className="flex flex-col items-center mb-6">
              <div className="relative mb-3">
                <div className="w-[100px] h-[100px] rounded-full bg-neutral-900/80 flex items-center justify-center overflow-hidden border-2 border-green-700/40">
                  {localUserAvatar ? (
                    <img
                      src={localUserAvatar}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-12 h-12 text-green-500" strokeWidth={1.5} />
                  )}
                </div>
                {/* Edit Icon */}
                <button
                  onClick={handleEditAvatar}
                  className="absolute bottom-0 right-0 w-7 h-7 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center border-2 border-[#1a1a1a] transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5 text-white" />
                </button>
                {/* Hidden file input */}
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </div>
              <p className="text-[11px] text-gray-500 mb-4">(200 x 200)</p>

              {/* Name Input */}
              <div className="w-full">
                <label className="text-white/90 text-sm mb-2 block">Name</label>
                <input
                  type="text"
                  value={localUserName}
                  onChange={(e) => setLocalUserName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-neutral-900/80 border-2 border-green-700/40 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-green-500 transition-colors"
                />
              </div>
            </div>

            {/* Save & Activate Button */}
            <button
              onClick={handleSaveFirstTime}
              className="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-medium transition-all text-sm"
            >
              Save & Activate
            </button>
          </div>
        </div>
      </>
    );
  }

  // Render full settings mode
  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-30" onClick={onClose} />

      {/* Settings Panel */}
      <div className="fixed bottom-24 right-4 z-40 animate-in slide-in-from-bottom-4 duration-300">
        <div className="bg-[#1a1a1a]/95 backdrop-blur-xl rounded-2xl shadow-2xl w-[340px] p-6 border border-green-700/30">
          {/* User Profile Section */}
          <div className="flex flex-col items-center mb-2">
            <div className="relative mb-3">
              <div className="w-18 h-18 rounded-full bg-neutral-900/80 flex items-center justify-center overflow-hidden border-2 border-green-700/40">
                {localUserAvatar ? (
                  <img
                    src={localUserAvatar}
                    alt={localUserName || userName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-green-500" strokeWidth={1.5} />
                )}
              </div>
              {/* Edit Icon */}
              <button
                onClick={handleEditAvatar}
                className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center border-2 border-[#1a1a1a] transition-colors"
              >
                <Edit2 className="w-2.5 h-2.5 text-white" />
              </button>
              {/* Hidden file input */}
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>
            <p className="text-[11px] text-gray-500">(200 x 200)</p>

            {/* Name Display/Edit */}
            <div className="text-white flex items-center gap-2 text-lg font-medium">
              {isEditingName ? (
                <input
                  type="text"
                  value={localUserName}
                  onChange={(e) => setLocalUserName(e.target.value)}
                  onBlur={() => setIsEditingName(false)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setIsEditingName(false);
                  }}
                  autoFocus
                  className="bg-neutral-900/80 border-2 border-green-700/40 text-white px-2 py-1 rounded text-center focus:outline-none focus:border-green-500"
                />
              ) : (
                <>
                  <div>{localUserName || userName}</div>
                  <button onClick={handleEditName}>
                    <Edit2 className="w-3.5 h-3.5 hover:text-green-400 transition-colors" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* View All Characters Button */}
          <button
            onClick={onOpenAllCharacters}
            className="w-full bg-green-800/50 hover:bg-green-700/60 text-white py-3 rounded-xl transition-all mb-2 text-sm font-medium flex items-center justify-center gap-2"
          >
            View All Characters
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* App Preferences Header */}
          <h3 className="text-white font-semibold text-base mb-4 flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-green-500" />
            App Preferences
          </h3>

          {/* Settings Options */}
          <div className="space-y-4 mb-6">
            {/* Upload Background */}
            <div className="flex items-center justify-between">
              <span className="text-white/90 text-sm flex items-center gap-2">
                <Upload className="w-4 h-4 text-green-500" />
                Upload Background
              </span>
              <label className="bg-green-800/50 hover:bg-green-700/60 text-white text-xs px-4 py-2 rounded-lg cursor-pointer transition-colors">
                Choose File
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBackgroundUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Dark/Light Mode */}
            <div className="flex items-center justify-between">
              <span className="text-white/90 text-sm">Dark/Light Mode</span>
              <Switch.Root
                checked={isDarkMode}
                onCheckedChange={setIsDarkMode}
                className="w-11 h-6 bg-neutral-800 rounded-full relative border-2 border-green-700/50 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-500 transition-all cursor-pointer"
              >
                <Switch.Thumb className="block w-4 h-4 bg-white rounded-full transition-transform duration-200 translate-x-0.5 data-[state=checked]:translate-x-[22px]" />
              </Switch.Root>
            </div>

            {/* Sound Effects */}
            <div className="flex items-center justify-between">
              <span className="text-white/90 text-sm">Sound Effects</span>
              <Switch.Root
                checked={false}
                onCheckedChange={() => {}}
                className="w-11 h-6 bg-neutral-800 rounded-full relative border-2 border-green-700/50 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-500 transition-all cursor-pointer"
              >
                <Switch.Thumb className="block w-4 h-4 bg-white rounded-full transition-transform duration-200 translate-x-0.5 data-[state=checked]:translate-x-[22px]" />
              </Switch.Root>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleSaveChanges}
              className="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-medium transition-all text-sm"
            >
              Save Changes
            </button>
            <button className="w-full bg-transparent hover:bg-neutral-900/40 text-white py-3 rounded-xl font-medium transition-all text-sm border-2 border-green-700/40 hover:border-green-600/50">
              + Add New Character
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
