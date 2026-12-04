
"use client";

import { useState } from "react";
import {
  UserRound,
  ShieldCheck,
  LockKeyhole,
  Bell,
  MessageCircle,
  Palette,
  HardDrive,
  CircleHelp,
  Camera,
  Save,
  Eye,
  EyeOff,
  Monitor,
  Moon,
  Sun,
  Trash2,
  Download,
  LogOut,
  Smartphone,
  ChevronRight,
  Search,
  ShieldAlert,
  Globe,
  Volume2,
  Image,
  FileText,
  Check,
} from "lucide-react";

const settingsMenu = [
  { id: "account", label: "My Account", icon: UserRound },
  { id: "privacy", label: "Privacy", icon: ShieldCheck },
  { id: "security", label: "Security", icon: LockKeyhole },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "chats", label: "Chat Settings", icon: MessageCircle },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "storage", label: "Storage & Data", icon: HardDrive },
  { id: "help", label: "Help & Support", icon: CircleHelp },
];

const initialSettings = {
  lastSeen: "everyone",
  profilePhoto: "everyone",
  about: "everyone",
  groupPrivacy: "everyone",
  onlineStatus: true,
  readReceipts: true,
  typingIndicator: true,

  messages: true,
  groups: true,
  friendRequests: true,
  sound: true,
  desktop: false,
  preview: true,

  enterToSend: true,
  messagePreview: true,
  autoDownload: false,
  emojiSuggestions: true,

  twoFactor: false,
};

function SectionTitle({ title, description }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-base-content">{title}</h2>
      <p className="mt-1 text-sm text-base-content/55">{description}</p>
    </div>
  );
}

function SettingToggle({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-base-300 last:border-0">
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-xs text-base-content/50">{description}</p>
      </div>

      <input
        type="checkbox"
        className="toggle toggle-error toggle-sm shrink-0"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </div>
  );
}

