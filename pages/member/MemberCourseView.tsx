
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, PlayCircle, CheckCircle, FileText, Lock, MessageSquare, Star, Zap, Circle, Trophy, Send } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useGamification } from '../../contexts/GamificationContext';
import { Badge } from '../../components/ui/Badge';

const MemberCourseView: React.FC = () => {
  const { id } = useParams();
  const { addXp } = useGamification();
  const [activeLesson, setActiveLesson] = useState('lesson-1');
  const [completedLessons, setCompletedLessons] = useState<string[]>(['lesson-1', 'lesson-2']);
  const [activeTab, setActiveTab] = useState<'desc' | 'mats' | 'disc'>('desc');

  const handleCompleteLesson = () => {
    if (!completedLessons.includes(activeLesson)) {
      setCompletedLessons([...completedLessons, activeLesson]);
      addXp(50);
    }
  };

  const comments = [
    { id: 1, user: 'Rodrigo M.', text: 'Essa aula sobre tipografia mudou meu jogo. Muito didático!', date: 'há 10 min', avatar: 'https://picsum.photos/seed/r1/100' },
    { id: 2, user: 'Beatriz S.', text: 'Alguém tem o link do plugin mencionado aos 05:20?', date: 'há 1 hora', avatar: 'https://picsum.photos/seed/b2/100' },
  ];

  const modules = [
    {
      title: 'Boas-vindas e Introdução',
      lessons: [
        { id: 'lesson-1', title: 'Como aproveitar o máximo deste curso', duration: '05:20' },
        { id: 'lesson-2', title: 'Nossa comunidade exclusiva', duration: '03:45' },
      ]
    },
    {
      title: 'Módulo 1: Fundamentos de UX',
      lessons: [
        { id: 'lesson-3', title: 'O que é UX de verdade?', duration: '12:10' },
        { id: 'lesson-4', title: 'Psicologia Cognitiva aplicada', duration: '15:30', locked: true },
      ]
    }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 animate-in fade-in duration-500 -mt-2">
      <div className="flex-1 space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/app/my-courses" className="p-2 bg-white rounded-lg border border-slate-200 text-slate-400 hover:text-indigo-600 transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <h2 className="text-xl font-bold text-slate-900">Fundamentos de UX/UI para SaaS</h2>
        </div>

        <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-2xl relative group border-4 border-slate-800">
          <img src={`https://picsum.photos/seed/course-lesson-${activeLesson}/1280/720`} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
              <PlayCircle size={40} />
            </button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex items-center justify-between">
              <span className="text-white font-bold text-sm uppercase tracking-widest">Aula Ativa: {activeLesson}</span>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  onClick={handleCompleteLesson}
                  className={`gap-2 ${completedLessons.includes(activeLesson) ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-white text-indigo-600 hover:bg-slate-100'}`}
                >
                  {completedLessons.includes(activeLesson) ? <CheckCircle size={16} /> : <Circle size={16} />}
                  {completedLessons.includes(activeLesson) ? 'Concluída' : 'Marcar Concluída'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-100">
            <button onClick={() => setActiveTab('desc')} className={`px-6 py-4 text-sm font-bold transition-all ${activeTab === 'desc' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>Descrição</button>
            <button onClick={() => setActiveTab('disc')} className={`px-6 py-4 text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'disc' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
              Discussão <span className="px-1.5 py-0.5 bg-slate-100 text-[10px] rounded text-slate-500">2</span>
            </button>
          </div>
          
          <div className="p-6">
            {activeTab === 'desc' ? (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Sobre esta aula</h3>
                <p className="text-slate-600 leading-relaxed text-sm font-medium">
                  Nesta aula, exploramos os fundamentos da psicologia cognitiva aplicados a interfaces SaaS. Entenda como o cérebro processa informações e como usar isso a favor do seu design.
                </p>
                <div className="flex gap-4 pt-4">
                  <Badge variant={completedLessons.includes(activeLesson) ? 'emerald' : 'slate'}>
                    {completedLessons.includes(activeLesson) ? '+50 XP Ganho' : 'Vale 50 XP'}
                  </Badge>
                  <Badge variant="indigo">Desafio Ativo</Badge>
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex-shrink-0"></div>
                  <div className="flex-1 relative">
                    <textarea 
                      placeholder="Dúvida ou sugestão? Comente aqui..." 
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none h-24 font-medium"
                    />
                    <button className="absolute bottom-3 right-3 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-md">
                      <Send size={16} />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <img src={comment.avatar} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{comment.user}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">{comment.date}</span>
                        </div>
                        <p className="text-sm text-slate-600 mt-1 font-medium">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <aside className="w-full lg:w-96 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <div className="flex justify-between items-center mb-4 px-1">
             <h3 className="font-black text-slate-900 uppercase text-[10px] tracking-widest">Conteúdo do Curso</h3>
             <span className="text-[10px] font-bold text-indigo-600">{Math.round((completedLessons.length / 4) * 100)}% CONCLUÍDO</span>
          </div>
          <div className="space-y-4">
            {modules.map((mod, idx) => (
              <div key={idx} className="space-y-1">
                <div className="px-3 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 rounded-lg">
                  {mod.title}
                </div>
                <div className="space-y-1 mt-2">
                  {mod.lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => !lesson.locked && setActiveLesson(lesson.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left group ${
                        activeLesson === lesson.id 
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                          : lesson.locked ? 'opacity-40 grayscale cursor-not-allowed' : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg transition-colors ${activeLesson === lesson.id ? 'bg-white/20 text-white' : completedLessons.includes(lesson.id) ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500'}`}>
                        {lesson.locked ? <Lock size={14} /> : completedLessons.includes(lesson.id) ? <CheckCircle size={14} /> : <PlayCircle size={14} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold truncate tracking-tight">{lesson.title}</p>
                        <p className={`text-[9px] font-bold uppercase tracking-wider ${activeLesson === lesson.id ? 'text-indigo-100' : 'text-slate-400'}`}>
                          {lesson.duration}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default MemberCourseView;
