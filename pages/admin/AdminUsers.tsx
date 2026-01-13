
import React, { useState } from 'react';
import { UserPlus, Filter, Download, MoreHorizontal, Search, CheckCircle2, XCircle, X } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';

const AdminUsers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);

  const users = [
    { id: '1', name: 'Ricardo Santos', email: 'ricardo@exemplo.com', role: 'Aluno', status: 'Ativo', lastSeen: '2 horas atrás' },
    { id: '2', name: 'Mariana Lima', email: 'mari@exemplo.com', role: 'Admin', status: 'Ativo', lastSeen: 'Agora' },
    { id: '3', name: 'Carlos Edu', email: 'carlos@exemplo.com', role: 'Aluno', status: 'Pendente', lastSeen: 'Nunca' },
    { id: '4', name: 'Julia Paiva', email: 'julia@exemplo.com', role: 'Aluno', status: 'Ativo', lastSeen: '1 dia atrás' },
    { id: '5', name: 'Henrique M.', email: 'henrique@exemplo.com', role: 'Moderador', status: 'Inativo', lastSeen: '10 dias atrás' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-300 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                 <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest">Convidar Novo Usuário</h3>
                 <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
              </div>
              <div className="p-8 space-y-6">
                 <Input label="E-mail do Usuário" placeholder="ex: aluno@exemplo.com" />
                 <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700">Papel na Plataforma</label>
                    <select className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 font-medium text-sm focus:ring-2 focus:ring-indigo-500 transition-all">
                       <option>Aluno</option>
                       <option>Moderador</option>
                       <option>Editor</option>
                       <option>Admin</option>
                    </select>
                 </div>
                 <div className="pt-4 space-y-3">
                    <Button fullWidth onClick={() => setShowInviteModal(false)}>Enviar Convite</Button>
                    <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">O convite será enviado via Outbox</p>
                 </div>
              </div>
           </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Gerenciar Usuários</h2>
          <p className="text-slate-500 font-medium">Controle o acesso e papéis de todos no tenant.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" className="gap-2">
            <Download size={18} /> Exportar
          </Button>
          <Button className="gap-2" onClick={() => setShowInviteModal(true)}>
            <UserPlus size={18} /> Convidar Usuário
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50/50">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text"
              placeholder="Pesquisar por nome, email..."
              className="w-full pl-10 pr-4 py-2 bg-white rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter size={16} /> Filtros
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-widest border-b border-slate-200">
                <th className="px-6 py-4">Usuário</th>
                <th className="px-6 py-4">Papel</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Último Acesso</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                        <img src={`https://picsum.photos/seed/${user.id}/100`} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-500 font-medium">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={user.role === 'Admin' ? 'indigo' : 'slate'}>{user.role}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {user.status === 'Ativo' ? (
                        <CheckCircle2 size={16} className="text-emerald-500" />
                      ) : (
                        <XCircle size={16} className="text-amber-500" />
                      )}
                      <span className="text-sm font-medium text-slate-700">{user.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                    {user.lastSeen}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 rounded-lg transition-all">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
