import React, { useState } from 'react';
import { Smile, Frown, Meh, SmilePlus, Angry, Heart, Sparkles, MessageSquare } from 'lucide-react';
import { Card, Button, Badge } from './CommonUI';
import { motion } from 'motion/react';
import { hapticFeedback } from '../lib/utils';

const MOODS = [
  { id: 'great', icon: SmilePlus, color: 'text-emerald-500', bg: 'bg-emerald-50', label: 'Świetnie' },
  { id: 'good', icon: Smile, color: 'text-indigo-500', bg: 'bg-indigo-50', label: 'Dobrze' },
  { id: 'okay', icon: Meh, color: 'text-amber-500', bg: 'bg-amber-50', label: 'Tak sobie' },
  { id: 'bad', icon: Frown, color: 'text-rose-500', bg: 'bg-rose-50', label: 'Słabo' },
  { id: 'angry', icon: Angry, color: 'text-orange-600', bg: 'bg-orange-50', label: 'Złość' },
];

export default function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [history, setHistory] = useState<any[]>([
    { id: 1, mood: 'great', note: 'Bardzo udany dzień!', date: 'Dziś, 08:30' },
    { id: 2, mood: 'good', note: 'Praca idzie do przodu.', date: 'Wczoraj, 18:20' }
  ]);

  const saveMood = () => {
    if (!selectedMood) return;
    hapticFeedback('medium');
    setHistory([{
      id: Date.now(),
      mood: selectedMood,
      note: note,
      date: 'Dziś, teraz'
    }, ...history]);
    setSelectedMood(null);
    setNote('');
  };

  return (
    <Card className="h-full flex flex-col">
       <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                <Heart size={20} fill="currentColor" />
             </div>
             <h3 className="text-xl font-black tracking-tight">Jak się dziś czujesz?</h3>
          </div>
          <Badge variant="secondary">Dziennik emocji</Badge>
       </div>

       <div className="grid grid-cols-5 gap-3 mb-8">
          {MOODS.map(mood => {
            const isActive = selectedMood === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => { hapticFeedback('light'); setSelectedMood(mood.id); }}
                className={cn(
                  "flex flex-col items-center gap-2 p-4 rounded-3xl transition-all border",
                  isActive ? `${mood.bg} ${mood.color} border-current shadow-lg scale-110` : "bg-white border-gray-50 text-gray-400 grayscale hover:grayscale-0 hover:border-indigo-100"
                )}
              >
                <mood.icon size={24} fill={isActive ? "currentColor" : "none"} />
                <span className="text-[9px] font-black uppercase tracking-widest">{mood.label}</span>
              </button>
            );
          })}
       </div>

       {selectedMood && (
         <motion.div 
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           className="space-y-4 mb-8"
         >
            <div className="relative">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Napisz kilka słów o swoim nastroju..."
                className="w-full bg-gray-50 border-none rounded-[1.5rem] p-5 text-sm focus:ring-2 focus:ring-indigo-100 transition-all resize-none h-24"
              />
              <MessageSquare size={16} className="absolute right-5 bottom-5 text-gray-300" />
            </div>
            <Button onClick={saveMood} className="w-full h-14 rounded-2xl">Zapisz nastrój</Button>
         </motion.div>
       )}

       <div className="flex-1 space-y-4 overflow-y-auto pr-2">
          <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest px-2 mb-2">Ostatnie wpisy</p>
          {history.map(item => {
            const mood = MOODS.find(m => m.id === item.mood);
            if (!mood) return null;
            return (
              <div key={item.id} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors group">
                 <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", mood.bg, mood.color)}>
                    <mood.icon size={18} fill="currentColor" />
                 </div>
                 <div className="flex-1">
                    <div className="flex justify-between items-start">
                       <p className="text-sm font-bold text-gray-800">{mood.label}</p>
                       <span className="text-[10px] font-medium text-gray-400">{item.date}</span>
                    </div>
                    {item.note && <p className="text-xs text-gray-500 mt-1 line-clamp-1 group-hover:line-clamp-none transition-all">{item.note}</p>}
                 </div>
              </div>
            );
          })}
       </div>

       <div className="mt-8 pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
             <Sparkles size={14} />
             <span className="text-[10px] font-black uppercase tracking-widest">Więcej statystyk wkrótce</span>
          </div>
          <button className="text-indigo-600 font-bold text-xs hover:underline">Pełna historia</button>
       </div>
    </Card>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
