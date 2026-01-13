
import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, Users, Shield, Mail, Package, CreditCard, LogOut, Search, History } from 'lucide-react';

const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: <Users size={20} />, label: 'Usuários', path: '/admin/users' },
    { icon: <Shield size={20} />, label: 'Permissões', path: '/admin/roles' },
    { icon: <Mail size={20} />, label: 'E-mails', path: '/admin/emails' },
    { icon: <Package size={20} />, label: 'Produtos', path: '/admin/products' },
    { icon: <CreditCard size={20} />, label: 'Pagamentos', path: '/admin/payments' },
    { icon: <History size={20} />, label: 'Audit Logs', path: '/admin/logs' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col fixed inset-y-0 z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">EH</div>
          <h1 className="text-xl font-bold text-white tracking-tight">Admin<span className="text-indigo-400">Hub</span></h1>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all font-medium text-sm ${
                location.pathname === item.path 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/50' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => { logout(); navigate('/login'); }}
            className="flex items-center gap-3 px-3 py-2 w-full text-slate-400 hover:text-rose-400 transition-colors font-medium text-sm"
          >
            <LogOut size={20} />
            Sair da Plataforma
          </button>
        </div>
      </aside>

      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <header className="h-16 border-b border-slate-200 bg-white sticky top-0 z-40 flex items-center justify-between px-8">
          <div className="flex items-center gap-2 text-slate-400 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 w-96 group focus-within:border-indigo-400 transition-all">
            <Search size={16} />
            <input 
              type="text" 
              placeholder="Pesquisar por aluno ou transação..." 
              className="bg-transparent border-none focus:ring-0 text-sm w-full text-slate-600 placeholder:text-slate-400"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-bold text-slate-900">{user?.name}</div>
              <div className="text-[10px] text-indigo-600 font-black uppercase tracking-widest">Administrador</div>
            </div>
            <div className="h-9 w-9 rounded-lg overflow-hidden border border-slate-200 shadow-sm">
              <img src={user?.avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        <div className="p-8 max-w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
