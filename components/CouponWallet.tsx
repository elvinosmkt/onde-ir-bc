
import React, { useState } from 'react';
import { Coupon, CouponStatus } from '../types';
import { QrCode, Ticket, Clock, CheckCircle2 } from 'lucide-react';

interface CouponWalletProps {
  coupons: Coupon[];
  onSelectForValidation: (coupon: Coupon) => void;
}

export const CouponWallet: React.FC<CouponWalletProps> = ({ coupons, onSelectForValidation }) => {
  const activeCoupons = coupons.filter(c => c.status === CouponStatus.ACTIVE);
  const historyCoupons = coupons.filter(c => c.status !== CouponStatus.ACTIVE);

  return (
    <div className="pb-24 pt-20 px-6 max-w-2xl mx-auto min-h-screen bg-[#FAFAFA]">
      <h1 className="text-3xl font-light text-[#0F172A] mb-8">
        Minha <span className="font-serif italic font-bold">Carteira</span>
      </h1>

      {/* Active Coupons List */}
      <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-6">Disponíveis ({activeCoupons.length})</h2>
      
      <div className="space-y-5 mb-12">
        {activeCoupons.length === 0 ? (
          <div className="py-16 px-6 bg-white rounded-sm border border-gray-100 text-center shadow-sm">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
               <Ticket size={24} strokeWidth={1} />
            </div>
            <p className="text-gray-500 mb-4 text-sm font-light">Sua carteira está vazia no momento.</p>
            <button className="text-[#C0A062] text-xs font-bold uppercase tracking-widest border-b border-[#C0A062] pb-0.5">Explorar experiências</button>
          </div>
        ) : (
          activeCoupons.map(coupon => (
            <div 
              key={coupon.id}
              className="bg-white rounded-xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex overflow-hidden cursor-pointer hover:shadow-lg transition-all group"
            >
              <div className="w-24 bg-gray-100 relative">
                 <img 
                  src={coupon.promotion.imageUrl} 
                  alt="thumb" 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-[#0F172A]/10"></div>
              </div>
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-[#0F172A] text-sm leading-tight mb-2 font-serif italic">{coupon.promotion.restaurantName}</h3>
                  <p className="text-xs text-gray-500 line-clamp-2 font-light">{coupon.promotion.title}</p>
                </div>
                <div className="flex justify-between items-end mt-4">
                   <div className="text-[10px] text-gray-400 flex items-center gap-1">
                     <Clock size={10} /> Expira em 30 dias
                   </div>
                   <button 
                     onClick={() => onSelectForValidation(coupon)}
                     className="text-[#0F172A] hover:bg-[#0F172A] hover:text-white transition-colors border border-[#0F172A] flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-full"
                   >
                     <QrCode size={14} />
                     Usar
                   </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* History */}
      {historyCoupons.length > 0 && (
        <>
          <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-6">Histórico</h2>
          <div className="space-y-3 opacity-60 hover:opacity-100 transition-opacity">
            {historyCoupons.map(coupon => (
              <div key={coupon.id} className="bg-white p-4 rounded-sm border border-gray-100 flex items-center justify-between">
                <div>
                   <h4 className="font-bold text-[#0F172A] text-sm">{coupon.promotion.restaurantName}</h4>
                   <p className="text-[10px] text-gray-500 mt-0.5">Usado em {new Date(coupon.usedAt || '').toLocaleDateString('pt-BR')}</p>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 rounded text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                   <CheckCircle2 size={12} /> Validado
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
