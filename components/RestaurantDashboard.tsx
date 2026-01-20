
import React from 'react';
import { RestaurantStats, Promotion } from '../types';
import { TrendingUp, Users, Ticket, DollarSign, Plus, Edit2, MoreVertical } from 'lucide-react';

interface RestaurantDashboardProps {
  stats: RestaurantStats;
  promotions: Promotion[];
}

export const RestaurantDashboard: React.FC<RestaurantDashboardProps> = ({ stats, promotions }) => {
  return (
    <div className="pt-24 px-6 pb-24 max-w-5xl mx-auto min-h-screen bg-[#FAFAFA]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-light text-[#0F172A]">Painel do <span className="font-bold">Parceiro</span></h1>
          <p className="text-gray-400 text-sm mt-1">Gestão de performance e benefícios.</p>
        </div>
        <button className="bg-[#0F172A] hover:bg-black text-white px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg shadow-gray-200 transition-transform active:scale-95">
          <Plus size={14} />
          Nova Promoção
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
           <div className="flex items-center gap-2 text-gray-400 mb-3 text-xs font-bold uppercase tracking-wider">
             <Ticket size={14} />
             <span>Resgatados</span>
           </div>
           <p className="text-3xl font-light text-[#0F172A]">{stats.totalCouponsRedeemed}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
           <div className="flex items-center gap-2 text-gray-400 mb-3 text-xs font-bold uppercase tracking-wider">
             <DollarSign size={14} />
             <span>Receita (Est.)</span>
           </div>
           <p className="text-3xl font-light text-[#059669]">R$ {stats.revenueGenerated}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
           <div className="flex items-center gap-2 text-gray-400 mb-3 text-xs font-bold uppercase tracking-wider">
             <TrendingUp size={14} />
             <span>Ativos</span>
           </div>
           <p className="text-3xl font-light text-[#0F172A]">{stats.activePromotions}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
           <div className="flex items-center gap-2 text-gray-400 mb-3 text-xs font-bold uppercase tracking-wider">
             <Users size={14} />
             <span>Visitas</span>
           </div>
           <p className="text-3xl font-light text-[#0F172A]">{stats.views}</p>
        </div>
      </div>

      {/* Active Promotions List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h2 className="font-bold text-base text-[#0F172A]">Promoções Ativas</h2>
          <button className="text-xs text-[#C0A062] font-bold uppercase">Ver todas</button>
        </div>

        <div className="divide-y divide-gray-50">
          {promotions.map(promo => (
            <div key={promo.id} className="p-5 flex items-center gap-5 hover:bg-gray-50 transition-colors cursor-pointer group">
              <img src={promo.imageUrl} className="w-16 h-16 rounded-xl object-cover bg-gray-100 shadow-sm" alt="promo" />
              <div className="flex-1">
                <h3 className="font-bold text-[#0F172A] text-sm group-hover:text-[#C0A062] transition-colors">{promo.title}</h3>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400 font-medium">
                  <span className="uppercase tracking-wide">{promo.category}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span>Expira: {new Date(promo.expiryDate).toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                 <button className="p-2 text-gray-400 hover:text-[#0F172A] rounded-full hover:bg-gray-100 transition-colors">
                    <Edit2 size={16} />
                 </button>
                 <button className="p-2 text-gray-400 hover:text-[#0F172A]">
                    <MoreVertical size={16} />
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
