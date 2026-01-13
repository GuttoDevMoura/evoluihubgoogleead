
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, BookOpen, Clock, Star, PlayCircle } from 'lucide-react';

const MemberCourses: React.FC = () => {
  const navigate = useNavigate();
  const courses = [
    { id: '1', title: 'Fundamentos de UX/UI para SaaS', instructor: 'Arthur Evolui', lessons: 42, hours: 12, rating: 4.9, thumbnail: 'https://picsum.photos/seed/ux/600/400' },
    { id: '2', title: 'Masterclass de Engenharia de Prompt', instructor: 'IA Master', lessons: 24, hours: 8, rating: 5.0, thumbnail: 'https://picsum.photos/seed/ai/600/400' },
    { id: '3', title: 'Escalando sua Operação de Infoprodutos', instructor: 'Team EvoluiHub', lessons: 60, hours: 25, rating: 4.8, thumbnail: 'https://picsum.photos/seed/scale/600/400' },
    { id: '4', title: 'Tráfego Pago de Alta Performance', instructor: 'ADS King', lessons: 35, hours: 18, rating: 4.7, thumbnail: 'https://picsum.photos/seed/ads/600/400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Meus Treinamentos</h2>
          <p className="text-slate-500 font-medium">Explore sua biblioteca de conhecimento.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar cursos..." 
              className="w-full pl-10 pr-4 py-2 bg-white rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {courses.map((course) => (
          <div 
            key={course.id} 
            onClick={() => navigate(`/app/course/${course.id}`)}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col group hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 cursor-pointer"
          >
            <div className="aspect-video relative overflow-hidden">
              <img src={course.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/40 flex items-center justify-center transition-colors">
                <PlayCircle className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={48} />
              </div>
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-indigo-600 px-2 py-1 rounded-md flex items-center gap-1 text-xs font-black shadow-sm">
                <Star size={12} fill="currentColor" />
                {course.rating}
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-bold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors line-clamp-2">{course.title}</h3>
              <p className="text-xs text-slate-400 font-bold mt-2 uppercase tracking-widest">{course.instructor}</p>
              
              <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-50 mt-4">
                <div className="flex items-center gap-3 text-slate-400">
                  <div className="flex items-center gap-1 text-[10px] font-bold">
                    <BookOpen size={14} />
                    {course.lessons} AULAS
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold">
                    <Clock size={14} />
                    {course.hours}H
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <PlayCircle size={16} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemberCourses;
