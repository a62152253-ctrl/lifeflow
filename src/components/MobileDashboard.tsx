import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckSquare, 
  ShoppingCart, 
  Target, 
  Wallet, 
  Calendar,
  Coffee,
  Heart,
  Plus,
  TrendingUp,
  Clock,
  Star,
  Zap,
  Bell,
  ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface QuickStat {
  label: string;
  value: string;
  change: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

interface QuickAction {
  label: string;
  icon: React.ElementType;
  path: string;
  color: string;
  bgColor: string;
}

export default function MobileDashboard() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const quickStats: QuickStat[] = [
    {
      label: 'Zadania dziś',
      value: '8',
      change: '+2',
      icon: CheckSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Nawyki',
      value: '5/7',
      change: '+1',
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Budżet',
      value: '₽2,340',
      change: '-12%',
      icon: Wallet,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Nastrój',
      value: '😊',
      change: 'Dobry',
      icon: Heart,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50'
    }
  ];

  const quickActions: QuickAction[] = [
    { label: 'Dodaj zadanie', icon: Plus, path: '/tasks', color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { label: 'Zakupy', icon: ShoppingCart, path: '/shopping', color: 'text-green-600', bgColor: 'bg-green-50' },
    { label: 'Notatka', icon: Plus, path: '/notes', color: 'text-purple-600', bgColor: 'bg-purple-50' },
    { label: 'Posiłek', icon: Coffee, path: '/meals', color: 'text-orange-600', bgColor: 'bg-orange-50' }
  ];

  const todayTasks = [
    { id: 1, title: 'Spotkanie z klientem', time: '09:00', priority: 'high', completed: false },
    { id: 2, title: 'Kupić prezent urodzinowy', time: '12:00', priority: 'medium', completed: true },
    { id: 3, title: 'Trening siłowy', time: '18:00', priority: 'low', completed: false },
    { id: 4, title: 'Zadzwonić do mamy', time: '20:00', priority: 'medium', completed: false }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-600';
      case 'medium': return 'bg-yellow-100 text-yellow-600';
      case 'low': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 px-6 pt-6 pb-8 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">Witaj ponownie!</h1>
            <p className="text-indigo-100 text-sm">Dziś, {new Date().toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          </div>
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Bell size={24} />
          </div>
        </div>

        {/* Date Selector */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full bg-transparent text-white placeholder-white/70 outline-none text-sm"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 -mt-4">
        <div className="grid grid-cols-2 gap-3">
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-10 h-10 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                  <stat.icon size={20} className={stat.color} />
                </div>
                <span className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-lg font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">Szybkie akcje</h2>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(action.path)}
              className={`${action.bgColor} rounded-2xl p-4 flex items-center gap-3 hover:shadow-md transition-shadow`}
            >
              <action.icon size={20} className={action.color} />
              <span className={`text-sm font-bold ${action.color}`}>{action.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Today's Tasks */}
      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-900">Dzisiejsze zadania</h2>
          <button 
            onClick={() => navigate('/tasks')}
            className="text-sm text-indigo-600 font-bold flex items-center gap-1"
          >
            Wszystkie
            <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {todayTasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-3 p-4 ${index !== todayTasks.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              <button
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                  task.completed 
                    ? 'bg-indigo-600 border-indigo-600' 
                    : 'border-gray-300 hover:border-indigo-600'
                }`}
              >
                {task.completed && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
              
              <div className="flex-1">
                <p className={`text-sm font-medium ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                  {task.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock size={12} />
                    {task.time}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority === 'high' ? 'Wysoki' : task.priority === 'medium' ? 'Średni' : 'Niski'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Progress Overview */}
      <div className="px-6 mt-6 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-3">Postępy dzisiaj</h2>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Zadania</span>
                <span className="text-sm font-bold text-indigo-600">25%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '25%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Nawyki</span>
                <span className="text-sm font-bold text-green-600">71%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '71%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Budżet</span>
                <span className="text-sm font-bold text-purple-600">88%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '88%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