function SettingSelect({ title, description, value, onChange, options }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 border-b border-base-300 last:border-0">
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-xs text-base-content/50">{description}</p>
      </div>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="select select-bordered select-sm w-full sm:w-48 bg-base-100"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function SettingsCard({ children }) {
  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-6">
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account");
  const [settings, setSettings] = useState(initialSettings);
  const [showPassword, setShowPassword] = useState(false);
  const [theme, setTheme] = useState("light");
  const [accent, setAccent] = useState("red");
  const [saving, setSaving] = useState(false);

  const [profile, setProfile] = useState({
    name: "Nur Mahammad",
    username: "robiul",
    email: "robiul@example.com",
    phone: "",
    bio: "Hey there! I am using Chupchap.",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [notice, setNotice] = useState("");

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const updateProfile = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setNotice("");

    // এখানে পরবর্তীতে API দিয়ে MongoDB-তে Save করবে।
    await new Promise((resolve) => setTimeout(resolve, 500));

    setSaving(false);
    setNotice("Changes saved successfully!");
  };

  const activeMenu = settingsMenu.find((item) => item.id === activeTab);

  const saveButton = (
    <button
      onClick={handleSave}
      disabled={saving}
      className="btn btn-error text-white rounded-xl px-5"
    >
      <Save size={16} />
      {saving ? "Saving..." : "Save Changes"}
    </button>
  );

  return (
    <div className="min-h-screen bg-base-200/40 p-3 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-7">
        
          <h1 className="text-2xl sm:text-3xl font-bold">
            Settings
          </h1>

          <p className="text-sm text-base-content/55 mt-2">
            Manage your account, privacy and preferences.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-5">

          {/* Sidebar */}
          <aside className="bg-base-100 border border-base-300 rounded-2xl p-3 h-fit">
            <div className="px-3 py-3 mb-2">
              <p className="text-xs font-bold uppercase tracking-wider text-base-content/40">
                General Settings
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1">
              {settingsMenu.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setNotice("");
                    }}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left transition-all ${
                      active
                        ? "bg-error/10 text-error"
                        : "text-base-content/65 hover:bg-base-200"
                    }`}
                  >
                    <Icon size={19} />
                    <span className="text-xs sm:text-sm font-medium">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Content */}
          <main className="min-w-0 bg-base-100 border border-base-300 rounded-2xl p-4 sm:p-6 lg:p-7">

            {/* Content Header */}
            <div className="flex items-center gap-3 mb-7">
              <div className="size-11 rounded-xl bg-error/10 text-error flex items-center justify-center">
                {activeMenu && <activeMenu.icon size={22} />}
              </div>

              <div>
                <h2 className="text-lg font-bold">
                  {activeMenu?.label}
                </h2>
                <p className="text-xs text-base-content/50">
                  Manage your {activeMenu?.label.toLowerCase()} preferences
                </p>
              </div>
            </div>

            {/* Account */}
            {activeTab === "account" && (
              <div className="space-y-6">
                <SectionTitle
                  title="Personal Information"
                  description="Update your personal profile information."
                />

                <SettingsCard>
                  <div className="flex flex-col sm:flex-row items-center gap-5 mb-7">
                    <div className="relative">
                      <div className="size-24 rounded-full bg-error/10 text-error flex items-center justify-center text-3xl font-bold">
                        {profile.name.charAt(0).toUpperCase()}
                      </div>
                      <button
                        type="button"
                        onClick={() => setNotice("Connect your image upload API to change your photo.")}
                        className="absolute bottom-0 right-0 size-8 bg-error text-white rounded-full flex items-center justify-center border-2 border-base-100"
                      >
                        <Camera size={15} />
                      </button>
                    </div>

                    <div className="text-center sm:text-left">
                      <h3 className="font-bold">{profile.name}</h3>
                      <p className="text-sm text-base-content/50">
                        @{profile.username}
                      </p>
                      <p className="text-xs text-success mt-1">
                        Personal Account
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      ["Full Name", "name", "Your full name"],
                      ["Username", "username", "Your username"],
                      ["Email Address", "email", "Your email address"],
                      ["Phone Number", "phone", "Your phone number"],
                    ].map(([label, key, placeholder]) => (
                      <label key={key} className="form-control">
                        <span className="label-text text-sm font-semibold mb-2">
                          {label}
                        </span>
                        <input
                          value={profile[key]}
                          onChange={(e) => updateProfile(key, e.target.value)}
                          placeholder={placeholder}
                          className="input input-bordered w-full bg-base-100 focus:outline-error"
                        />
                      </label>
                    ))}
                  </div>

                  <label className="form-control mt-5">
                    <span className="label-text text-sm font-semibold mb-2">
                      About / Bio
                    </span>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => updateProfile("bio", e.target.value)}
                      className="textarea textarea-bordered w-full bg-base-100 min-h-24"
                      placeholder="Write something about yourself..."
                    />
                  </label>
                </SettingsCard>
              </div>
            )}

            {/* Privacy */}
            {activeTab === "privacy" && (
              <div className="space-y-6">
                <SectionTitle
                  title="Privacy Controls"
                  description="Control who can see your information and activity."
                />

                <SettingsCard>
                  <h3 className="font-bold mb-2">Who can see my information?</h3>

                  <SettingSelect
                    title="Last Seen"
                    description="Who can see when you were last active?"
                    value={settings.lastSeen}
                    onChange={(v) => updateSetting("lastSeen", v)}
                    options={[
                      { value: "everyone", label: "Everyone" },
                      { value: "friends", label: "Friends" },
                      { value: "nobody", label: "Nobody" },
                    ]}
                  />

                  <SettingSelect
                    title="Profile Photo"
                    description="Who can see your profile picture?"
                    value={settings.profilePhoto}
                    onChange={(v) => updateSetting("profilePhoto", v)}
                    options={[
                      { value: "everyone", label: "Everyone" },
                      { value: "friends", label: "Friends" },
                      { value: "nobody", label: "Nobody" },
                    ]}
                  />

                  <SettingSelect
                    title="About"
                    description="Who can see your bio?"
                    value={settings.about}
                    onChange={(v) => updateSetting("about", v)}
                    options={[
                      { value: "everyone", label: "Everyone" },
                      { value: "friends", label: "Friends" },
                      { value: "nobody", label: "Nobody" },
                    ]}
                  />

                  <SettingSelect
                    title="Group Invitations"
                    description="Who can add you to groups?"
                    value={settings.groupPrivacy}
                    onChange={(v) => updateSetting("groupPrivacy", v)}
                    options={[
                      { value: "everyone", label: "Everyone" },
                      { value: "friends", label: "Friends" },
                    ]}
                  />
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold mb-2">Activity & Visibility</h3>

                  <SettingToggle
                    title="Online Status"
                    description="Let others know when you are online."
                    checked={settings.onlineStatus}
                    onChange={(v) => updateSetting("onlineStatus", v)}
                  />

                  <SettingToggle
                    title="Read Receipts"
                    description="Let others know when you have read their messages."
                    checked={settings.readReceipts}
                    onChange={(v) => updateSetting("readReceipts", v)}
                  />

                  <SettingToggle
                    title="Typing Indicator"
                    description="Show when you are typing a message."
                    checked={settings.typingIndicator}
                    onChange={(v) => updateSetting("typingIndicator", v)}
                  />
                </SettingsCard>

                <SettingsCard>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-bold">Blocked Users</h3>
                      <p className="text-xs text-base-content/50 mt-1">
                        Manage people you have blocked.
                      </p>
                    </div>
                    <button
                      onClick={() => setNotice("Connect your blocked users API to manage this list.")}
                      className="btn btn-outline btn-sm rounded-xl"
                    >
                      Manage
                    </button>
                  </div>
                </SettingsCard>
              </div>
            )}

            {/* Security */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <SectionTitle
                  title="Security & Login"
                  description="Keep your Chupchap account safe and secure."
                />

                <SettingsCard>
                  <h3 className="font-bold mb-5">Change Password</h3>

                  {[
                    ["Current Password", "current"],
                    ["New Password", "newPassword"],
                    ["Confirm Password", "confirm"],
                  ].map(([label, key]) => (
                    <label key={key} className="form-control mb-4">
                      <span className="label-text font-semibold text-sm mb-2">
                        {label}
                      </span>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={passwords[key]}
                          onChange={(e) =>
                            setPasswords((prev) => ({
                              ...prev,
                              [key]: e.target.value,
                            }))
                          }
                          placeholder={`Enter ${label.toLowerCase()}`}
                          className="input input-bordered w-full pr-12 bg-base-100"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-base-content/50"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </label>
                  ))}

                  <button
                    onClick={() => setNotice("Connect your password update API to change your password.")}
                    className="btn btn-error text-white rounded-xl"
                  >
                    Update Password
                  </button>
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold mb-2">Two-Factor Authentication</h3>
                  <SettingToggle
                    title="Enable 2FA"
                    description="Add an extra layer of security to your account."
                    checked={settings.twoFactor}
                    onChange={(v) => updateSetting("twoFactor", v)}
                  />
                  <p className="text-xs text-warning mt-3">
                    A real 2FA verification flow must be connected before this setting is functional.
                  </p>
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold mb-4">Active Sessions</h3>

                  <div className="flex items-center gap-3">
                    <div className="size-11 rounded-xl bg-base-200 flex items-center justify-center">
                      <Monitor size={20} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold">Windows - Chrome</h4>
                      <p className="text-xs text-success">Current Device</p>
                    </div>
                    <span className="badge badge-success badge-sm">Active</span>
                  </div>

                  <button
                    onClick={() => setNotice("Connect your session management API to log out other devices.")}
                    className="btn btn-outline btn-error btn-sm rounded-xl mt-5"
                  >
                    <LogOut size={15} />
                    Logout Other Devices
                  </button>
                </SettingsCard>

                <SettingsCard>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-error">Delete Account</h3>
                      <p className="text-xs text-base-content/50 mt-1">
                        Permanently delete your Chupchap account and data.
                      </p>
                    </div>
                    <button
                      onClick={() => setNotice("Account deletion requires a secure backend confirmation flow.")}
                      className="btn btn-error btn-outline btn-sm rounded-xl"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </SettingsCard>
              </div>
            )}

            {/* Notifications */}
            {activeTab === "notifications" && (
              <div className="space-y-6">
                <SectionTitle
                  title="Notification Preferences"
                  description="Choose what notifications you want to receive."
                />

                <SettingsCard>
                  <h3 className="font-bold mb-2">Notifications</h3>

                  <SettingToggle
                    title="Messages"
                    description="Get notified when someone sends you a message."
                    checked={settings.messages}
                    onChange={(v) => updateSetting("messages", v)}
                  />

                  <SettingToggle
                    title="Group Messages"
                    description="Receive notifications from group chats."
                    checked={settings.groups}
                    onChange={(v) => updateSetting("groups", v)}
                  />

                  <SettingToggle
                    title="Friend Requests"
                    description="Get notified about new friend requests."
                    checked={settings.friendRequests}
                    onChange={(v) => updateSetting("friendRequests", v)}
                  />
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold mb-2">Notification Options</h3>

                  <SettingToggle
                    title="Notification Sound"
                    description="Play a sound when a new notification arrives."
                    checked={settings.sound}
                    onChange={(v) => updateSetting("sound", v)}
                  />

                  <SettingToggle
                    title="Desktop Notifications"
                    description="Show notifications on your desktop."
                    checked={settings.desktop}
                    onChange={(v) => updateSetting("desktop", v)}
                  />

                  <SettingToggle
                    title="Message Preview"
                    description="Show message content in notifications."
                    checked={settings.preview}
                    onChange={(v) => updateSetting("preview", v)}
                  />
                </SettingsCard>
              </div>
            )}

            {/* Chat */}
            {activeTab === "chats" && (
              <div className="space-y-6">
                <SectionTitle
                  title="Chat Preferences"
                  description="Customize how you send and receive messages."
                />

                <SettingsCard>
                  <h3 className="font-bold mb-2">Message Settings</h3>

                  <SettingToggle
                    title="Enter to Send"
                    description="Press Enter to send a message instead of a new line."
                    checked={settings.enterToSend}
                    onChange={(v) => updateSetting("enterToSend", v)}
                  />

                  <SettingToggle
                    title="Message Preview"
                    description="Show a preview of recent messages."
                    checked={settings.messagePreview}
                    onChange={(v) => updateSetting("messagePreview", v)}
                  />

                  <SettingToggle
                    title="Emoji Suggestions"
                    description="Show emoji suggestions while typing."
                    checked={settings.emojiSuggestions}
                    onChange={(v) => updateSetting("emojiSuggestions", v)}
                  />
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold mb-2">Media Settings</h3>

                  <SettingToggle
                    title="Auto Download Media"
                    description="Automatically download images and files."
                    checked={settings.autoDownload}
                    onChange={(v) => updateSetting("autoDownload", v)}
                  />
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold mb-4">Chat Actions</h3>
                  <button
                    onClick={() => setNotice("Connect your chat API to clear chat history.")}
                    className="flex items-center justify-between w-full text-left py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold">Clear All Chat History</p>
                      <p className="text-xs text-base-content/50 mt-1">
                        Remove your chat history.
                      </p>
                    </div>
                    <Trash2 size={18} className="text-error" />
                  </button>
                </SettingsCard>
              </div>
            )}

            {/* Appearance */}
            {activeTab === "appearance" && (
              <div className="space-y-6">
                <SectionTitle
                  title="Appearance"
                  description="Make Chupchap look the way you like."
                />

                <SettingsCard>
                  <h3 className="font-bold mb-4">Choose Theme</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: "light", label: "Light", icon: Sun },
                      { id: "dark", label: "Dark", icon: Moon },
                      { id: "system", label: "System", icon: Monitor },
                    ].map((item) => {
                      const Icon = item.icon;
                      const selected = theme === item.id;

                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setTheme(item.id);
                            if (item.id !== "system") {
                              document.documentElement.setAttribute("data-theme", item.id === "dark" ? "dark" : "light");
                            }
                            setNotice("");
                          }}
                          className={`border rounded-xl p-5 flex flex-col items-center gap-3 ${
                            selected
                              ? "border-error bg-error/5 text-error"
                              : "border-base-300 hover:bg-base-200"
                          }`}
                        >
                          <Icon size={25} />
                          <span className="text-sm font-semibold">{item.label}</span>
                          {selected && <Check size={16} />}
                        </button>
                      );
                    })}
                  </div>
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold mb-4">Accent Color</h3>

                  <div className="flex flex-wrap gap-4">
                    {[
                      { id: "red", color: "bg-red-500" },
                      { id: "blue", color: "bg-blue-500" },
                      { id: "green", color: "bg-green-500" },
                      { id: "purple", color: "bg-purple-500" },
                      { id: "orange", color: "bg-orange-500" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setAccent(item.id)}
                        className={`size-10 rounded-full ${item.color} flex items-center justify-center ${
                          accent === item.id ? "ring-2 ring-offset-2 ring-base-content" : ""
                        }`}
                        aria-label={`Choose ${item.id}`}
                      >
                        {accent === item.id && <Check size={19} className="text-white" />}
                      </button>
                    ))}
                  </div>

                  <p className="text-xs text-base-content/50 mt-4">
                    Accent color selection is currently a preview setting.
                  </p>
                </SettingsCard>
              </div>
            )}

            {/* Storage */}
            {activeTab === "storage" && (
              <div className="space-y-6">
                <SectionTitle
                  title="Storage & Data"
                  description="Manage your media, files and chat data."
                />

                <SettingsCard>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold">Storage Usage</h3>
                      <p className="text-xs text-base-content/50 mt-1">
                        Media storage overview
                      </p>
                    </div>
                    <HardDrive className="text-error" size={24} />
                  </div>

                  <div className="w-full bg-base-200 rounded-full h-3 overflow-hidden">
                    <div className="bg-error h-full w-[35%] rounded-full" />
                  </div>

                  <div className="flex justify-between mt-3 text-xs">
                    <span className="font-semibold">350 MB Used</span>
                    <span className="text-base-content/50">Storage overview</span>
                  </div>
                  <p className="text-xs text-base-content/40 mt-2">
                    Demo values. Connect your backend for actual storage usage.
                  </p>
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold mb-3">Manage Media</h3>

                  {[
                    { label: "Images", icon: Image },
                    { label: "Videos", icon: Monitor },
                    { label: "Documents", icon: FileText },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-3 py-4 border-b border-base-300 last:border-0">
                        <div className="size-10 rounded-xl bg-base-200 flex items-center justify-center">
                          <Icon size={19} />
                        </div>
                        <span className="text-sm font-semibold flex-1">{item.label}</span>
                        <button
                          onClick={() => setNotice(`Connect your media API to manage ${item.label.toLowerCase()}.`)}
                          className="text-error text-sm font-semibold"
                        >
                          Manage
                        </button>
                      </div>
                    );
                  })}
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold mb-4">Data Management</h3>

                  <button
                    onClick={() => setNotice("Connect your data export API to download your data.")}
                    className="flex items-center gap-3 w-full text-left py-3"
                  >
                    <Download className="text-error" size={19} />
                    <div className="flex-1">
                      <p className="text-sm font-semibold">Download My Data</p>
                      <p className="text-xs text-base-content/50">Export your account data.</p>
                    </div>
                    <ChevronRight size={18} />
                  </button>

                  <button
                    onClick={() => setNotice("Connect your cache management API to clear cache.")}
                    className="flex items-center gap-3 w-full text-left py-3"
                  >
                    <Trash2 className="text-error" size={19} />
                    <div className="flex-1">
                      <p className="text-sm font-semibold">Clear Cache</p>
                      <p className="text-xs text-base-content/50">Clear temporary application data.</p>
                    </div>
                    <ChevronRight size={18} />
                  </button>
                </SettingsCard>
              </div>
            )}

            {/* Help */}
            {activeTab === "help" && (
              <div className="space-y-6">
                <SectionTitle
                  title="Help & Support"
                  description="Need help? We are here for you."
                />

                <SettingsCard>
                  {[
                    { title: "Help Center", description: "Find answers to common questions.", icon: CircleHelp },
                    { title: "Contact Support", description: "Get in touch with our support team.", icon: Globe },
                    { title: "Report a Problem", description: "Tell us about a bug or issue.", icon: ShieldAlert },
                    { title: "Send Feedback", description: "Share your ideas with us.", icon: MessageCircle },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.title}
                        onClick={() => setNotice(`${item.title} will be available soon.`)}
                        className="flex items-center gap-3 w-full text-left py-4 border-b border-base-300 last:border-0 hover:text-error transition"
                      >
                        <div className="size-10 rounded-xl bg-error/10 text-error flex items-center justify-center">
                          <Icon size={20} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold">{item.title}</h3>
                          <p className="text-xs text-base-content/50 mt-1">{item.description}</p>
                        </div>
                        <ChevronRight size={18} />
                      </button>
                    );
                  })}
                </SettingsCard>

                <SettingsCard>
                  <h3 className="font-bold">About Chupchap</h3>
                  <p className="text-sm text-base-content/50 mt-2">
                    Chupchap - Stay Connected, Stay Together.
                  </p>
                  <p className="text-xs text-base-content/40 mt-3">
                    Version 1.0.0
                  </p>
                </SettingsCard>
              </div>
            )}

            {/* Feedback */}
            {notice && (
              <div className="mt-6 p-4 rounded-xl bg-error/10 text-error text-sm flex items-start justify-between gap-3">
                <span>{notice}</span>
                <button onClick={() => setNotice("")}>✕</button>
              </div>
            )}

            {/* Save */}
            <div className="mt-8 pt-6 border-t border-base-300 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-base-content/45">
                Keep your Chupchap settings up to date.
              </p>
              {saveButton}
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}
