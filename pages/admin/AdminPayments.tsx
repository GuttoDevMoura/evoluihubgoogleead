
import React from 'react';
import { CreditCard, ArrowUpRight, ArrowDownRight, Search, Filter, CheckCircle, XCircle, RefreshCcw } from 'lucide-react';

const AdminPayments: React.FC = () => {
  const txs = [
    { id: 'TX-9901', user: 'Carlos Silva', product: 'Mentoria Evolui', amount: 'R$ 2.497', status: 'approved', date: 'Hoje, 10:15' },
    { id: 'TX-9902', user: 'Ana Paula', product: 'Curso UX/UI', amount: 'R$ 497', status: 'pending', date: 'Hoje, 09:40' },
    { id: 'TX-9903', user: 'Julia Lima', product: 'Mentoria Evolui', amount: 'R$ 2.497', status: 'refused', date: 'Ontem, 21:00' },
    { id: 'TX-9904', user: 'Bruno Soares', product: 'Curso UX/UI', amount: 'R$ 497', status: 'refunded', date: 'Ontem, 15:30' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Pagamentos</h2>
          <p className="text-slate-500 font-medium">Acompanhe vendas e transações em tempo real.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          <div className="px-4 text-center border-r border-slate-100">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hoje</p>
            <p className="text-lg font-black text-emerald-600">R$ 4.280</p>
          </div>
          <div className="px-4 text-center">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mês</p>
            <p className="text-lg font-black text-indigo-600">R$ 124k</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/30">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm" placeholder="ID ou nome..." />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
            <Filter size={16} /> Filtros
          </button>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-black text-slate-400 uppercase tracking-widest">
              <th className="px-6 py-4">Transação</th>
              <th className="px-6 py-4">Cliente</th>
              <th className="px-6 py-4">Produto</th>
              <th className="px-6 py-4">Valor</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Data</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {txs.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-black text-slate-900">{tx.id}</td>
                <td className="px-6 py-4 text-sm font-bold text-slate-700">{tx.user}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{tx.product}</td>
                <td className="px-6 py-4 text-sm font-black text-slate-900">{tx.amount}</td>
                <td className="px-6 py-4">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    tx.status === 'approved' ? 'bg-emerald-50 text-emerald-600' :
                    tx.status === 'pending' ? 'bg-amber-50 text-amber-600' :
                    tx.status === 'refused' ? 'bg-rose-50 text-rose-600' :
                    'bg-slate-100 text-slate-500'
                  }`}>
                    {tx.status === 'approved' && <CheckCircle size={12} />}
                    {tx.status === 'refused' && <XCircle size={12} />}
                    {tx.status === 'refunded' && <RefreshCcw size={12} />}
                    {tx.status}
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-slate-400 font-medium">{tx.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPayments;
