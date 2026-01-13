
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Plus, Search, Tag, Eye, EyeOff, MoreHorizontal, Edit3, CreditCard, Layers } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

const AdminProducts: React.FC = () => {
  const navigate = useNavigate();
  const products = [
    { id: '1', name: 'Mentoria Evolui VIP', price: 'R$ 2.497', sales: 45, status: 'active', type: 'single', thumb: 'https://picsum.photos/seed/p1/400/300' },
    { id: '2', name: 'Curso de UX/UI SaaS', price: 'R$ 497', sales: 1240, status: 'active', type: 'single', thumb: 'https://picsum.photos/seed/p2/400/300' },
    { id: 'sub1', name: 'Plano EvoluiPlay Pro', price: 'R$ 97/mês', sales: 3450, status: 'active', type: 'subscription', thumb: 'https://picsum.photos/seed/sub/400/300' },
    { id: '3', name: 'Masterclass IA (Draft)', price: 'R$ 197', sales: 0, status: 'draft', type: 'single', thumb: 'https://picsum.photos/seed/p3/400/300' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Produtos & Ofertas</h2>
          <p className="text-slate-500 font-medium">Gerencie cursos avulsos e planos de assinatura.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" className="gap-2">
            <CreditCard size={18} /> Novo Plano
          </Button>
          <Button className="gap-2">
            <Plus size={18} /> Novo Curso
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden group hover:border-indigo-600 transition-all flex flex-col shadow-sm">
            <div className="aspect-[4/3] relative overflow-hidden">
              <img src={product.thumb} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" alt="" />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <Badge variant={product.type === 'subscription' ? 'indigo' : 'slate'} className="bg-white/90 backdrop-blur-md shadow-sm">
                  {product.type === 'subscription' ? <div className="flex items-center gap-1"><CreditCard size={10} /> ASSINATURA</div> : <div className="flex items-center gap-1"><Layers size={10} /> AVULSO</div>}
                </Badge>
              </div>
              <div className={`absolute top-4 right-4 px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-widest ${product.status === 'active' ? 'bg-emerald-500 text-white' : 'bg-slate-500 text-white shadow-lg'}`}>
                {product.status === 'active' ? 'Ativo' : 'Rascunho'}
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-bold text-slate-900 leading-tight line-clamp-2 h-10">{product.name}</h3>
              <div className="mt-4 flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Valor</p>
                  <p className="text-lg font-black text-slate-900 tracking-tighter">{product.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Alunos</p>
                  <p className="text-sm font-bold text-indigo-600">{product.sales}</p>
                </div>
              </div>
              <div className="mt-auto pt-6 flex gap-2">
                <Button 
                  size="sm" 
                  variant="primary" 
                  className="flex-1 text-xs gap-2 rounded-xl h-11"
                  onClick={() => navigate(`/admin/products/${product.id}/edit`)}
                >
                  <Edit3 size={14} /> Editar Oferta
                </Button>
                <Button size="sm" variant="secondary" className="w-11 px-0 rounded-xl h-11">
                  <MoreHorizontal size={16} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
