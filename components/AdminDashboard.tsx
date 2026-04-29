
import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  Store, 
  Tag, 
  TrendingUp, 
  Search, 
  Plus, 
  MoreHorizontal, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Eye,
  Filter
} from 'lucide-react';
import { Promotion, AdminStats, PromotionStatus } from '../types';

interface AdminDashboardProps {
  promotions: Promotion[];
  onUpdatePromotionStatus: (id: string, status: PromotionStatus) => void;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  promotions, 
  onUpdatePromotionStatus,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'promotions' | 'merchants'>('overview');

  const stats: AdminStats = {
    totalSavings: 45820.00,
    activeUsers: 1240,
    totalCashbackInCirculation: 3245.50,
    monthlyRevenue: 12800.00
  };

  const StatusBadge = ({ status }: { status?: PromotionStatus }) => {
    switch (status) {
      case PromotionStatus.ACTIVE:
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <CheckCircle size={10} /> Ativo
          </span>
        );
      case PromotionStatus.PAUSED:
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Clock size={10} /> Pausado
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 text-gray-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <AlertCircle size={10} /> Pendente
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-[#F8FAFC] flex flex-col md:flex-row animate-in fade-in duration-300">
      
      {/* Sidebar - Desktop */}
      <aside className="w-full md:w-64 bg-[#0F172A] p-6 text-white shrink-0 flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-[#C0A062] rounded-lg flex items-center justify-center">
            <TrendingUp size={18} className="text-[#0F172A]" />
          </div>
          <span className="font-bold text-lg tracking-tight">ONDE IR <span className="text-[#C0A062]">ADMIN</span></span>
        </div>

        <nav className="space-y-2 flex-1">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-[#C0A062] text-[#0F172A]' : 'text-gray-400 hover:bg-white/5'}`}
          >
            <BarChart3 size={18} /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('promotions')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'promotions' ? 'bg-[#C0A062] text-[#0F172A]' : 'text-gray-400 hover:bg-white/5'}`}
          >
            <Tag size={18} /> Promoções
          </button>
          <button 
            onClick={() => setActiveTab('merchants')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'merchants' ? 'bg-[#C0A062] text-[#0F172A]' : 'text-gray-400 hover:bg-white/5'}`}
          >
            <Store size={18} /> Parceiros
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:bg-white/5 transition-colors">
            <Users size={18} /> Usuários
          </button>
        </nav>

        <button 
          onClick={onClose}
          className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors"
        >
          Sair do Painel
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10">
        
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A]">
              {activeTab === 'overview' && 'Visão Geral'}
              {activeTab === 'promotions' && 'Gestão de Promoções'}
              {activeTab === 'merchants' && 'Gestão de Parceiros'}
            </h1>
            <p className="text-gray-400 text-sm">Bem-vindo, Administrador.</p>
          </div>
          <div className="flex gap-3">
             <div className="relative hidden md:block">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Pesquisar..." 
                  className="bg-white border border-gray-200 rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-[#0F172A] outline-none" 
                />
             </div>
             <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-[#0F172A] hover:bg-gray-50 transition-colors">
               <Filter size={18} />
             </button>
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                    <TrendingUp size={20} />
                  </div>
                  <span className="text-xs font-bold text-emerald-600">+12%</span>
                </div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Economia Gerada</p>
                <p className="text-2xl font-bold text-[#0F172A]">R$ {stats.totalSavings.toLocaleString()}</p>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <Users size={20} />
                  </div>
                  <span className="text-xs font-bold text-blue-600">+5%</span>
                </div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Membros Ativos</p>
                <p className="text-2xl font-bold text-[#0F172A]">{stats.activeUsers}</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                    <CheckCircle size={20} />
                  </div>
                </div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Cashback Circulante</p>
                <p className="text-2xl font-bold text-[#0F172A]">R$ {stats.totalCashbackInCirculation.toLocaleString()}</p>
              </div>

              <div className="bg-[#0F172A] p-6 rounded-2xl shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-[#C0A062] rounded-lg text-[#0F172A]">
                    <BarChart3 size={20} />
                  </div>
                </div>
                <p className="text-white/60 text-xs font-bold uppercase tracking-wider mb-1">Receita Mensal</p>
                <p className="text-2xl font-bold text-[#C0A062]">R$ {stats.monthlyRevenue.toLocaleString()}</p>
              </div>
            </div>

            {/* Performance Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                   <h3 className="font-bold text-[#0F172A]">Restaurantes em Destaque</h3>
                   <button className="text-xs text-[#C0A062] font-bold uppercase">Ver Ranking</button>
                </div>
                <div className="divide-y divide-gray-50">
                   {promotions.slice(0, 4).map(p => (
                     <div key={p.id} className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <img src={p.logoUrl} className="w-10 h-10 rounded-full bg-gray-100 object-cover" />
                           <div>
                              <p className="text-sm font-bold text-[#0F172A]">{p.restaurantName}</p>
                              <p className="text-[10px] text-gray-400 uppercase font-medium">{p.category}</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="text-xs font-bold text-[#059669]">R$ 1.420 em economia</p>
                           <p className="text-[10px] text-gray-400">84 validações este mês</p>
                        </div>
                     </div>
                   ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                   <h3 className="font-bold text-[#0F172A]">Logs Recentes</h3>
                   <button className="text-xs text-gray-400 font-bold uppercase">Ver Todos</button>
                </div>
                <div className="p-6 space-y-6">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="flex gap-4">
                        <div className="w-2 h-2 rounded-full bg-[#C0A062] mt-1.5 shrink-0"></div>
                        <div>
                           <p className="text-sm text-[#0F172A] font-medium leading-snug">Novo usuário <strong>@ana_silva</strong> adquiriu o Plano Premium Anual.</p>
                           <p className="text-[10px] text-gray-400 mt-1">há 12 minutos</p>
                        </div>
                     </div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'promotions' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
             <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                   <span className="text-sm font-bold text-[#0F172A]">Todas as Ofertas</span>
                   <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full text-[10px] font-bold">{promotions.length}</span>
                </div>
                <button className="w-full md:w-auto bg-[#0F172A] text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2">
                   <Plus size={14} /> Nova Promoção
                </button>
             </div>

             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead className="bg-gray-50/50">
                      <tr>
                         <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-400 tracking-wider">Restaurante</th>
                         <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-400 tracking-wider">Oferta</th>
                         <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-400 tracking-wider">Status</th>
                         <th className="px-6 py-4 text-[10px] font-bold uppercase text-gray-400 tracking-wider">Cliques</th>
                         <th className="px-6 py-4 text-right"></th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-50">
                      {promotions.map(p => (
                        <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                 <img src={p.logoUrl} className="w-10 h-10 rounded-lg object-cover" />
                                 <span className="text-sm font-bold text-[#0F172A]">{p.restaurantName}</span>
                              </div>
                           </td>
                           <td className="px-6 py-4">
                              <p className="text-sm text-gray-600 line-clamp-1 max-w-[200px]">{p.title}</p>
                           </td>
                           <td className="px-6 py-4">
                              <StatusBadge status={p.status || PromotionStatus.ACTIVE} />
                           </td>
                           <td className="px-6 py-4 text-sm text-gray-500 font-medium">
                              {Math.floor(Math.random() * 500) + 100}
                           </td>
                           <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                 <button className="p-2 text-gray-400 hover:text-[#0F172A] transition-colors"><Eye size={16} /></button>
                                 <button className="p-2 text-gray-400 hover:text-[#0F172A] transition-colors"><MoreHorizontal size={16} /></button>
                              </div>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
        )}

      </main>
    </div>
  );
};
