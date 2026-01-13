
import React from 'react';
import { Trophy, Target, Award, Star, TrendingUp, Zap } from 'lucide-react';

const MemberGamification: React.FC = () => {
  const leaderboard = [
    { rank: 1, name: 'Lucas Silva', xp: '15,420', avatar: 'https://picsum.photos/seed/l1/100', isMe: false },
    { rank: 2, name: 'Ana Beatriz', xp: '12,800', avatar: 'https://picsum.photos/seed/l2/100', isMe: false },
    { rank: 3, name: 'Você (Membro)', xp: '11,200', avatar: 'https://picsum.photos/seed/me/100', isMe: true },
    { rank: 4, name: 'Marcos Paulo', xp: '9,400', avatar: 'https://picsum.photos/seed/l3/100', isMe: false },
    { rank: 5, name: 'Clara Nunes', xp: '8,250', avatar: 'https://picsum.photos/seed/l4/100', isMe: false },
  ];

  const achievements = [
    { title: 'Madrugador', desc: 'Assistiu 5 aulas após meia-noite', icon: <Zap />, unlocked: true },
    { title: 'Devorador de Livros', desc: 'Baixou todos os PDFs do curso', icon: <Star />, unlocked: true },
    { title: 'Embaixador', desc: 'Respondeu 10 dúvidas na comunidade', icon: <Trophy />, unlocked: false },
    { title: 'Focado', desc: 'Manteve 7 dias de ofensiva', icon: <TrendingUp />, unlocked: true },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="relative overflow-hidden bg-indigo-600 rounded-3xl p-8 text-white">
        <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-1/4 -translate-y-1/4">
          <Trophy size={200} />
        </div>
        <div className="relative z-10 space-y-4 max-w-lg">
          <div className="inline-flex items-center gap-2 bg-indigo-500/50 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
            <Star size={14} fill="currentColor" />
            Ranking Semanal
          </div>
          <h2 className="text-4xl font-black tracking-tight">Você está no Top 3!</h2>
          <p className="text-indigo-100 font-medium text-lg leading-relaxed">
            Mantenha seu ritmo e ganhe a medalha lendária desta temporada. Faltam apenas 1.600 XP para o segundo lugar.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Leaderboard Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-xl flex items-center gap-2">
              <Target className="text-indigo-600" size={24} />
              Hall da Fama
            </h3>
          </div>
          <div className="flex-1 divide-y divide-slate-100">
            {leaderboard.map((user) => (
              <div key={user.rank} className={`flex items-center gap-4 p-4 transition-all ${user.isMe ? 'bg-indigo-50/50' : ''}`}>
                <div className={`w-8 h-8 flex items-center justify-center font-black text-sm rounded-lg ${
                  user.rank === 1 ? 'bg-amber-100 text-amber-600' :
                  user.rank === 2 ? 'bg-slate-200 text-slate-600' :
                  user.rank === 3 ? 'bg-orange-100 text-orange-600' :
                  'text-slate-400'
                }`}>
                  #{user.rank}
                </div>
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-bold ${user.isMe ? 'text-indigo-700' : 'text-slate-900'}`}>
                    {user.name} {user.isMe && <span className="text-[10px] bg-indigo-600 text-white px-1.5 py-0.5 rounded ml-1">VOCÊ</span>}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900">{user.xp}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">XP ACUMULADO</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="space-y-6">
          <h3 className="font-bold text-slate-900 text-xl flex items-center gap-2 px-2">
            <Award className="text-fuchsia-600" size={24} />
            Suas Conquistas
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map((ach, i) => (
              <div key={i} className={`p-5 rounded-2xl border-2 transition-all group ${
                ach.unlocked 
                  ? 'bg-white border-slate-100 hover:border-indigo-200 shadow-sm' 
                  : 'bg-slate-50 border-slate-200 opacity-60 grayscale'
              }`}>
                <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-transform group-hover:scale-110 ${
                  ach.unlocked ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-200 text-slate-400'
                }`}>
                  {ach.icon}
                </div>
                <h4 className="font-bold text-slate-900 leading-tight">{ach.title}</h4>
                <p className="text-xs text-slate-500 mt-2 font-medium leading-relaxed">{ach.desc}</p>
                {!ach.unlocked && (
                  <div className="mt-4 flex items-center gap-2">
                    <div className="h-1 flex-1 bg-slate-200 rounded-full">
                      <div className="h-full bg-slate-400" style={{ width: '40%' }}></div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">BLOQUEADO</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberGamification;
