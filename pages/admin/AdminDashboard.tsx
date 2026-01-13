
import React from 'react';
import { 
  Users, 
  ShoppingBag, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Calendar,
  Layers,
  BarChart3
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Badge } from '../../components/ui/Badge';

const AdminDashboard: React.FC = () => {
  const lineData = [
    { name: 'Seg', v: 4000, p: 2400 },
    { name: 'Ter', v: 3000, p: 1398 },
    { name: 'Qua', v: 2000, p: 9800 },
    { name: 'Qui', v: 2780, p: 3908 },
    { name: 'Sex', v: 1890, p: 4800 },
    { name: 'Sáb', v: 2390, p: 3800 },
    { name: 'Dom', v: 3490, p: 4300 },
  ];

  const pieData = [
    { name: 'Mentoria VIP', value: 400 },
    { name: 'Curso UX', value: 300 },
    { name: 'Masterclass', value: 300 },
  ];

  const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899'];

  const stats = [
    { label: 'Total de Alunos', value: '4,520', trend: '+12.5%', isUp: true, icon: <Users size={20} /> },
    { label: 'Faturamento Mês', value: 'R$ 124.900', trend: '+8.2%', isUp: true, icon: <ShoppingBag size={20} /> },
    { label: 'Conversão', value: '3.4%', trend: '+0.8%', isUp: true, icon: <BarChart3 size={20} /> },
    { label: 'Churn Rate', value: '2.4%', trend: '-0.4%', isUp: false, icon: <TrendingUp size={20} /> },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Painel Executivo</h2>
          <p className="text-slate-500 font-medium italic">Dados atualizados há 12 segundos.</p>
        </div>
        <div className="flex gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
          <button className="px-4 py-2 bg-white rounded-lg text-xs font-black uppercase tracking-widest text-slate-900 shadow-sm">Hoje</button>
          <button className="px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-slate-600">Mês</button>
          <button className="px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-slate-600">Ano</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 transition-all">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-slate-50 text-indigo-600 rounded-xl border border-slate-100 shadow-inner">
                {stat.icon}
              </div>
              <div className={`flex items-center gap-0.5 text-[10px] font-black px-2 py-1 rounded-full border ${
                stat.isUp ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
              }`}>
                {stat.isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {stat.trend}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-900 mt-1 tracking-tight">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <div>
               <h4 className="font-bold text-slate-900">Desempenho de Vendas</h4>
               <p className="text-xs text-slate-400 font-medium">Comparação entre faturamento bruto e líquido semanal.</p>
            </div>
            <button className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 rounded-lg">
              <Calendar size={18} />
            </button>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lineData}>
                <defs>
                  <linearGradient id="colorV" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 800}}
                />
                <Area type="monotone" dataKey="v" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorV)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8 flex flex-col">
          <h4 className="font-bold text-slate-900">Mix de Produtos</h4>
          <div className="h-48 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-xl font-black text-slate-900">1.2k</span>
               <span className="text-[10px] text-slate-400 font-bold uppercase">Vendas</span>
            </div>
          </div>
          <div className="space-y-4 flex-1">
             {pieData.map((item, i) => (
               <div key={i} className="flex items-center justify-between group">
                  <div className="flex items-center gap-2">
                     <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: COLORS[i]}}></div>
                     <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{item.name}</span>
                  </div>
                  <span className="text-sm font-black text-slate-900">{item.value} un.</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
             <Layers size={160} />
          </div>
          <div className="space-y-2 relative z-10">
             <Badge variant="fuchsia">Etapa 20</Badge>
             <h3 className="text-2xl font-black tracking-tight">Auditoria & Compliance</h3>
             <p className="text-slate-400 font-medium max-w-md">Todos os logs de atividade são criptografados e armazenados em cold-storage por 5 anos.</p>
          </div>
          <button className="px-6 py-3 bg-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20 relative z-10">
             Acessar Painel de Auditoria
          </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
