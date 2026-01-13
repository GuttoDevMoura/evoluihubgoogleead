
import React, { useState, useMemo } from 'react';
import { 
  Play, 
  Info, 
  Plus, 
  ChevronRight, 
  Star, 
  TrendingUp, 
  Clapperboard, 
  Flame, 
  Clock, 
  Filter, 
  X,
  ThumbsUp,
  Share2,
  Calendar,
  Layers,
  Heart
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../../components/ui/Badge';

const MemberSubscription: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedCourse, setSelectedCourse] = useState<any>(null);

  const categoriesList = ['Todos', 'Design', 'Programação', 'Marketing', 'Negócios', 'IA', 'Soft Skills'];

  const allCourses = useMemo(() => [
    { id: 's1', title: 'Code Mastery: React 19', thumb: 'https://picsum.photos/seed/s1/800/450', rating: '9.8', year: '2025', cat: 'Programação', desc: 'Domine as novas funcionalidades do React 19, de Server Actions a novas APIs de concorrência e o compilador React.', modules: 14, duration: '22h', trending: true },
    { id: 's2', title: 'Design Systems Pro', thumb: 'https://picsum.photos/seed/s2/800/450', rating: '9.5', year: '2025', cat: 'Design', desc: 'Construa sistemas escaláveis que conectam design e código de forma harmônica para equipes de alta performance.', modules: 10, duration: '15h' },
    { id: 's3', title: 'Backend Architecture', thumb: 'https://picsum.photos/seed/s3/800/450', rating: '9.9', year: '2025', cat: 'Programação', desc: 'Arquiteturas distribuídas, microsserviços e padrões de projeto para sistemas de alta carga e disponibilidade.', modules: 18, duration: '30h', original: true },
    { id: 's4', title: 'Product Manager 2.0', thumb: 'https://picsum.photos/seed/s4/800/450', rating: '9.2', year: '2024', cat: 'Negócios', desc: 'Lidere produtos que os usuários amam e que geram resultados de negócio reais através de dados e empatia.', modules: 12, duration: '18h' },
    { id: 's5', title: 'Vendas no High Ticket', thumb: 'https://picsum.photos/seed/s5/800/450', rating: '8.8', year: '2025', cat: 'Marketing', desc: 'A arte de vender serviços e produtos de alto valor agregado com processos validados de fechamento.', modules: 8, duration: '12h' },
    { id: 's6', title: 'Copywriting Persuasivo', thumb: 'https://picsum.photos/seed/s6/800/450', rating: '9.0', year: '2025', cat: 'Marketing', desc: 'Domine a escrita que converte cliques em clientes fiéis usando gatilhos mentais modernos.', modules: 15, duration: '20h', trending: true },
    { id: 's7', title: 'Tráfego Pago Avançado', thumb: 'https://picsum.photos/seed/s7/800/450', rating: '9.1', year: '2024', cat: 'Marketing', desc: 'Escalando campanhas no Google e Meta Ads com foco em ROI positivo e otimização de funil.', modules: 20, duration: '25h' },
    { id: 's8', title: 'SaaS Growth Secrets', thumb: 'https://picsum.photos/seed/growth/800/450', rating: '9.7', year: '2025', cat: 'Negócios', desc: 'As métricas e estratégias que as maiores empresas SaaS do mundo usam para crescer exponencialmente.', modules: 11, duration: '14h', original: true },
    { id: 's9', title: 'Figma for Devs', thumb: 'https://picsum.photos/seed/figma/800/450', rating: '9.4', year: '2024', cat: 'Design', desc: 'Tudo que um desenvolvedor precisa saber para implementar designs perfeitos no pixel.', modules: 7, duration: '8h' },
    { id: 's10', title: 'Social Media Strategy', thumb: 'https://picsum.photos/seed/social/800/450', rating: '8.9', year: '2025', cat: 'Marketing', desc: 'Posicionamento e branding nas redes sociais para se destacar em 2025.', modules: 9, duration: '11h' },
    { id: 's11', title: 'Prompt Engineering Master', thumb: 'https://picsum.photos/seed/prompt/800/450', rating: '9.6', year: '2025', cat: 'IA', desc: 'Domine a arte de falar com as máquinas e use LLMs para aumentar sua produtividade em 10x.', modules: 13, duration: '16h', trending: true },
    { id: 's12', title: 'Liderança Eficaz', thumb: 'https://picsum.photos/seed/lead/800/450', rating: '9.3', year: '2024', cat: 'Soft Skills', desc: 'Gestão de pessoas e conflitos em ambientes de tecnologia de alta performance.', modules: 8, duration: '10h' },
  ], []);

  const filteredCourses = useMemo(() => {
    if (activeCategory === 'Todos') return allCourses;
    return allCourses.filter(c => c.cat === activeCategory);
  }, [activeCategory, allCourses]);

  const rows = [
    { title: "Originais EvoluiHub", icon: <Clapperboard className="text-indigo-400" size={24} />, items: allCourses.filter(c => c.original) },
    { title: "Bombando Agora", icon: <Flame className="text-rose-400" size={24} />, items: allCourses.filter(c => c.trending) },
    { title: "Continue de onde parou", icon: <Clock className="text-emerald-400" size={24} />, items: allCourses.slice(0, 4) },
  ];

  return (
    <div className="bg-slate-950 -mx-8 -mt-8 px-8 pt-8 pb-32 min-h-screen text-slate-100 animate-in fade-in duration-700 relative selection:bg-indigo-500 selection:text-white">
      
      {/* Detail Overlay (Netflix Style Modal) */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
           <div className="bg-[#141414] rounded-[2.5rem] w-full max-w-5xl shadow-[0_0_50px_rgba(0,0,0,0.8)] animate-in zoom-in-95 duration-300 overflow-hidden relative border border-white/10">
              <button 
                onClick={() => setSelectedCourse(null)} 
                className="absolute top-6 right-6 z-20 p-2.5 bg-black/60 backdrop-blur-md hover:bg-black text-white rounded-full transition-all border border-white/10"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 h-full max-h-[85vh] overflow-y-auto no-scrollbar">
                <div className="md:col-span-7 relative aspect-video md:aspect-auto">
                   <img src={selectedCourse.thumb} className="w-full h-full object-cover" alt="" />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent"></div>
                   
                   <div className="absolute bottom-10 left-10 flex gap-4">
                      <button 
                        onClick={() => navigate(`/app/course/${selectedCourse.id}`)}
                        className="px-10 py-4 bg-white text-black rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-slate-200 hover:scale-105 transition-all shadow-xl animate-soft-pulse"
                      >
                        <Play size={20} fill="currentColor" /> Assistir Agora
                      </button>
                      <button className="p-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl hover:bg-white/20 transition-all">
                        <Plus size={24} />
                      </button>
                   </div>
                </div>
                
                <div className="md:col-span-5 p-10 md:p-14 space-y-8 bg-[#141414] flex flex-col justify-center">
                   <div className="flex items-center gap-4">
                      <Badge variant="indigo" className="bg-indigo-600/20 text-indigo-400 border-indigo-600/30 px-3 py-1 font-black">{selectedCourse.cat}</Badge>
                      <div className="flex items-center gap-1.5 text-emerald-400 font-black text-sm">
                        <TrendingUp size={16} /> RECOMENDADO
                      </div>
                   </div>
                   
                   <div className="space-y-2">
                     <h2 className="text-4xl font-black text-white tracking-tighter leading-[0.9] uppercase">{selectedCourse.title}</h2>
                     <div className="flex items-center gap-4 text-[11px] font-black text-slate-400 uppercase tracking-widest pt-4">
                        <span className="text-emerald-400">98% Match</span>
                        <span className="flex items-center gap-1">{selectedCourse.year}</span>
                        <span className="flex items-center gap-1 border border-slate-700 px-1.5 rounded">4K</span>
                        <span className="flex items-center gap-1">{selectedCourse.duration}</span>
                     </div>
                   </div>

                   <p className="text-slate-300 font-medium leading-relaxed text-lg">
                      {selectedCourse.desc}
                   </p>

                   <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                      <div className="flex gap-4">
                        <button className="group flex flex-col items-center gap-2">
                           <div className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
                              <Plus size={20} />
                           </div>
                           <span className="text-[10px] font-bold text-slate-500 group-hover:text-white uppercase tracking-wider">Lista</span>
                        </button>
                        <button className="group flex flex-col items-center gap-2">
                           <div className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
                              <ThumbsUp size={20} />
                           </div>
                           <span className="text-[10px] font-bold text-slate-500 group-hover:text-white uppercase tracking-wider">Amei</span>
                        </button>
                      </div>
                      <div className="text-right">
                         <div className="flex items-center gap-1 text-amber-400 font-black mb-1">
                            <Star size={16} fill="currentColor" /> {selectedCourse.rating}
                         </div>
                         <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Avaliação Média</p>
                      </div>
                   </div>
                </div>
              </div>
           </div>
        </div>
      )}

      {/* Hero Banner Netflix Style */}
      <section className="relative h-[80vh] -mx-8 -mt-8 overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop" 
          alt="Destaque" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 p-8 md:p-24 space-y-8 max-w-6xl">
          <div className="flex items-center gap-5">
             <div className="flex items-center gap-2 px-5 py-2 bg-[#E50914] rounded shadow-2xl">
               <Clapperboard size={18} className="text-white" />
               <span className="text-white text-[12px] font-black uppercase tracking-widest">Série Original</span>
             </div>
             <div className="flex items-center gap-1.5 text-amber-400 font-black text-lg">
                <Star size={20} fill="currentColor" /> 9.9
             </div>
             <span className="text-white text-sm font-black uppercase tracking-widest drop-shadow-md">TOP 1 NO BRASIL HOJE</span>
          </div>

          <h2 className="text-8xl md:text-[10rem] font-black text-white tracking-tighter leading-[0.8] uppercase drop-shadow-2xl italic">
            SAAS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">MASTERY</span>
          </h2>
          
          <p className="text-slate-200 font-medium text-xl md:text-3xl leading-relaxed line-clamp-2 max-w-4xl drop-shadow-lg opacity-90">
            A jornada definitiva para construir e escalar softwares lucrativos em tempo recorde.
          </p>
          
          <div className="flex flex-wrap gap-6 pt-12">
            <button 
              onClick={() => navigate('/app/course/s1')}
              className="px-16 py-7 bg-white text-black rounded font-black text-sm uppercase tracking-widest flex items-center gap-4 hover:bg-slate-200 hover:scale-105 transition-all shadow-2xl active:scale-95 animate-soft-pulse"
            >
              <Play size={28} fill="currentColor" /> Assistir
            </button>
            <button 
              onClick={() => setSelectedCourse(allCourses[0])}
              className="px-16 py-7 bg-white/20 backdrop-blur-md text-white rounded font-black text-sm uppercase tracking-widest flex items-center gap-4 hover:bg-white/30 transition-all border border-white/20"
            >
              <Info size={28} /> Detalhes
            </button>
          </div>
        </div>
      </section>

      {/* Navigation & Filters */}
      <section className="sticky top-16 z-30 py-8 bg-slate-950/95 backdrop-blur-xl -mx-8 px-8 border-b border-white/5">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar max-w-7xl mx-auto">
          <div className="p-4 bg-white/5 text-slate-400 rounded border border-white/10">
            <Filter size={20} />
          </div>
          {categoriesList.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded font-black text-[11px] whitespace-nowrap transition-all uppercase tracking-[0.2em] ${
                activeCategory === cat 
                  ? 'text-white border-b-4 border-indigo-600 bg-white/5' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Areas */}
      <section className="space-y-24 mt-20 max-w-7xl mx-auto">
        {activeCategory === 'Todos' ? (
          rows.map((row, idx) => (
            <div key={idx} className="space-y-8 group/row">
              <div className="flex justify-between items-end px-2">
                <div className="space-y-2">
                  <h3 className="text-3xl font-black text-white tracking-tighter flex items-center gap-4 transition-colors">
                    {row.icon}
                    {row.title}
                  </h3>
                  <div className="h-1 w-16 bg-indigo-600"></div>
                </div>
                <button className="text-[11px] font-black text-slate-400 hover:text-white transition-colors uppercase tracking-widest">
                  Ver Tudo <ChevronRight size={14} className="inline ml-1" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {row.items.map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => setSelectedCourse(item)}
                    className="group cursor-pointer space-y-4 bg-[#181818] rounded-xl overflow-hidden border border-white/5 hover:border-indigo-500/50 transition-all duration-300 shadow-2xl"
                  >
                    <div className="aspect-video relative overflow-hidden">
                      <img src={item.thumb} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                        <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                           <Play size={20} fill="currentColor" className="ml-0.5" />
                        </div>
                      </div>
                      
                      <div className="absolute top-3 right-3 px-2 py-1 bg-black/80 backdrop-blur-md rounded text-[10px] font-black text-amber-400 flex items-center gap-1 border border-white/10">
                         <Star size={10} fill="currentColor" /> {item.rating}
                      </div>
                      
                      {item.original && (
                        <div className="absolute bottom-3 left-3 bg-indigo-600 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase">
                          Original
                        </div>
                      )}
                    </div>
                    
                    <div className="p-4 pt-0 space-y-3">
                       <div className="flex justify-between items-start gap-2">
                          <h4 className="font-black text-white text-sm tracking-tight leading-tight uppercase group-hover:text-indigo-400 transition-colors line-clamp-1">{item.title}</h4>
                          <div className="flex gap-2">
                             <button className="p-1.5 bg-white/5 text-slate-400 hover:text-white rounded-full border border-white/10">
                                <Plus size={14} />
                             </button>
                             <button className="p-1.5 bg-white/5 text-slate-400 hover:text-white rounded-full border border-white/10">
                                <Heart size={14} />
                             </button>
                          </div>
                       </div>
                       
                       <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                          <span className="text-emerald-500">98% Match</span>
                          <span>{item.year}</span>
                          <span className="border border-slate-700 px-1 rounded text-[8px]">HD</span>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="space-y-16 animate-in slide-in-from-bottom-8 duration-500">
            <div className="flex items-center gap-6">
               <h3 className="text-5xl font-black text-white tracking-tighter uppercase underline decoration-indigo-600 decoration-8 underline-offset-8">
                {activeCategory}
               </h3>
               <span className="px-6 py-2 bg-white/5 border border-white/10 rounded text-slate-400 font-black text-xs uppercase tracking-widest">
                  {filteredCourses.length} Títulos
               </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {filteredCourses.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedCourse(item)}
                  className="group cursor-pointer space-y-4 bg-[#181818] rounded-xl border border-white/5 hover:border-indigo-500/50 transition-all duration-300 shadow-2xl"
                >
                  <div className="aspect-video rounded-t-xl overflow-hidden relative shadow-2xl">
                    <img src={item.thumb} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Play size={48} className="text-white" fill="currentColor" />
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <h4 className="font-black text-white text-xl group-hover:text-indigo-400 transition-colors tracking-tight uppercase leading-none">{item.title}</h4>
                    <p className="text-sm text-slate-400 font-medium line-clamp-3 leading-relaxed opacity-80">{item.desc}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                           <span className="flex items-center gap-1.5"><Layers size={14} /> {item.modules} Módulos</span>
                           <span className="flex items-center gap-1.5"><Clock size={14} /> {item.duration}</span>
                        </div>
                        <div className="w-8 h-8 bg-white/5 text-white rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                           <Plus size={16} />
                        </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Subscription Footer CTA (Netflix Style) */}
      <section className="mt-32 bg-[#181818] rounded-[3rem] p-24 text-center text-white relative overflow-hidden shadow-2xl border border-white/5 max-w-7xl mx-auto">
         <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-indigo-600 opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-[150px]"></div>
         
         <div className="relative z-10 space-y-12 max-w-5xl mx-auto">
            <h3 className="text-6xl md:text-7xl font-black tracking-tighter leading-none uppercase italic">Assine a Elite <br />do Conteúdo <span className="text-indigo-600">Digital</span></h3>
            <p className="text-slate-400 text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
              O maior catálogo de tecnologia e negócios do Brasil por um preço único. Cancele quando quiser.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row gap-8 justify-center items-center">
              <button className="px-20 py-8 bg-[#E50914] text-white rounded font-black text-sm uppercase tracking-[0.2em] hover:bg-[#ff0000] hover:scale-105 transition-all shadow-2xl active:scale-95 animate-soft-pulse">
                Começar agora
              </button>
              <button className="px-20 py-8 bg-white/10 text-white border border-white/20 rounded font-black text-sm uppercase tracking-[0.2em] hover:bg-white/20 transition-all backdrop-blur-md">
                Planos Corporate
              </button>
            </div>
            <p className="text-slate-600 text-xs font-black uppercase tracking-[0.4em] pt-6 opacity-60 italic">Novos originais toda segunda-feira • Qualidade 4K HDR</p>
         </div>
      </section>
    </div>
  );
};

export default MemberSubscription;
