
import React from 'react';
import { History, Shield, User, Package, Download, Search } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

const AdminAuditLogs: React.FC = () => {
  const logs = [
    { id: 1, user: 'Mariana Lima', action: 'Alterou permissão', target: 'Moderador', date: 'Hoje, 14:20', type: 'security' },
    { id: 2, user: 'Arthur Evolui', action: 'Publicou produto', target: 'Mentoria VIP', date: 'Hoje, 11:05', type: 'product' },
    { id: 3, user: 'Sistema', action: 'Convite enviado', target: 'aluno@gmail.com', date: 'Ontem, 18:30', type: 'system' },
    { id: 4, user: 'Mariana Lima', action: 'Deletou cupom', target: 'BLACK50', date: '2 dias atrás', type: 'finance' },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'security': return <Shield size={16} />;
      case 'product': return <Package size={16} />;
      default: return <User size={16} />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Logs de Auditoria</h2>
          <p className="text-slate-500 font-medium">Rastreabilidade completa de todas as ações no sistema.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all">
          <Download size={18} /> Exportar Logs
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/30 flex items-center gap-4">
           <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Filtrar por usuário ou ação..." />
           </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-black text-slate-400 uppercase tracking-widest">
              <th className="px-6 py-4">Usuário</th>
              <th className="px-6 py-4">Ação</th>
              <th className="px-6 py-4">Alvo/Entidade</th>
              <th className="px-6 py-4">Data</th>
              <th className="px-6 py-4">Tipo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
                      {getIcon(log.type)}
                    </div>
                    <span className="text-sm font-bold text-slate-900">{log.user}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{log.action}</td>
                <td className="px-6 py-4 text-sm font-black text-indigo-600">{log.target}</td>
                <td className="px-6 py-4 text-xs text-slate-400 font-medium">{log.date}</td>
                <td className="px-6 py-4">
                  <Badge variant={log.type === 'security' ? 'rose' : 'slate'}>{log.type}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminAuditLogs;
