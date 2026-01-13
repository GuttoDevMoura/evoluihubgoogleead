
import React from 'react';
import { Shield, ShieldCheck, ShieldAlert, MoreHorizontal, Plus } from 'lucide-react';
import { Button } from '../../components/ui/Button';

const AdminRoles: React.FC = () => {
  const roles = [
    { name: 'Administrador', users: 3, permissions: ['full_access'], color: 'indigo' },
    { name: 'Moderador', users: 5, permissions: ['read_all', 'manage_comments', 'invite_users'], color: 'emerald' },
    { name: 'Aluno', users: 1240, permissions: ['access_courses', 'use_gamification'], color: 'slate' },
    { name: 'Viewer', users: 2, permissions: ['read_only'], color: 'amber' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Papéis e Permissões</h2>
          <p className="text-slate-500 font-medium">Controle granular do que cada usuário pode fazer.</p>
        </div>
        <Button className="gap-2">
          <Plus size={18} />
          Criar Novo Papel
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {roles.map((role, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col group hover:border-indigo-600 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-${role.color}-50 text-${role.color}-600`}>
                <ShieldCheck size={24} />
              </div>
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <h3 className="font-bold text-slate-900 text-lg">{role.name}</h3>
            <p className="text-sm text-slate-500 font-medium mb-4">{role.users} usuários vinculados</p>
            
            <div className="space-y-2 mt-auto">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Permissões Principais</p>
              <div className="flex flex-wrap gap-1.5">
                {role.permissions.map((p, j) => (
                  <span key={j} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold">
                    {p}
                  </span>
                ))}
              </div>
            </div>
            
            <button className="mt-6 text-sm font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
              Editar permissões
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <ShieldAlert className="text-amber-500" size={24} />
          <h4 className="font-bold text-slate-900">Histórico de Alterações de Acesso</h4>
        </div>
        <div className="p-6 space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center justify-between text-sm py-2 border-b border-slate-50 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                  <img src={`https://picsum.photos/seed/adm${i}/100`} alt="" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Admin #{i}</p>
                  <p className="text-slate-500 text-xs">Alterou permissões do papel "Moderador"</p>
                </div>
              </div>
              <span className="text-xs text-slate-400 font-medium">há {i * 2} horas</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminRoles;
