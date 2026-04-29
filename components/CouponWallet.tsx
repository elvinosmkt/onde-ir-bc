
import React, { useState } from 'react';
import { Coupon, CouponStatus, Promotion } from '../types';
import { QrCode, Ticket, Clock, CheckCircle2, ShoppingBag, Search, CheckCircle } from 'lucide-react';

interface CouponWalletProps {
  coupons: Coupon[];
  onSelectForValidation: (coupon: Coupon) => void;
  promotions: Promotion[];
  onExplore?: () => void;
  onSelectPromotion?: (promotion: Promotion) => void;
}

export const CouponWallet: React.FC<CouponWalletProps> = ({ 
  coupons, 
  onSelectForValidation, 
  promotions,
  onExplore,
  onSelectPromotion
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const activeCoupons = coupons.filter(c => c.status === CouponStatus.ACTIVE);
  const usedCoupons = coupons.filter(c => c.status === CouponStatus.USED);

  // Helper to find existing active coupon for a promotion
  const getActiveCouponForPromotion = (promoId: string) => {
    return activeCoupons.find(c => c.promotion.id === promoId);
  };

  const filteredPromotions = promotions.filter(p => 
    p.restaurantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pb-24 pt-20 px-6 max-w-2xl mx-auto min-h-screen bg-[#F5F2ED]">
      <div className="mb-8">
        <h1 className="text-3xl font-light text-[#4B0002] mb-6">
          Minhas <span className="font-serif italic font-bold">Experiências</span>
        </h1>

        {/* Search Bar */}
        <div className="relative mb-6">
          <input 
            type="text" 
            placeholder="Pesquisar por restaurante, prato ou categoria..." 
            className="w-full pl-12 pr-4 py-4 bg-white border border-[#4B0002]/10 rounded-2xl shadow-sm text-sm focus:ring-2 focus:ring-[#C0A062]/20 focus:outline-none transition-all placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C0A062]/60" size={20} />
        </div>
      </div>

      {/* Partners List for Discovery */}
      <div className="mb-10">
         <div className="flex items-center justify-between mb-6">
            <h2 className="text-[10px] font-bold text-[#4B0002] uppercase tracking-[0.2em] opacity-60 font-sans">
              {searchTerm ? `Resultados (${filteredPromotions.length})` : 'Empresas Parceiras'}
            </h2>
            <button onClick={onExplore} className="text-[#C0A062] text-[10px] font-bold uppercase tracking-widest border-b border-[#C0A062]/30 pb-0.5">Explorar Todas</button>
         </div>

         <div className="space-y-6">
             {filteredPromotions.map(promo => {
               const activeCoupon = getActiveCouponForPromotion(promo.id);
               
               return (
                 <div key={promo.id} className="bg-white rounded-3xl overflow-hidden shadow-[0_15px_35px_rgba(75,0,2,0.05)] border border-[#4B0002]/5 group hover:shadow-xl transition-all duration-300">
                    <div className="flex">
                       {/* Left side Images (User requested two images on the left) */}
                       <div className="w-24 shrink-0 flex flex-col relative overflow-hidden group-hover:scale-105 transition-transform duration-500 bg-gray-100">
                          {/* Top image: Local Photo (using imageUrl as a representative photo) */}
                          <div className="h-1/2 border-b border-white">
                             <img src={promo.imageUrl} className="w-full h-full object-cover" alt="Local" />
                          </div>
                          {/* Bottom image: Benefit Photo (or vice versa, using logo as representative of the local brand) */}
                          <div className="h-1/2">
                             <img src={promo.logoUrl} className="w-full h-full object-cover" alt="Benefit" />
                          </div>
                          
                          {/* "Aceita agora" badge if applicable */}
                          {promo.acceptsNow && (
                            <div className="absolute top-2 left-2 right-2 bg-[#059669]/90 backdrop-blur-sm text-white text-[7px] font-bold uppercase tracking-tighter px-1 py-0.5 rounded text-center shadow-lg border border-white/20">
                              Aceita Agora
                            </div>
                          )}
                       </div>

                       {/* Visual Divider (Ticket Stub) */}
                       <div className="w-px border-l-2 border-dashed border-[#F5F2ED] relative py-6">
                          <div className="absolute -top-1 left-[-9px] w-4 h-4 bg-[#F5F2ED] rounded-full"></div>
                          <div className="absolute -bottom-1 left-[-9px] w-4 h-4 bg-[#F5F2ED] rounded-full"></div>
                       </div>

                       {/* Right side info */}
                       <div className="flex-1 p-5">
                          <div className="flex items-center justify-between mb-3">
                             <div className="flex items-center gap-2">
                                <span className="text-[9px] text-[#C0A062] font-bold uppercase tracking-[0.15em]">{promo.category}</span>
                                {promo.acceptsNow && (
                                   <span className="flex items-center gap-1 text-[8px] text-[#059669] font-bold uppercase tracking-widest bg-[#059669]/5 px-1.5 py-0.5 rounded-full">
                                      <CheckCircle size={8} /> On-line
                                   </span>
                                )}
                             </div>
                             <div className="text-[9px] text-gray-400 flex items-center gap-1">
                                <Clock size={10} /> 30d
                             </div>
                          </div>
                          
                          <h3 className="font-serif italic font-bold text-[#4B0002] text-lg leading-tight mb-1">{promo.restaurantName}</h3>
                          <h4 className="text-[11px] font-bold text-gray-800 line-clamp-2 mb-4 leading-tight opacity-70">{promo.title}</h4>
                          
                          <div className="flex items-center gap-3">
                             <button 
                               onClick={() => onSelectPromotion?.(promo)}
                               className="flex-1 text-[10px] items-center justify-center gap-1.5 flex font-bold uppercase tracking-widest py-2.5 rounded-xl border border-gray-100 text-gray-400 hover:text-[#4B0002] hover:border-[#4B0002]/20 transition-all"
                             >
                                <ShoppingBag size={12} />
                                Detalhes
                             </button>
                             <button 
                               onClick={() => {
                                 if (activeCoupon) {
                                   onSelectForValidation(activeCoupon);
                                 } else {
                                   onSelectPromotion?.(promo);
                                 }
                               }}
                               className="flex-1 text-[10px] font-bold uppercase tracking-widest py-2.5 rounded-xl bg-[#4B0002] text-white shadow-lg shadow-red-950/20 active:scale-95 transition-all text-center"
                             >
                                {activeCoupon ? 'Voucher' : 'Validar'}
                             </button>
                          </div>
                       </div>
                    </div>
                 </div>
               );
             })}

             {filteredPromotions.length === 0 && (
               <div className="py-12 text-center text-gray-500 font-light">
                 Nenhuma experiência encontrada para "{searchTerm}"
               </div>
             )}
         </div>
      </div>

      {/* History section */}
      {usedCoupons.length > 0 && !searchTerm && (
        <div className="mt-12">
           <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-6">Últimas Visitas</h2>
           <div className="space-y-4">
              {usedCoupons.map(coupon => (
                <div key={coupon.id} className="flex items-center gap-4 bg-white/50 p-4 rounded-2xl border border-gray-100">
                   <img src={coupon.promotion.logoUrl} className="w-12 h-12 rounded-full grayscale opacity-50" />
                   <div className="flex-1">
                      <h4 className="text-xs font-bold text-[#4B0002]">{coupon.promotion.restaurantName}</h4>
                      <p className="text-[10px] text-gray-400">Visitado em {new Date(coupon.usedAt || '').toLocaleDateString('pt-BR')}</p>
                   </div>
                   <div className="bg-[#059669]/10 text-[#059669] px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest">
                      Validado
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}
    </div>
  );
};
