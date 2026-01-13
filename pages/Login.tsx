
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { UserRole } from '../types';
import { Shield, GraduationCap, ChevronRight } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginRole, setLoginRole] = useState<UserRole>(UserRole.MEMBER);
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email || (loginRole === UserRole.ADMIN ? 'admin@evoluihub.local' : 'member@evoluihub.local'), loginRole);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Left Side: Branding/Visual */}
      <div className="lg:w-1/2 bg-indigo-600 p-12 flex flex-col justify-between text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-indigo-400 opacity-20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <h1 className="text-3xl font-black tracking-tighter">EvoluiHub</h1>
        </div>

        <div className="relative z-10 space-y-6">
          <h2 className="text-5xl font-extrabold leading-tight">
            Evolua seu conhecimento <br />
            <span className="text-indigo-200">em uma nova dimensão.</span>
          </h2>
          <p className="text-indigo-100 text-lg max-w-md font-medium leading-relaxed">
            Plataforma multi-tenant completa com gamificação, rankings e gestão simplificada para infoprodutores de elite.
          </p>
        </div>

        <div className="relative z-10 text-indigo-200 text-sm font-medium">
          &copy; 2025 EvoluiHub System. Todos os direitos reservados.
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Bem-vindo de volta!</h3>
            <p className="text-slate-500 font-medium">Selecione como deseja acessar a plataforma.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setLoginRole(UserRole.MEMBER)}
              className={`p-4 rounded-xl border-2 flex flex-col gap-3 transition-all ${
                loginRole === UserRole.MEMBER 
                  ? 'border-indigo-600 bg-indigo-50/50' 
                  : 'border-slate-100 bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                loginRole === UserRole.MEMBER ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
              }`}>
                <GraduationCap size={20} />
              </div>
              <div className="text-left">
                <p className={`font-bold text-sm ${loginRole === UserRole.MEMBER ? 'text-indigo-900' : 'text-slate-600'}`}>Área Aluno</p>
                <p className="text-xs text-slate-500 font-medium">Acessar cursos</p>
              </div>
            </button>

            <button
              onClick={() => setLoginRole(UserRole.ADMIN)}
              className={`p-4 rounded-xl border-2 flex flex-col gap-3 transition-all ${
                loginRole === UserRole.ADMIN 
                  ? 'border-indigo-600 bg-indigo-50/50' 
                  : 'border-slate-100 bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                loginRole === UserRole.ADMIN ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
              }`}>
                <Shield size={20} />
              </div>
              <div className="text-left">
                <p className={`font-bold text-sm ${loginRole === UserRole.ADMIN ? 'text-indigo-900' : 'text-slate-600'}`}>Plataforma</p>
                <p className="text-xs text-slate-500 font-medium">Gestão e Admin</p>
              </div>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-slate-700">E-mail</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ex: voce@evoluihub.com"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all font-medium"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-700">Senha</label>
                  <a href="#" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Esqueceu a senha?</a>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all font-medium"
                />
              </div>
            </div>

            <Button type="submit" fullWidth size="lg" className="h-14 gap-2">
              Entrar Agora
              <ChevronRight size={20} />
            </Button>
          </form>

          <div className="pt-6 text-center border-t border-slate-100">
            <p className="text-sm text-slate-500 font-medium">
              Não tem uma conta? <a href="#" className="text-indigo-600 font-bold">Solicitar acesso ao administrador.</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
