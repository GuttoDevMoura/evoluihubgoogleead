
import React, { useState } from 'react';
import { Mail, Layout, History, Search, Filter, Send, CheckCircle2, AlertCircle, Clock, MoreVertical } from 'lucide-react';
import { Button } from '../../components/ui/Button';

const AdminEmails: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'templates' | 'outbox'>('templates');

  const templates = [
    { name: 'auth_invite_user', subject: 'Você foi convidado!', updated: 'há 2 dias' },
    { name: 'member_welcome', subject: 'Bem-vindo ao curso!', updated: 'há 5 dias' },
    { name: 'payment_confirmed', subject: 'Pagamento aprovado!', updated: 'há 1 semana' },
    { name: 'gamification_level_up', subject: 'Você subiu de nível!', updated: 'há 3 semanas' },
  ];

  const outbox = [
    { id: '1', to: 'aluno@gmail.com', subject: 'Bem-vindo!', status: 'sent', date: 'Hoje, 14:20' },
    { id: '2', to: 'outro@hotmail.com', subject: 'Recuperação de Senha', status: 'pending', date: 'Hoje, 14:15' },
    { id: '3', to: 'erro@uol.com.br', subject: 'Aviso de Acesso', status: 'failed', date: 'Ontem, 09:30' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Comunicação</h2>
          <p className="text-slate-500 font-medium">Gerencie templates e monitore disparos automáticos.</p>
        </div>
        <Button className="gap-2">
          <Send size={18} />
          Enviar Teste
        </Button>
      </div>

      <div className="flex gap-4 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('templates')}
          className={`pb-4 px-4 text-sm font-bold flex items-center gap-2 transition-all ${activeTab === 'templates' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Layout size={18} />
          Templates
        </button>
        <button 
          onClick={() => setActiveTab('outbox')}
          className={`pb-4 px-4 text-sm font-bold flex items-center gap-2 transition-all ${activeTab === 'outbox' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <History size={18} />
          Outbox (Fila)
        </button>
      </div>

      {activeTab === 'templates' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((tpl, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-600 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Mail size={24} />
                </div>
                <button className="text-slate-300 hover:text-slate-600">
                  <MoreVertical size={20} />
                </button>
              </div>
              <h3 className="font-bold text-slate-900">{tpl.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{tpl.subject}</p>
              <div className="mt-6 flex justify-between items-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Atualizado {tpl.updated}</span>
                <button className="text-sm font-bold text-indigo-600 group-hover:underline">Editar</button>
              </div>
            </div>
          ))}
          <button className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-indigo-300 hover:text-indigo-400 transition-all">
            <Layout size={32} />
            <span className="font-bold text-sm">Novo Template</span>
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-black text-slate-400 uppercase tracking-widest">
                <th className="px-6 py-4">Destinatário</th>
                <th className="px-6 py-4">Assunto</th>
                <th className="px-6 py-4">Data/Hora</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {outbox.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{item.to}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{item.subject}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{item.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {item.status === 'sent' && <><CheckCircle2 size={16} className="text-emerald-500" /> <span className="text-xs font-bold text-emerald-700">Enviado</span></>}
                      {item.status === 'pending' && <><Clock size={16} className="text-amber-500" /> <span className="text-xs font-bold text-amber-700">Pendente</span></>}
                      {item.status === 'failed' && <><AlertCircle size={16} className="text-rose-500" /> <span className="text-xs font-bold text-rose-700">Falhou</span></>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-indigo-600 text-xs font-bold hover:underline">Ver Log</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminEmails;
