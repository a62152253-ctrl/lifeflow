import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Home, CheckSquare, ShoppingCart, Target, FileText, Wallet, Calendar, Coffee, Heart, Settings, Menu, X, LogOut, Bell, User as UserIcon, Sparkles } from 'lucide-react';
import { auth, logout } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useDevice } from '../context/DeviceContext';
import NotificationCenter from './NotificationCenter';

const MOBILE_NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', icon: Home, path: '/' },
  { id: 'tasks', label: 'Zadania', icon: CheckSquare, path: '/tasks' },
  { id: 'shopping', label: 'Zakupy', icon: ShoppingCart, path: '/shopping' },
  { id: 'habits', label: 'Nawyki', icon: Target, path: '/habits' },
  { id: 'notes', label: 'Notatki', icon: FileText, path: '/notes' },
  { id: 'budget', label: 'Budżet', icon: Wallet, path: '/budget' },
  { id: 'calendar', label: 'Kalendarz', icon: Calendar, path: '/calendar' },
  { id: 'meals', label: 'Posiłki', icon: Coffee, path: '/meals' },
  { id: 'mood', label: 'Nastrój', icon: Heart, path: '/mood' },
  { id: 'settings', label: 'Ustawienia', icon: Settings, path: '/settings' },
];

export default function MobileLayout() {
  const [user] = useAuthState(auth);
  const { setDeviceType } = useDevice();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Mobile Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMenu}
            className="p-2 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <Menu size={20} className="text-gray-600" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-sm">
              <Sparkles size={18} fill="currentColor" />
            </div>
            <div>
              <h1 className="text-lg font-black text-[#1d1d1f] tracking-tighter">LifeFlow</h1>
              <p className="text-[8px] font-black text-indigo-600 uppercase tracking-[0.2em]">Mobile</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl hover:bg-gray-50 transition-colors relative"
          >
            <Bell size={20} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm">
            {user?.email?.charAt(0).toUpperCase()}
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={toggleMenu}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 shadow-2xl"
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                      <Sparkles size={22} fill="currentColor" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-[#1d1d1f] tracking-tighter">LifeFlow</h2>
                      <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">Mobile UX</p>
                    </div>
                  </div>
                  <button
                    onClick={toggleMenu}
                    className="p-2 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <X size={20} className="text-gray-600" />
                  </button>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                    {user?.email?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900 truncate">{user?.email}</p>
                    <p className="text-xs text-gray-500">Premium User</p>
                  </div>
                </div>
              </div>
              
              <nav className="flex-1 overflow-y-auto p-4">
                <div className="mb-6">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3 px-1">Menu główne</p>
                  <div className="space-y-1">
                    {MOBILE_NAV_ITEMS.map((item) => (
                      <NavLink
                        key={item.id}
                        to={item.path}
                        onClick={toggleMenu}
                        className={({ isActive }) => `
                          flex items-center gap-3 px-3 py-3 rounded-2xl transition-all
                          ${isActive 
                            ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                            : 'text-gray-600 hover:bg-gray-50'
                          }
                        `}
                      >
                        <item.icon size={20} className={item.id === 'dashboard' ? 'animate-pulse' : ''} />
                        <span className="text-sm font-medium">{item.label}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
                
                <div className="border-t border-gray-100 pt-4">
                  <button
                    onClick={() => setDeviceType('desktop')}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition-all mb-2"
                  >
                    <span className="text-sm">🖥️</span>
                    <span className="text-sm font-medium">Wersja komputerowa</span>
                  </button>
                  
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-red-600 hover:bg-red-50 transition-all"
                  >
                    <LogOut size={20} />
                    <span className="text-sm font-medium">Wyloguj się</span>
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Notifications Panel */}
      <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 right-4 left-4 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 max-h-96 overflow-hidden"
          >
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900">Powiadomienia</h3>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-500 text-center py-8">Brak nowych powiadomień</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-30">
        <div className="flex items-center justify-around py-2">
          {MOBILE_NAV_ITEMS.slice(0, 5).map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `
                flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all min-w-0
                ${isActive 
                  ? 'text-indigo-600' 
                  : 'text-gray-400 hover:text-gray-600'
                }
              `}
            >
              <item.icon size={20} />
              <span className="text-[10px] font-medium truncate w-full text-center">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
