import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navigation } from "../components/navigation";
import { Camera, Edit } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";

export default function Profile() {
  const navigate = useNavigate();
  const [user] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
  });

  const [settings, setSettings] = useState({
    emailNotifications: true,
    twoFactorAuth: false,
    chatHistory: true
  });

  const [stats] = useState({
    totalConversations: 247,
    messagesSent: 1523,
    timeSaved: "12.5 hours",
    memberSince: "Jan 2024"
  });

  const editProfile = () => {
    alert("Profile editing functionality would be implemented here");
  };

  const logout = () => {
    navigate("/");
  };

  const deleteAccount = () => {
    if (confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      alert("Account deletion would be implemented here");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      <div className="pt-16 md:pt-16 pb-20 md:pb-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Profile Header */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="relative">
                <img 
                  src={user.avatar} 
                  alt="Profile picture" 
                  className="w-24 h-24 rounded-full object-cover"
                />
                <button 
                  className="absolute bottom-0 right-0 w-8 h-8 bg-chat-primary text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                  data-testid="button-change-avatar"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
                <p className="text-gray-600 dark:text-gray-300">{user.email}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Member since January 2024</p>
              </div>
              <Button
                onClick={editProfile}
                variant="outline"
                className="px-6 py-2 border border-chat-primary text-chat-primary rounded-xl hover:bg-chat-primary hover:text-white transition-colors"
                data-testid="button-edit-profile"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Profile Sections */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Personal Information</h2>
              <div className="space-y-4">
                <div>
                  <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</Label>
                  <Input 
                    type="text" 
                    value={user.name} 
                    readOnly 
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                    data-testid="input-full-name"
                  />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</Label>
                  <Input 
                    type="email" 
                    value={user.email} 
                    readOnly 
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</Label>
                  <Input 
                    type="tel" 
                    value={user.phone} 
                    readOnly 
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                    data-testid="input-phone"
                  />
                </div>
              </div>
            </div>

            {/* Account Settings */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Email Notifications</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Receive email updates</p>
                  </div>
                  <Switch
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => setSettings({...settings, emailNotifications: checked})}
                    data-testid="switch-email-notifications"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Extra security for your account</p>
                  </div>
                  <Switch
                    checked={settings.twoFactorAuth}
                    onCheckedChange={(checked) => setSettings({...settings, twoFactorAuth: checked})}
                    data-testid="switch-two-factor"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Chat History</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Save conversation history</p>
                  </div>
                  <Switch
                    checked={settings.chatHistory}
                    onCheckedChange={(checked) => setSettings({...settings, chatHistory: checked})}
                    data-testid="switch-chat-history"
                  />
                </div>
              </div>
            </div>

            {/* Usage Statistics */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Usage Statistics</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">Total Conversations</span>
                  <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-total-conversations">
                    {stats.totalConversations}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">Messages Sent</span>
                  <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-messages-sent">
                    {stats.messagesSent}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">Time Saved</span>
                  <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-time-saved">
                    {stats.timeSaved}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">Member Since</span>
                  <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-member-since">
                    {stats.memberSince}
                  </span>
                </div>
              </div>
            </div>

            {/* Subscription */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Subscription</h2>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-green-800 dark:text-green-200">Pro Plan</span>
                    <span className="text-sm text-green-600 dark:text-green-400">Active</span>
                  </div>
                  <p className="text-sm text-green-700 dark:text-green-300">Unlimited conversations and advanced features</p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-2">Renews on March 15, 2024</p>
                </div>
                <Button
                  variant="outline"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  data-testid="button-manage-subscription"
                >
                  Manage Subscription
                </Button>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-red-200 dark:border-red-800 p-6 mt-6">
            <h2 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-4">Danger Zone</h2>
            <div className="space-y-3">
              <Button
                onClick={deleteAccount}
                variant="destructive"
                className="w-full sm:w-auto px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                data-testid="button-delete-account"
              >
                Delete Account
              </Button>
              <Button
                onClick={logout}
                variant="outline"
                className="w-full sm:w-auto px-4 py-2 ml-0 sm:ml-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                data-testid="button-sign-out"
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
