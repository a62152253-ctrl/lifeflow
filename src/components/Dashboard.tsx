import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../lib/firebase';
import { Card, Button, NAV_ITEMS, PageHeader, Badge, ProgressCircle, GlassCard } from './CommonUI';
import { Link } from 'react-router-dom';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  limit,
  doc
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getDashboardInsight } from '../services/geminiService';
import AIInsights from './AIInsights';
import MoodTracker from './MoodTracker';
import FocusTimer from './FocusTimer';
import { calculateStats, UserStats } from '../lib/gamification';
import { 
  CheckCircle2, 
  Plus, 
  Sparkles, 
  TrendingUp, 
  Clock,
  CloudSun,
  BrainCircuit,
  Loader2,
  ShoppingBag,
  ArrowRight,
  Zap,
  Calendar
} from 'lucide-react';

export default function Dashboard() {
  const [user] = useAuthState(auth);
  const [recentTasks, setRecentTasks] = useState<any[]>([]);
  const [shoppingItems, setShoppingItems] = useState<any[]>([]);
  const [habits, setHabits] = useState<any[]>([]);
  const [dailyPlans, setDailyPlans] = useState<any[]>([]);
  const [partnerUid, setPartnerUid] = useState<string | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);

  useEffect(() => {
    // Collect all tasks and habits to calculate stats
    const uids = [user?.uid];
    if (partnerUid) uids.push(partnerUid);

    const qAllTasks = query(collection(db, 'tasks'), where('userId', 'in', uids));
    const unsubAllTasks = onSnapshot(qAllTasks, (taskSnap) => {
      const qAllHabits = query(collection(db, 'habits'), where('userId', 'in', uids));
      const unsubAllHabits = onSnapshot(qAllHabits, (habitSnap) => {
        const tasksData = taskSnap.docs.map(d => d.data());
        const habitsData = habitSnap.docs.map(d => d.data());
        setStats(calculateStats(tasksData, habitsData));
      });
      return unsubAllHabits;
    });

    return unsubAllTasks;
  }, [user, partnerUid]);

  useEffect(() => {
    if (!user) return;
    const unsubProfile = onSnapshot(doc(db, 'userProfiles', user.uid), (snap) => {
      if (snap.exists()) setPartnerUid(snap.data().partnerUid || null);
      else setPartnerUid(null);
    });
    return unsubProfile;
  }, [user]);

  useEffect(() => {
    if (!user) return;

    const uids = [user.uid];
    if (partnerUid) uids.push(partnerUid);

    const qTasks = query(
      collection(db, 'tasks'), 
      where('userId', 'in', uids),
      where('completed', '==', false),
      limit(3)
    );
    const unsubTasks = onSnapshot(qTasks, (snap) => {
      setRecentTasks(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const qShopping = query(
      collection(db, 'shoppingItems'),
      where('addedBy', 'in', uids),
      where('checked', '==', false),
      limit(3)
    );
    const unsubShopping = onSnapshot(qShopping, (snap) => {
      setShoppingItems(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const qHabits = query(
      collection(db, 'habits'),
      where('userId', 'in', uids),
      limit(5)
    );
    const unsubHabits = onSnapshot(qHabits, (snap) => {
      setHabits(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const today = new Date().toISOString().split('T')[0];
    const qPlans = query(
      collection(db, 'plans'),
      where('userId', 'in', uids),
      where('date', '==', today),
      limit(3)
    );
    const unsubPlans = onSnapshot(qPlans, (snap) => {
      setDailyPlans(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubTasks();
      unsubShopping();
      unsubHabits();
      unsubPlans();
    };
  }, [user, partnerUid]);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Dzień dobry';
    if (hour < 18) return 'Cześć';
    return 'Dobry wieczór';
  };

  const habitProgress = habits.length > 0 
    ? Math.round((habits.filter(h => h.completedToday).length / habits.length) * 100) 
    : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-20"
    >
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
        <div className="space-y-4">
          <div className="flex items-center flex-wrap gap-2 md:gap-3">
             <Badge variant="primary" className="bg-indigo-600 text-white border-none py-1.5 px-3 md:px-4 shadow-lg shadow-indigo-500/20 text-[9px] md:text-xs">LifeFlow Central</Badge>
             <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">System online</span>
             </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-[#1d1d1f] tracking-tighter leading-tight">
            {greeting()}, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">{user?.displayName?.split(' ')[0] || 'Użytkowniku'}</span>!
          </h2>
        </div>
        
        <GlassCard className="flex items-center gap-4 py-3 px-5 md:py-4 md:px-6 md:mb-2 w-fit">
           <div className="p-3 md:p-4 bg-amber-50 text-amber-500 rounded-[1.2rem] md:rounded-[1.5rem]">
             <CloudSun size={24} className="md:w-8 md:h-8" />
           </div>
           <div>
             <p className="text-xl md:text-3xl font-black text-[#1d1d1f] tracking-tighter leading-none mb-0.5 md:mb-1">22°C</p>
             <p className="text-[8px] md:text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] whitespace-nowrap">Słonecznie • Warszawa</p>
           </div>
        </GlassCard>
      </header>

      {/* Hero Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="bg-indigo-600 text-white border-none relative overflow-hidden group p-5 md:p-7">
          <div className="absolute top-0 right-0 p-4 md:p-8 opacity-10 group-hover:scale-125 transition-transform duration-700 pointer-events-none">
            <CheckCircle2 size={80} className="md:w-32 md:h-32" />
          </div>
          <div className="relative z-10 flex flex-col h-full justify-between min-h-[100px] md:min-h-[160px]">
            <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Do zrobienia</p>
            <div>
              <h4 className="text-3xl md:text-5xl font-black tracking-tighter">{recentTasks.length}</h4>
              <p className="text-[10px] md:text-sm font-bold opacity-80 mt-1">Zadania</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-gray-100 relative overflow-hidden group p-5 md:p-7">
          <div className="relative z-10 flex flex-col h-full justify-between min-h-[100px] md:min-h-[160px]">
            <div className="flex justify-between items-start">
              <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Nawyki</p>
              <ProgressCircle progress={habitProgress} size={32} strokeWidth={4} color="#10b981">
                <span className="text-[8px] font-black text-emerald-600 leading-none">{habitProgress}%</span>
              </ProgressCircle>
            </div>
            <div>
              <h4 className="text-3xl md:text-5xl font-black tracking-tighter text-[#1d1d1f] uppercase">{habits.filter(h => h.completedToday).length}/{habits.length}</h4>
              <p className="text-[10px] md:text-sm font-bold text-gray-400 mt-1 uppercase tracking-tighter">Ukończone</p>
            </div>
          </div>
        </Card>

        <Card className="bg-white border-gray-100 relative overflow-hidden group p-5 md:p-7">
           <div className="relative z-10 flex flex-col h-full justify-between min-h-[100px] md:min-h-[160px]">
            <div className="flex justify-between items-start">
              <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Zakupy</p>
              <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                 <ShoppingBag size={16} />
              </div>
            </div>
            <div>
              <h4 className="text-3xl md:text-5xl font-black tracking-tighter text-[#1d1d1f]">{shoppingItems.length}</h4>
              <p className="text-[10px] md:text-sm font-bold text-gray-400 mt-1 uppercase tracking-tighter">W koszyku</p>
            </div>
          </div>
        </Card>

        <Card className="bg-[#1d1d1f] text-white border-none relative overflow-hidden group p-5 md:p-7">
          <div className="relative z-10 flex flex-col h-full justify-between min-h-[100px] md:min-h-[160px]">
            <div className="flex justify-between items-start">
              <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Plan</p>
              <div className="p-2 bg-white/10 text-white rounded-xl">
                 <Calendar size={16} />
              </div>
            </div>
            <div>
              <h4 className="text-3xl md:text-5xl font-black tracking-tighter">{dailyPlans.length}</h4>
              <p className="text-[10px] md:text-sm font-bold text-white/40 mt-1 uppercase tracking-tighter">Dziś</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        <div className="lg:col-span-2 space-y-8 md:space-y-12">
          {/* AI Insights & Gamification */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <AIInsights tasks={recentTasks} habits={habits} user={user} />
             <Card className="bg-white border-indigo-100 flex flex-col justify-between p-7 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                   <TrendingUp size={120} />
                </div>
                <div className="relative z-10">
                   <div className="flex items-center justify-between mb-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Poziom LifeFlow</p>
                      <Badge variant="primary">Level {stats?.level || 1}</Badge>
                   </div>
                   <h4 className="text-3xl font-black text-gray-900 mb-2">{stats?.xp || 0} / {stats?.xpToNextLevel || 1000} XP</h4>
                   <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-6">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(stats?.xp || 0) / 10}%` }}
                        className="h-full bg-indigo-600"
                      />
                   </div>
                   <div className="flex flex-wrap gap-2">
                     {stats?.badges.slice(0, 3).map(badge => (
                       <Badge key={badge} variant="secondary" className="text-[8px]">{badge}</Badge>
                     ))}
                   </div>
                </div>
             </Card>
          </div>

          <section className="space-y-6">
            <div className="flex items-center justify-between px-2">
               <h3 className="text-xl md:text-2xl font-black text-[#1d1d1f] tracking-tighter leading-none flex items-center gap-3">
                 Dzisiejsze Priorytety
                 {recentTasks.length > 0 && <span className="text-[10px] font-black bg-gray-100 text-gray-400 px-2 py-1 rounded-full uppercase tracking-widest">{recentTasks.length}</span>}
               </h3>
               <Link to="/tasks">
                 <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest">Wszystkie</Button>
               </Link>
            </div>
            
            <div className="grid gap-3 md:gap-4">
              {recentTasks.length > 0 ? recentTasks.map((task, idx) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.1 }}
                >
                  <Link to="/tasks">
                    <div className="bg-white p-5 md:p-7 rounded-[2rem] md:rounded-[2.5rem] flex items-center shadow-sm border border-gray-50 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all group overflow-hidden">
                      <div className="w-10 h-10 rounded-2xl md:rounded-full border-2 border-gray-100 group-hover:border-indigo-600 flex items-center justify-center mr-4 md:mr-6 transition-all shrink-0">
                         <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-indigo-600 rounded-full opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-lg md:text-xl font-extrabold text-[#1d1d1f] tracking-tight truncate group-hover:text-indigo-600 transition-colors uppercase">{task.title}</p>
                        <div className="flex items-center gap-3 mt-1 underline-offset-4">
                           <Badge variant="primary" className="text-[8px] md:text-[9px] bg-gray-50 text-gray-400 border-none px-2 py-0.5">Dziś</Badge>
                           {task.priority === 'high' && <span className="text-[8px] md:text-[9px] font-black text-rose-500 uppercase tracking-widest animate-pulse">Pilne</span>}
                        </div>
                      </div>
                      <ArrowRight size={18} className="text-gray-200 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all md:w-5 md:h-5" />
                    </div>
                  </Link>
                </motion.div>
              )) : (
                <div className="bg-white rounded-[2.5rem] md:rounded-[3rem] p-12 md:p-16 text-center border-2 border-dashed border-gray-100 flex flex-col items-center">
                   <div className="w-16 h-16 md:w-20 md:h-20 bg-indigo-50 text-indigo-200 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center mb-6">
                      <Zap size={32} className="md:w-10 md:h-10 fill-current" />
                   </div>
                   <h4 className="text-xl md:text-2xl font-black text-[#1d1d1f] tracking-tight">Gotowe na wyzwania?</h4>
                   <p className="text-sm text-gray-400 mt-2 max-w-[240px] mx-auto font-medium">Nie masz żadnych zadań na dziś. Dodaj coś, aby zacząć działać!</p>
                   <Link to="/tasks" className="mt-8">
                      <Button variant="secondary" className="px-8 py-4 text-xs">Dodaj zadanie</Button>
                   </Link>
                </div>
              )}
            </div>
          </section>

          {/* Quick Shortcuts */}
          <section className="space-y-6">
            <h3 className="text-xl md:text-2xl font-black text-[#1d1d1f] tracking-tighter px-2">Szybki Dostęp</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {NAV_ITEMS.slice(1, 5).map((item, idx) => (
                 <Link key={item.id} to={item.path} className="group">
                    <div className="bg-white p-5 md:p-6 rounded-[2rem] md:rounded-[2.5rem] flex flex-col items-center justify-center text-center shadow-sm border border-gray-50 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all relative overflow-hidden aspect-[4/3] md:aspect-square">
                       <div className="absolute inset-x-0 bottom-0 h-1 md:h-auto md:inset-0 bg-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 hidden md:block" />
                       <div className="p-4 md:p-5 bg-indigo-50 text-indigo-600 rounded-xl md:rounded-2xl mb-2 md:mb-4 group-hover:bg-white md:group-hover:bg-white/20 group-hover:text-indigo-600 md:group-hover:text-white transition-all relative z-10">
                         <item.icon size={22} className="md:w-7 md:h-7" />
                       </div>
                       <span className="text-[8px] md:text-[10px] font-black text-gray-500 tracking-[0.2em] uppercase group-hover:text-[#1d1d1f] md:group-hover:text-white transition-all relative z-10">{item.label}</span>
                    </div>
                 </Link>
               ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8 md:space-y-12">
          <FocusTimer />
          
          <MoodTracker />

          {/* Connected Partner */}
          <section className="space-y-6">
             <h3 className="text-2xl font-black text-[#1d1d1f] tracking-tighter px-2">Twin Flow</h3>
             <Card className="bg-gradient-to-br from-gray-50 to-white border-gray-100 p-8 flex items-center gap-5 group relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-125 transition-transform duration-700">
                   <Zap size={100} />
                </div>
                {partnerUid ? (
                  <>
                    <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-600 flex items-center justify-center text-white text-2xl font-black shadow-xl shadow-indigo-100">
                      JS
                    </div>
                    <div>
                      <p className="text-xl font-black text-[#1d1d1f] tracking-tight leading-none mb-1">Połączono</p>
                      <p className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Aktywny teraz</p>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center text-center w-full py-4">
                    <p className="text-sm font-bold text-gray-400 mb-4 px-4">Zaproś kogoś bliskiego do wspólnej synchronizacji LifeFlow!</p>
                    <Link to="/settings">
                       <Button variant="secondary" className="w-full">Zaproś kogoś</Button>
                    </Link>
                  </div>
                )}
             </Card>
          </section>
        </aside>
      </div>
    </motion.div>
  );
}
