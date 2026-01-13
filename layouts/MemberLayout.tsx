
import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useGamification } from '../contexts/GamificationContext';
import { XPBar } from '../components/gamification/XPBar';
import { Toast } from '../components/ui/Toast';
import { Home, BookOpen, Trophy, LogOut, Settings, Bell, Star, PlayCircle, Library, LayoutGrid, Award } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

const MemberLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const { xp, level, nextLevelXp, showLevelUp, toasts, removeToast } = useGamification();
  const location = useLocation();
  const navigate = useNavigate();

  const platformItems = [
    { icon: <Home size={20} />, label: 'Dashboard', path: '/app/home' },
    { icon: <Trophy size={20} />, label: 'Gamificação', path: '/app/gamification' },
  ];

  const contentItems = [
    { icon: <PlayCircle size={20} />, label: 'EvoluiPlay', path: '/app/play', badge: 'NETFLIX', color: 'text-indigo-600' },
    { icon: <Library size={20} />, label: 'Minha Biblioteca', path: '/app/my-courses', color: 'text-slate-600' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Toast Container */}
      <div className="fixed top-6 right-6 z-[200] flex flex-col gap-3">
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onClose={removeToast} />
        ))}
      </div>

      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col fixed inset-y-0 z-50 shadow-sm">
        <div className="p-8">
          <h1 className="text-2xl font-black text-indigo-600 tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-xs">E</div>
            EvoluiHub
          </h1>
        </div>

        <div className="flex-1 px-4 space-y-6 overflow-y-auto">
          {/* Main Group */}
          <div className="space-y-1">
            <p className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Navegação</p>
            {platformItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                  location.pathname === item.path 
                    ? 'bg-slate-100 text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </div>

          {/* Content Group - The 2 Student Areas */}
          <div className="space-y-1">
            <p className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Conteúdo & Estudo</p>
            {contentItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                  location.pathname === item.path 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`${location.pathname === item.path ? 'text-white' : item.color}`}>
                    {item.icon}
                  </div>
                  {item.label}
                </div>
                {item.badge && (
                  <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-black animate-pulse ${
                    location.pathname === item.path ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Settings Group */}
          <div className="space-y-1">
            <p className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Preferências</p>
            <Link
              to="/app/settings"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
                location.pathname === '/app/settings' 
                  ? 'bg-slate-100 text-slate-900' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Settings size={20} />
              Minha Conta
            </Link>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50/50">
          <div className="mb-4 flex items-center justify-between">
             <div className="flex items-center gap-2">
                <Star size={12} className="text-amber-500" fill="currentColor" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assinante PRO</span>
             </div>
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
          </div>
          <XPBar currentXp={xp} nextLevelXp={nextLevelXp} level={level} />
        </div>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={() => { logout(); navigate('/login'); }}
            className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all font-bold text-sm"
          >
            <LogOut size={20} />
            Sair
          </button>
        </div>
      </aside>

      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              {location.pathname === '/app/play' ? <PlayCircle size={14} className="text-indigo-600" /> : <Library size={14} className="text-slate-600" />}
              {location.pathname === '/app/play' ? 'EvoluiPlay / Catálogo' : location.pathname === '/app/my-courses' ? 'Biblioteca / Meus Cursos' : 'Home'}
            </div>
          </div>
          
          <div className="flex items-center gap-5">
            <button className="p-2.5 text-slate-400 hover:text-indigo-600 transition-colors bg-slate-100 rounded-xl">
              <Bell size={18} />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-slate-900 leading-none">{user?.name}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Badge variant="indigo" className="text-[8px] rounded-sm py-0">LEVEL {level}</Badge>
                </div>
              </div>
              <div className="h-10 w-10 rounded-2xl overflow-hidden shadow-md ring-2 ring-white border border-slate-100 cursor-pointer" onClick={() => navigate('/app/settings')}>
                <img src={user?.avatar} alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MemberLayout;
