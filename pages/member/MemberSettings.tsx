
import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { User, Lock, Bell, ShieldCheck, Camera, Award, Download, ExternalLink, CreditCard, Calendar, CheckCircle2, RefreshCcw, FileText } from 'lucide-react';

const MemberSettings: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'certs' | 'subscription'>('profile');

  const certificates = [
    { id: 'CERT-001', name: 'Fundamentos de UX/UI para SaaS', date: '12 de Fevereiro, 2025', code: 'EVH-9921-X', color: 'indigo' },
    { id: 'CERT-002', name: 'Masterclass Prompt Engineering', date: '05 de Janeiro, 2025', code: 'EVH-8812-Y', color: 'fuchsia' },
  ];

  const invoices = [
    { id: '#INV-2025-01', date: '15 Jan, 2025', amount: 'R$ 97,00', status: 'Pago' },
    { id: '#INV-2024-12', date: '15 Dez, 2024', amount: 'R$ 97,00', status: 'Pago' },
  ];

  return (
    <div className="max-w-5xl space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Configurações</h2>
          <p className="text-slate-500 font-medium italic">Gerencie sua identidade, acesso e planos na EvoluiHub.</p>
        </div>
        {activeTab === 'subscription' && (
          <Badge variant="emerald" className="px-4 py-1.5 rounded-full text-[10px]">Assinatura Ativa</Badge>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 space-y-4">
          <nav className="flex flex-col gap-1 p-1 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <button 
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'profile' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <User size={18} /> Perfil
            </button>
            <button 
              onClick={() => setActiveTab('subscription')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'subscription' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <CreditCard size={18} /> Minha Assinatura
            </button>
            <button 
              onClick={() => setActiveTab('security')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'security' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Lock size={18} /> Segurança
            </button>
            <button 
              onClick={() => setActiveTab('certs')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'certs' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Award size={18} /> Certificados
            </button>
          </nav>

          <div className="p-6 bg-slate-900 rounded-2xl text-white space-y-4">
             <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center">
                <ShieldCheck size={20} />
             </div>
             <p className="text-xs font-medium text-slate-400 leading-relaxed font-bold uppercase tracking-wider">Segurança EvoluiHub</p>
             <p className="text-[10px] text-slate-500">Seus dados de pagamento são processados de forma segura e não ficam armazenados em nossos servidores.</p>
          </div>
        </aside>

        <div className="lg:col-span-3">
          {activeTab === 'profile' ? (
            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm space-y-10 animate-in slide-in-from-right-4 duration-500">
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white shadow-2xl ring-1 ring-slate-100">
                    <img src={user?.avatar} alt="" className="w-full h-full object-cover" />
                  </div>
                  <button className="absolute -bottom-2 -right-2 p-3 bg-indigo-600 text-white rounded-xl shadow-xl hover:bg-indigo-700 hover:scale-110 transition-all border-4 border-white">
                    <Camera size={20} />
                  </button>
                </div>
                <div className="text-center sm:text-left space-y-2">
                  <h3 className="font-black text-2xl text-slate-900 tracking-tight">{user?.name}</h3>
                  <p className="text-sm text-slate-500 font-medium">Iniciou sua evolução em Janeiro de 2025</p>
                  <div className="flex gap-2 justify-center sm:justify-start pt-2">
                    <Badge variant="emerald">Verificado</Badge>
                    <Badge variant="indigo">Membro VIP</Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Input label="Nome de Exibição" defaultValue={user?.name} />
                <Input label="E-mail Principal" defaultValue={user?.email} disabled />
                <Input label="Telefone" placeholder="(00) 00000-0000" />
                <Input label="Especialidade" placeholder="Ex: Designer, Programador" />
              </div>

              <div className="pt-8 border-t border-slate-100 flex justify-end gap-3">
                <Button variant="secondary" size="lg">Descartar</Button>
                <Button size="lg" className="px-10">Salvar Alterações</Button>
              </div>
            </div>
          ) : activeTab === 'subscription' ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
               {/* Current Plan Card */}
               <div className="bg-indigo-600 rounded-[2rem] p-8 text-white flex flex-col md:flex-row justify-between gap-8 relative overflow-hidden shadow-xl shadow-indigo-100">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <CreditCard size={140} />
                  </div>
                  <div className="space-y-4 relative z-10">
                     <p className="text-xs font-black uppercase tracking-widest text-indigo-200">Plano Atual</p>
                     <h3 className="text-3xl font-black tracking-tight">EvoluiPlay Annual Pro</h3>
                     <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-indigo-100 text-sm font-medium">
                           <CheckCircle2 size={16} /> Acesso ilimitado ao streaming
                        </div>
                        <div className="flex items-center gap-2 text-indigo-100 text-sm font-medium">
                           <CheckCircle2 size={16} /> Certificados ilimitados
                        </div>
                        <div className="flex items-center gap-2 text-indigo-100 text-sm font-medium">
                           <CheckCircle2 size={16} /> Suporte priorizado
                        </div>
                     </div>
                  </div>
                  <div className="text-right flex flex-col justify-between items-end relative z-10">
                     <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-center border border-white/20">
                        <p className="text-[10px] font-black uppercase tracking-widest">Próxima Cobrança</p>
                        <p className="text-lg font-black">15 FEV, 2025</p>
                     </div>
                     <button className="mt-8 px-6 py-3 bg-white text-indigo-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all shadow-lg active:scale-95">
                        Gerenciar Faturamento
                     </button>
                  </div>
               </div>

               {/* Invoices List */}
               <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                     <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest flex items-center gap-2">
                        <Calendar size={18} className="text-indigo-600" /> Histórico de Faturamento
                     </h4>
                     <button className="text-xs font-black text-indigo-600 hover:underline uppercase tracking-widest">Ver Todos</button>
                  </div>
                  <div className="divide-y divide-slate-50">
                     {invoices.map((inv) => (
                        <div key={inv.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                           <div className="flex items-center gap-4">
                              <div className="p-2.5 bg-slate-100 rounded-xl text-slate-500">
                                 {/* Added missing FileText icon */}
                                 <FileText size={20} />
                              </div>
                              <div>
                                 <p className="text-sm font-bold text-slate-900">{inv.id}</p>
                                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{inv.date}</p>
                              </div>
                           </div>
                           <div className="flex items-center gap-8">
                              <div className="text-right hidden sm:block">
                                 <p className="text-sm font-black text-slate-900">{inv.amount}</p>
                                 <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">{inv.status}</p>
                              </div>
                              <button className="p-2.5 bg-slate-100 text-slate-400 rounded-xl hover:text-indigo-600 transition-all">
                                 <Download size={18} />
                              </button>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="bg-slate-100 rounded-2xl p-6 flex items-center justify-between border border-slate-200">
                  <div className="flex items-center gap-3">
                     <RefreshCcw size={20} className="text-slate-400" />
                     <p className="text-sm font-bold text-slate-600">Deseja cancelar sua assinatura?</p>
                  </div>
                  <button className="text-xs font-black text-slate-400 hover:text-rose-600 transition-colors uppercase tracking-widest">Encerrar Plano</button>
               </div>
            </div>
          ) : activeTab === 'certs' ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6 group hover:border-indigo-600 transition-all">
                       <div className="flex justify-between items-start">
                          <div className={`p-4 rounded-2xl bg-${cert.color}-50 text-${cert.color}-600 shadow-sm`}>
                             <Award size={32} />
                          </div>
                          <Badge variant="slate" className="rounded-lg">{cert.code}</Badge>
                       </div>
                       <div>
                          <h4 className="font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">{cert.name}</h4>
                          <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest">{cert.date}</p>
                       </div>
                       <div className="pt-4 flex gap-2">
                          <button className="flex-1 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-md">
                             <Download size={14} /> Baixar PDF
                          </button>
                          <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-indigo-600 transition-all border border-slate-100">
                             <ExternalLink size={18} />
                          </button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          ) : (
            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm text-center space-y-6 animate-in slide-in-from-right-4 duration-500">
               <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-rose-100 shadow-inner">
                  <Lock size={32} />
               </div>
               <h3 className="text-2xl font-black text-slate-900 tracking-tight">Segurança de Acesso</h3>
               <p className="text-slate-500 max-w-sm mx-auto font-medium">Você pode alterar sua senha ou ativar a autenticação em dois fatores (2FA) para maior proteção.</p>
               <div className="pt-4 space-x-3">
                  <Button variant="secondary">Redefinir Senha</Button>
                  <Button>Configurar 2FA</Button>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberSettings;
