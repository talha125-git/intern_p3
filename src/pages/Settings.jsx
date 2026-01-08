import { useState } from 'react';
import {
  FaRegBell,
  FaBars,
} from 'react-icons/fa';

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="min-h-screen px-3 pb-20  bg-gray-50">
      {/* Header */}
      <div className="relative bg-white rounded-b-[50px] shadow-lg overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500 rounded-full"></div>
        
        <div className="relative z-10 px-4 py-6">
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-8">
            <FaBars className="ml-7 text-xl" />
            <div className="h-8 font-bold text-xl">Settings</div>
            <span className="text-lg text-white"> <FaRegBell /> </span>
          </div>

          {/* User Info */}
          <div className="flex items-center mb-8">
            <div className="w-20 h-20 rounded-full border-2 border-orange-500 bg-gray-300 flex items-center justify-center mr-4">
              <span className="text-gray-600 text-2xl">T</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Talha</h1>
              <p className="text-gray-500">abutalhaa844@gamil.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Options */}
      <div className="px-5 mt-6 pb-10">
        <div className="bg-white rounded-xl shadow p-6 mb-4">
          <h2 className="text-xl font-bold mb-4">Account Settings</h2>
          
          <div className="space-y-4">
            {/* Profile */}
            <button className="w-full flex items-center p-3 hover:bg-gray-50 rounded-lg">
              <span className="text-orange-500 mr-4">👤</span>
              <div className="text-left flex-1">
                <p className="font-medium">Edit Profile</p>
                <p className="text-sm text-gray-500">Update your personal information</p>
              </div>
            </button>

            {/* Privacy */}
            <button className="w-full flex items-center p-3 hover:bg-gray-50 rounded-lg">
              <span className="text-orange-500 mr-4">🔒</span>
              <div className="text-left flex-1">
                <p className="font-medium">Privacy & Security</p>
                <p className="text-sm text-gray-500">Manage your privacy settings</p>
              </div>
            </button>

            {/* Notifications */}
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center">
                <span className="text-orange-500 mr-4">🔔</span>
                <div>
                  <p className="font-medium">Notifications</p>
                  <p className="text-sm text-gray-500">Push, email, SMS</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={notifications}
                  onChange={() => setNotifications(!notifications)}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              </label>
            </div>

            {/* Dark Mode */}
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center">
                <span className="text-orange-500 mr-4">🌙</span>
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-sm text-gray-500">Toggle dark theme</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={darkMode}
                  onChange={() => setDarkMode(!darkMode)}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              </label>
            </div>

            {/* Logout */}
            <button className="w-full flex items-center p-3 hover:bg-gray-50 rounded-lg text-red-500">
              <span className="mr-4">🚪</span>
              <div className="text-left flex-1">
                <p className="font-medium">Logout</p>
                <p className="text-sm">Sign out from your account</p>
              </div>
            </button>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold mb-4">App Information</h2>
          <div className="space-y-3">
            <div className="flex justify-between p-2">
              <span className="text-gray-600">Version</span>
              <span className="font-medium">1.0.0</span>
            </div>
            <div className="flex justify-between p-2">
              <span className="text-gray-600">Terms of Service</span>
              <span className="text-orange-500">→</span>
            </div>
            <div className="flex justify-between p-2">
              <span className="text-gray-600">Privacy Policy</span>
              <span className="text-orange-500">→</span>
            </div>
            <div className="flex justify-between p-2">
              <span className="text-gray-600">Contact Support</span>
              <span className="text-orange-500">→</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;