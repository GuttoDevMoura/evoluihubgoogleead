
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Plus, Gp, MoreVertical, Play, FileText, Settings, Trash2, MoveVertical } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

const AdminCourseEditor: React.FC = () => {
  const { id } = useParams();
  const [courseName, setCourseName] = useState('Fundamentos de UX/UI para SaaS');
  
  const [modules, setModules] = useState([
    {
      id: 'm1',
      title: 'Boas-vindas e Introdução',
      lessons: [
        { id: 'l1', title: 'Como aproveitar o máximo deste curso', type: 'video' },
        { id: 'l2', title: 'Nossa comunidade exclusiva', type: 'text' },
      ]
    },
    {
      id: 'm2',
      title: 'Módulo 1: Fundamentos de UX',
      lessons: [
        { id: 'l3', title: 'O que é UX de verdade?', type: 'video' },
      ]
    }
  ]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link to="/admin/products" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Editar Produto</h2>
            <p className="text-sm text-slate-500 font-medium">Gerencie o currículo e as configurações do curso.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">Visualizar Aluno</Button>
          <Button>Salvar Alterações</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lado Esquerdo: Estrutura */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
             <div className="flex justify-between items-center">
                <h3 className="font-bold text-slate-900">Currículo do Curso</h3>
                <Button size="sm" variant="secondary" className="gap-2">
                  <Plus size={16} /> Novo Módulo
                </Button>
             </div>

             <div className="space-y-4">
                {modules.map((mod) => (
                  <div key={mod.id} className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-slate-50 p-4 flex justify-between items-center border-b border-slate-100">
                       <div className="flex items-center gap-3">
                          <MoveVertical size={16} className="text-slate-300 cursor-move" />
                          <span className="font-bold text-sm text-slate-700">{mod.title}</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <button className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 size={16} /></button>
                          <button className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"><Plus size={16} /></button>
                       </div>
                    </div>
                    <div className="p-2 space-y-1">
                       {mod.lessons.map(lesson => (
                         <div key={lesson.id} className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors group">
                            <MoveVertical size={14} className="text-slate-200" />
                            <div className="p-1.5 bg-white border border-slate-100 rounded text-slate-400">
                               {lesson.type === 'video' ? <Play size={12} /> : <FileText size={12} />}
                            </div>
                            <span className="text-sm font-medium text-slate-600 flex-1">{lesson.title}</span>
                            <div className="opacity-0 group-hover:opacity-100 flex gap-2">
                               <button className="text-xs font-bold text-indigo-600 hover:underline">Editar</button>
                               <button className="text-slate-300 hover:text-rose-500"><Trash2 size={14} /></button>
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Lado Direito: Configurações Gerais */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
             <h3 className="font-bold text-slate-900">Informações Básicas</h3>
             <div className="space-y-4">
                <Input label="Nome do Produto" value={courseName} onChange={(e) => setCourseName(e.target.value)} />
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Thumb do Curso</label>
                  <div className="aspect-video bg-slate-100 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-300 hover:text-indigo-500 transition-all cursor-pointer">
                     <Plus size={24} />
                     <span className="text-xs font-bold mt-2">Alterar Imagem</span>
                  </div>
                </div>
                <Input label="Preço (R$)" placeholder="0,00" />
             </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white space-y-4">
             <div className="flex items-center gap-2">
                <Settings size={20} className="text-indigo-400" />
                <h3 className="font-bold">Status do Produto</h3>
             </div>
             <p className="text-xs text-slate-400 font-medium">Este produto está <span className="text-emerald-400 font-bold uppercase">Ativo</span> e visível para novos alunos.</p>
             <Button fullWidth variant="danger" size="sm">Pausar Vendas</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCourseEditor;
