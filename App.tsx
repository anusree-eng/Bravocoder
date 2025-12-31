
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  AppScreen, Language, Level, UserStats, 
  MonsterProps 
} from './types';
import { LANGUAGES, LEVELS, MOCK_LEADERBOARD, MOTIVATIONAL_QUOTES } from './constants';
import { getAITutorFeedback } from './services/geminiService';
import { Monster } from './components/Monster';
import { Certificate } from './components/Certificate';
import { 
  Trophy, Star, Lock, Unlock, Play, ChevronLeft, 
  Terminal, User, Shield, Info, Lightbulb, RefreshCcw, 
  CheckCircle2, XCircle, LogOut, Award, BarChart3, Moon, Sun, Flame, Quote
} from 'lucide-react';

const App: React.FC = () => {
  // State
  const [screen, setScreen] = useState<AppScreen>(AppScreen.Splash);
  const [user, setUser] = useState<{ name: string; pass: string }>({ name: '', pass: '' });
  const [stats, setStats] = useState<UserStats>({
    xp: 0,
    completedLevels: {
      python: [], javascript: [], c: [], cpp: [], java: [], 
      html: [], css: [], php: [], sql: [], r: []
    },
    badges: []
  });
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [userCode, setUserCode] = useState('');
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [monster, setMonster] = useState<MonsterProps['type'] | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [isDoorOpening, setIsDoorOpening] = useState(false);
  const [currentQuote, setCurrentQuote] = useState('');

  // Audio simulation
  const playSound = (type: 'click' | 'success' | 'fail' | 'level') => {
    console.log(`Sound triggered: ${type}`);
  };

  // Persist Stats
  useEffect(() => {
    const saved = localStorage.getItem('bravocoder_stats');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setStats(parsed);
      } catch (e) {
        console.error("Failed to parse stats", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('bravocoder_stats', JSON.stringify(stats));
  }, [stats]);

  // Screen Transitions
  useEffect(() => {
    if (screen === AppScreen.Splash) {
      const timer = setTimeout(() => setScreen(AppScreen.Login), 3000);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  // Action Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (user.name) {
      playSound('click');
      setScreen(AppScreen.LanguageSelection);
    }
  };

  const selectLanguage = (lang: Language) => {
    playSound('click');
    setSelectedLanguage(lang);
    setScreen(AppScreen.Dashboard);
  };

  const startLevel = (level: Level) => {
    playSound('click');
    setCurrentLevel(level);
    setUserCode(level.startingCode);
    setAiFeedback(null);
    setMonster(null);
    setScreen(AppScreen.Level);
  };

  const checkLevelCompletion = async () => {
    if (!currentLevel || !selectedLanguage) return;

    // Enhanced mock validation
    const normalizedTarget = currentLevel.targetOutput.trim();
    // In this mock, we just check if the code contains the target string
    const isCorrect = userCode.includes(normalizedTarget);

    if (isCorrect) {
      playSound('level');
      setMonster(null);
      setAiFeedback(null);
      
      const isFirstTime = !stats.completedLevels[selectedLanguage].includes(currentLevel.id);
      
      if (isFirstTime) {
        setStats(prev => {
          const newLevels = { ...prev.completedLevels };
          newLevels[selectedLanguage] = [...newLevels[selectedLanguage], currentLevel.id];
          return {
            ...prev,
            xp: prev.xp + 100,
            completedLevels: newLevels
          };
        });
      }

      // Pick random quote
      const quote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
      setCurrentQuote(quote);

      // Trigger door opening sequence
      setIsDoorOpening(true);
      
      // After animation sequence
      setTimeout(() => {
        setIsDoorOpening(false);
        const allLevels = LEVELS[selectedLanguage];
        const completedCount = stats.completedLevels[selectedLanguage].length + (isFirstTime ? 1 : 0);
        
        if (completedCount >= allLevels.length) {
          setShowCertificate(true);
        } else {
          setScreen(AppScreen.Dashboard);
        }
      }, 3000); // Wait for the user to see quote and animation

    } else {
      playSound('fail');
      // Determine error type
      const errorType = (userCode.includes('for') || userCode.includes('while')) ? 'loop' : 
                        (userCode.includes('if') || userCode.includes('==')) ? 'logic' : 'syntax';
      setMonster(errorType);
      
      setAiFeedback("Analyzing your spell... 🧙‍♂️");
      const feedback = await getAITutorFeedback(
        selectedLanguage, 
        currentLevel.title, 
        currentLevel.instruction, 
        userCode, 
        "Output discrepancy detected."
      );
      setAiFeedback(feedback);
    }
  };

  const ProgressBar = ({ xp }: { xp: number }) => (
    <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full glass shadow-inner">
      <Star className="text-yellow-400 fill-yellow-400 w-5 h-5 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
      <span className="font-bungee text-sm tracking-widest">{xp} XP</span>
    </div>
  );

  const Badge = ({ name, icon }: { name: string; icon: string }) => (
    <div className="group relative flex flex-col items-center p-3 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-400 transition-all cursor-default">
      <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">{icon}</div>
      <span className="text-[10px] uppercase font-bold text-gray-400">{name}</span>
    </div>
  );

  // Views
  if (screen === AppScreen.Splash) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-indigo-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent opacity-50"></div>
        <div className="animate-bounce">
          <Terminal className="w-24 h-24 text-indigo-400 drop-shadow-[0_0_20px_rgba(129,140,248,0.5)]" />
        </div>
        <h1 className="text-6xl font-bungee mt-8 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-white to-purple-400">
          BRAVOCODER
        </h1>
        <p className="mt-4 text-indigo-300 font-bold tracking-[0.5em] uppercase animate-pulse">
          Code With Courage
        </p>
      </div>
    );
  }

  if (screen === AppScreen.Login) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-indigo-950 p-6">
        <div className="w-full max-w-md glass p-10 rounded-3xl shadow-2xl border border-white/10 relative">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-indigo-600 p-4 rounded-2xl shadow-xl shadow-indigo-900/40">
            <User className="w-8 h-8 text-white" />
          </div>
          <div className="text-center mb-10 pt-4">
            <h2 className="text-3xl font-bungee text-white">Join the Academy</h2>
            <p className="text-indigo-300">Start your coding quest today</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase text-indigo-300 mb-2">Hero Name</label>
              <input 
                required
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-gray-600"
                placeholder="e.g. MasterCoder"
                value={user.name}
                onChange={e => setUser({...user, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-indigo-300 mb-2">Secret Code</label>
              <input 
                required
                type="password" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-gray-600"
                placeholder="••••••••"
                value={user.pass}
                onChange={e => setUser({...user, pass: e.target.value})}
              />
            </div>
            <button className="w-full bg-indigo-600 hover:bg-indigo-500 py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-900/50 transition-all active:scale-95 flex items-center justify-center gap-2 group">
              Start Quest <Play className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (screen === AppScreen.LanguageSelection) {
    return (
      <div className="min-h-screen bg-indigo-950 p-8">
        <div className="max-w-6xl mx-auto">
          <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-bungee mb-2">Choose Your Path</h2>
              <p className="text-indigo-300">Every master was once a beginner. Select your focus.</p>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setScreen(AppScreen.Leaderboard)}
                className="flex items-center gap-2 bg-indigo-600/20 hover:bg-indigo-600/40 px-6 py-2 rounded-full border border-indigo-500/30 transition-all"
              >
                <Trophy className="w-5 h-5 text-yellow-500" />
                <span className="font-bold">Hall of Fame</span>
              </button>
              <ProgressBar xp={stats.xp} />
            </div>
          </header>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {LANGUAGES.map(lang => (
              <button
                key={lang.id}
                onClick={() => selectLanguage(lang.id)}
                className="group relative flex flex-col items-center justify-center aspect-square rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-400 hover:bg-white/10 transition-all p-6 active:scale-95 shadow-xl"
              >
                <div className={`w-16 h-16 rounded-2xl ${lang.color} flex items-center justify-center text-2xl font-black mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  {lang.icon}
                </div>
                <span className="font-bold text-lg">{lang.name}</span>
                <div className="mt-3 flex gap-1.5">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`w-2 h-2 rounded-full ${stats.completedLevels[lang.id].length >= i ? 'bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.5)]' : 'bg-white/10'}`}></div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (screen === AppScreen.Dashboard && selectedLanguage) {
    const langData = LANGUAGES.find(l => l.id === selectedLanguage);
    const levels = LEVELS[selectedLanguage];

    return (
      <div className="min-h-screen bg-indigo-950 p-6">
        <div className="max-w-5xl mx-auto">
          <nav className="flex items-center justify-between mb-8">
            <button 
              onClick={() => setScreen(AppScreen.LanguageSelection)}
              className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors flex items-center gap-2 pr-5"
            >
              <ChevronLeft className="w-6 h-6" /> <span className="text-sm font-bold">Back</span>
            </button>
            <div className="flex gap-4">
              <ProgressBar xp={stats.xp} />
            </div>
          </nav>

          <header className="mb-12 text-center">
            <div className="relative inline-block mb-6">
              <div className={`inline-flex items-center justify-center w-24 h-24 rounded-3xl ${langData?.color} text-5xl shadow-2xl`}>
                {langData?.icon}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-indigo-600 p-2 rounded-lg border-2 border-indigo-950">
                <Flame className="w-6 h-6 text-orange-400" />
              </div>
            </div>
            <h2 className="text-4xl font-bungee mb-2">{langData?.name} Journey</h2>
            <p className="text-indigo-400 font-bold uppercase tracking-widest text-sm mb-6">Master the craft</p>
            <div className="flex justify-center gap-3">
              <Badge name="Early Bird" icon="🐣" />
              <Badge name="Syntax Starter" icon="🛡️" />
              {stats.xp >= 400 && <Badge name="Novice" icon="🗡️" />}
              {stats.xp >= 1000 && <Badge name="Wizard" icon="🧙‍♂️" />}
            </div>
          </header>

          <div className="space-y-4">
            {levels.map((lvl, index) => {
              const isCompleted = stats.completedLevels[selectedLanguage].includes(lvl.id);
              const isUnlocked = index === 0 || stats.completedLevels[selectedLanguage].includes(levels[index - 1].id);

              return (
                <button
                  key={lvl.id}
                  disabled={!isUnlocked}
                  onClick={() => startLevel(lvl)}
                  className={`w-full group flex items-center p-6 rounded-2xl transition-all border-2 ${
                    isCompleted 
                      ? 'bg-indigo-500/10 border-indigo-500/50 shadow-indigo-950' 
                      : isUnlocked 
                        ? 'bg-white/5 border-white/10 hover:border-indigo-400 hover:bg-white/10 shadow-lg' 
                        : 'bg-black/20 border-white/5 opacity-50 grayscale cursor-not-allowed'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mr-6 transition-all ${
                    isCompleted ? 'bg-indigo-500 shadow-indigo-500/50' : isUnlocked ? 'bg-indigo-600 shadow-indigo-900/40 group-hover:scale-110' : 'bg-transparent border border-white/10'
                  } shadow-lg`}>
                    {isCompleted ? <CheckCircle2 className="w-8 h-8" /> : isUnlocked ? <Play fill="currentColor" className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
                  </div>
                  <div className="text-left flex-1">
                    <span className="text-xs font-bold uppercase text-indigo-400">QUEST {lvl.id}</span>
                    <h4 className="text-xl font-bold">{lvl.title}</h4>
                    <p className="text-sm text-gray-400">{lvl.description}</p>
                  </div>
                  {isUnlocked && !isCompleted && (
                    <div className="hidden md:block text-xs font-bold bg-indigo-600 px-4 py-2 rounded-full animate-pulse shadow-lg">
                      OPEN GATE
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (screen === AppScreen.Level && currentLevel && selectedLanguage) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col relative overflow-hidden">
        {/* Door Opening Animation Overlay */}
        {isDoorOpening && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
            {/* Split Doors */}
            <div className="absolute inset-y-0 left-0 w-1/2 bg-indigo-700 door-left-open flex flex-col items-end justify-center pr-10 border-r-4 border-indigo-900">
               <div className="w-20 h-40 bg-indigo-900 rounded-l-full"></div>
            </div>
            <div className="absolute inset-y-0 right-0 w-1/2 bg-indigo-700 door-right-open flex flex-col items-start justify-center pl-10 border-l-4 border-indigo-900">
               <div className="w-20 h-40 bg-indigo-900 rounded-r-full"></div>
            </div>
            
            <div className="relative z-[110] text-center level-complete-bounce p-10 max-w-xl">
               <div className="bg-indigo-950 p-10 rounded-3xl border-4 border-indigo-400 shadow-2xl">
                  <h2 className="text-5xl font-bungee text-white mb-6 flex flex-col items-center">
                    <Trophy className="w-16 h-16 text-yellow-400 mb-4 animate-bounce" />
                    LEVEL UP!
                  </h2>
                  <div className="mb-8">
                     <p className="text-indigo-200 text-lg italic flex items-start gap-3">
                        <Quote className="w-10 h-10 text-indigo-500 opacity-50 shrink-0" />
                        "{currentQuote}"
                     </p>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-yellow-400 font-bungee text-2xl">
                    +100 XP <Star className="fill-yellow-400" />
                  </div>
               </div>
            </div>
          </div>
        )}

        <header className="p-4 bg-slate-950 border-b border-white/5 flex items-center justify-between z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setScreen(AppScreen.Dashboard)} className="hover:text-indigo-400 transition-colors p-2 rounded-full hover:bg-white/5">
              <ChevronLeft />
            </button>
            <h2 className="font-bungee text-xl truncate max-w-[200px] md:max-w-none">{currentLevel.title}</h2>
          </div>
          <ProgressBar xp={stats.xp} />
        </header>

        <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Left: Theory and Instructions */}
          <div className="w-full lg:w-1/3 p-6 overflow-y-auto bg-slate-900 border-r border-white/5 scrollbar-thin scrollbar-thumb-indigo-600">
            <section className="mb-8">
              <h3 className="flex items-center gap-2 text-indigo-400 font-bold uppercase text-sm mb-4">
                <Info size={16} /> Knowledge Base
              </h3>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 leading-relaxed text-indigo-50 italic shadow-inner">
                {currentLevel.theory}
              </div>
            </section>

            <section className="mb-8">
              <h3 className="flex items-center gap-2 text-indigo-400 font-bold uppercase text-sm mb-4">
                <Shield size={16} /> Mission Briefing
              </h3>
              <div className="bg-indigo-600/10 p-6 rounded-2xl border border-indigo-500/30 shadow-indigo-900/20">
                <p className="font-bold text-lg">{currentLevel.instruction}</p>
              </div>
            </section>

            {aiFeedback && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="flex items-center gap-2 text-emerald-400 font-bold uppercase text-sm mb-4">
                  <Lightbulb size={16} /> Sensei's Whisper
                </h3>
                <div className="bg-emerald-500/10 p-5 rounded-2xl border border-emerald-500/30 flex gap-4 items-start shadow-xl">
                   <div className="text-4xl">🦊</div>
                   <p className="text-sm italic text-emerald-100 leading-relaxed">{aiFeedback}</p>
                </div>
              </section>
            )}
          </div>

          {/* Right: Coding Environment */}
          <div className="flex-1 flex flex-col bg-slate-950 relative">
            <div className="p-4 bg-slate-900/50 border-b border-white/5 flex justify-between items-center">
              <span className="flex items-center gap-2 text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em]">
                <Terminal size={14} className="text-indigo-500" /> magic-box.sh
              </span>
              <button onClick={() => setUserCode(currentLevel.startingCode)} className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors bg-white/5 px-3 py-1 rounded-full">
                <RefreshCcw size={12} /> Reboot Level
              </button>
            </div>
            
            <div className="flex-1 p-0 relative group">
              <textarea
                value={userCode}
                onChange={e => setUserCode(e.target.value)}
                spellCheck={false}
                className="w-full h-full bg-transparent p-8 font-mono text-xl outline-none resize-none text-indigo-300 placeholder:opacity-20 scrollbar-none"
                placeholder="// Start writing your runes here..."
              />
              
              {/* Line Numbers Mock */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-slate-950/50 border-r border-white/5 flex flex-col items-center pt-8 pointer-events-none">
                 {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => <span key={n} className="text-[10px] text-gray-700 font-mono mb-1.5">{n}</span>)}
              </div>

              {monster && (
                <div className="absolute right-12 bottom-12 animate-bounce z-20">
                  <Monster type={monster} />
                </div>
              )}
            </div>

            <div className="p-8 bg-slate-900 border-t border-white/5 flex flex-col md:flex-row gap-8 shadow-[0_-10px_20px_rgba(0,0,0,0.3)]">
              <div className="flex-1">
                <h4 className="text-[10px] font-bold uppercase text-gray-500 mb-3 tracking-widest">Rune Prediction (Target)</h4>
                <div className="bg-black/40 p-4 rounded-xl font-mono text-emerald-400 text-sm border border-emerald-500/20 shadow-inner">
                  {currentLevel.targetOutput}
                </div>
              </div>
              <div className="flex items-center justify-center">
                <button 
                  onClick={checkLevelCompletion}
                  className="w-full md:w-64 py-5 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-bungee text-xl shadow-xl shadow-indigo-900/50 transition-all active:scale-95 flex items-center justify-center gap-4 group"
                >
                  <Play fill="currentColor" className="w-6 h-6 group-hover:scale-125 transition-transform" /> RUN MAGIC
                </button>
              </div>
            </div>
          </div>
        </main>
        
        {showCertificate && (
          <Certificate 
            userName={user.name} 
            languageName={LANGUAGES.find(l => l.id === selectedLanguage)?.name || ''} 
            onClose={() => { setShowCertificate(false); setScreen(AppScreen.Dashboard); }} 
          />
        )}
      </div>
    );
  }

  if (screen === AppScreen.Leaderboard) {
    const sortedLeaderboard = [...MOCK_LEADERBOARD, { name: user.name, xp: stats.xp, avatar: "👤" }].sort((a, b) => b.xp - a.xp);
    const userRank = sortedLeaderboard.findIndex(h => h.name === user.name) + 1;

    return (
      <div className="min-h-screen bg-indigo-950 p-4 md:p-8 flex items-center justify-center">
        <div className="w-full max-w-2xl glass rounded-[40px] overflow-hidden shadow-2xl border-4 border-indigo-600/30">
          <header className="p-10 bg-gradient-to-br from-indigo-600 to-indigo-800 flex justify-between items-center">
            <div>
              <h2 className="text-4xl font-bungee">Hall of Fame</h2>
              <p className="text-indigo-200 font-bold uppercase tracking-widest text-xs mt-2">The world's bravest coders</p>
            </div>
            <button onClick={() => setScreen(AppScreen.LanguageSelection)} className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:rotate-90">
              <XCircle className="w-8 h-8" />
            </button>
          </header>
          
          <div className="p-6 md:p-10">
            {/* User Highlight Card */}
            <div className="flex items-center p-6 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-3xl mb-8 border-2 border-indigo-400/50 shadow-xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-400/5 to-yellow-400/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
               <span className="w-12 font-bungee text-indigo-300 text-2xl">#{userRank}</span>
               <div className="w-16 h-16 rounded-2xl bg-indigo-500 flex items-center justify-center text-3xl mr-6 shadow-lg">👤</div>
               <div className="flex-1">
                 <h4 className="font-bungee text-xl text-white">{user.name} <span className="text-indigo-400 text-sm">(YOU)</span></h4>
                 <div className="flex items-center gap-2 mt-1">
                    <div className="h-2 w-32 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-yellow-400" style={{ width: `${Math.min(100, (stats.xp / 5000) * 100)}%` }}></div>
                    </div>
                    <p className="text-xs text-indigo-300 uppercase font-bold">{stats.xp} XP</p>
                 </div>
               </div>
               <div className="text-yellow-400 animate-pulse"><Award size={32} /></div>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-indigo-600">
              {sortedLeaderboard.map((hero, i) => (
                <div key={i} className={`flex items-center p-5 ${hero.name === user.name ? 'hidden' : 'hover:bg-white/5'} rounded-2xl transition-all border border-white/5`}>
                   <span className={`w-10 font-bungee text-lg ${i < 3 ? 'text-yellow-500' : 'text-gray-500'}`}>#{i + 1}</span>
                   <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl mr-5 shadow-inner">{hero.avatar}</div>
                   <div className="flex-1">
                     <h4 className="font-bold text-lg">{hero.name}</h4>
                     <p className="text-xs text-gray-500 uppercase font-black tracking-widest">{hero.xp} XP</p>
                   </div>
                   {i === 0 && <Trophy className="text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" size={24} />}
                   {i === 1 && <Star className="text-gray-400" size={20} />}
                   {i === 2 && <Star className="text-amber-700" size={20} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default App;
