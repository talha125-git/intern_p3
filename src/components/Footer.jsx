import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FaThLarge,
  FaHistory,
  FaWrench,
  FaBriefcase,
  FaDollarSign,
  FaPlusCircle,
  FaCog
} from 'react-icons/fa';

function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('dashboard');

  const navItems = [
    { 
      id: 'dashboard', 
      path: '/', 
      label: 'Dashboard',
      icon: FaThLarge
    },
    { 
      id: 'history', 
      path: '/history', 
      label: 'History',
      icon: FaHistory
    },
    { 
      id: 'services', 
      path: '/services', 
      label: 'Services',
      icon: FaWrench
    },
    { 
      id: 'jobs', 
      path: '/jobs', 
      label: 'Jobs',
      icon: FaBriefcase
    },
    { 
      id: 'spendings', 
      path: '/spendings', 
      label: 'Spendings',
      icon: FaDollarSign
    },
    { 
      id: 'post-a-job', 
      path: '/post-a-job', 
      label: 'Post',
      icon: FaPlusCircle
    },
    { 
      id: 'settings', 
      path: '/settings', 
      label: 'Settings',
      icon: FaCog
    },
  ];

  useEffect(() => {
    const path = location.pathname;
    const currentItem = navItems.find(item => item.path === path);
    if (currentItem) {
      setActiveTab(currentItem.id);
    }
  }, [location.pathname]);

  const handleNavigation = (item) => {
    setActiveTab(item.id);
    navigate(item.path);
  };

  return (
    // 
    <div className="fixed bottom-0 left-0 right-0  bg-white border-t border-gray-200 shadow-lg py-3 z-40">
      <div className="grid grid-cols-7 gap-1 px-2">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="flex justify-center">
              {item.id === 'jobs' ? (
                <div className="flex flex-col items-center -mt-8">
                  <button 
                    onClick={() => handleNavigation(item)}
                    className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-gray-50 hover:bg-orange-600 transition-colors"
                  >
                    <Icon className="text-xl" />
                  </button>
                  <span className="text-xs mt-1 text-gray-500">{item.label}</span>
                </div>
              ) : (
                <button
                  onClick={() => handleNavigation(item)}
                  className="flex flex-col items-center w-full"
                >
                  <Icon 
                    className={`text-xl ${activeTab === item.id ? 'text-orange-500' : 'text-gray-400'}`}
                  />
                  <span className={`text-xs mt-1 ${activeTab === item.id ? 'text-orange-500 font-medium' : 'text-gray-500'}`}>
                    {item.label}
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Footer;