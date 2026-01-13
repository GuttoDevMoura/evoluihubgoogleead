
import React from 'react';
import { XPBar } from '../../components/gamification/XPBar';
import { PlayCircle, Library, Target, Flame, ChevronRight, Trophy, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MemberHome: React.FC = () => {
  const navigate = useNavigate();
  
  const stats = [
    { label: 'Minutos Assistidos', value: '1,240', icon: <PlayCircle className="text-indigo-600" />, color: 'bg-indigo-50' },
    { label: 'Dias de Ofensiva', value: '14', icon: <Flame className="text-orange-600" />, color: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Olá, Arthur! 👋</h2>
          <p className="text-slate-500 font-medium text-lg">O que vamos aprender hoje na sua jornada de evolução?</p>
        </div>
        <div className="w-full lg:w-96 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nível de Experiência</span>
             <span className="text-xs font-black text-indigo-600">Ouro II</span>
          </div>
          <XPBar currentXp={750} nextLevelXp={1000} level={4} />
        </div>
      </div>

      {/* Gateway Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div 
           onClick={() => navigate('/app/play')}
           className="relative group cursor-pointer bg-indigo-600 rounded-3xl p-8 text-white overflow-hidden shadow-2xl hover:scale-[1.02] transition-all"
         >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
               <PlayCircle size={180} />
            </div>
            <div className="relative z-10 space-y-6">
               <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                  <PlayCircle size={28} />
               </div>
               <div>
                  <h3 className="text-3xl font-black tracking-tight">EvoluiPlay</h3>
                  <p className="text-indigo-100 font-medium mt-2">Acesse o catálogo completo por assinatura.</p>
               </div>
               <button className="flex items-center gap-2 text-sm font-black uppercase tracking-widest bg-white text-indigo-600 px-6 py-3 rounded-xl shadow-lg">
                  Entrar no Streaming <ChevronRight size={16} />
               </button>
            </div>
         </div>

         <div 
           onClick={() => navigate('/app/my-courses')}
           className="relative group cursor-pointer bg-white border border-slate-200 rounded-3xl p-8 overflow-hidden shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all"
         >
            <div className="absolute top-0 right-0 p-8 text-slate-50 group-hover:scale-110 transition-transform duration-700">
               <Library size={180} />
            </div>
            <div className="relative z-10 space-y-6">
               <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                  <Library size={28} />
               </div>
               <div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight">Meus Cursos</h3>
                  <p className="text-slate-500 font-medium mt-2">Sua biblioteca pessoal de cursos avulsos.</p>
               </div>
               <button className="flex items-center gap-2 text-sm font-black uppercase tracking-widest bg-slate-900 text-white px-6 py-3 rounded-xl shadow-lg">
                  Ver Minha Biblioteca <ChevronRight size={16} />
               </button>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Target className="text-indigo-600" size={24} />
            Últimas Conquistas
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-indigo-200 transition-all">
                <div className={`p-4 rounded-xl ${stat.color}`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg">Desafios de Hoje</h3>
              <Trophy size={20} className="text-amber-400" />
           </div>
           <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-3">
                   <div className="flex justify-between items-center text-xs font-bold">
                      <span>Assistir 3 aulas</span>
                      <span className="text-indigo-400">2/3</span>
                   </div>
                   <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: '66%' }}></div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default MemberHome;
