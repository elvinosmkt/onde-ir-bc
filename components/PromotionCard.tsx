
import React from 'react';
import { Heart, MapPin } from 'lucide-react';
import { Promotion } from '../types';

interface PromotionCardProps {
  promotion: Promotion;
  onClick: (promotion: Promotion) => void;
}

export const PromotionCard: React.FC<PromotionCardProps> = ({ promotion, onClick }) => {
  return (
    <div 
      onClick={() => onClick(promotion)}
      className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden relative cursor-pointer active:scale-[0.99] transition-all hover:shadow-lg mb-4"
    >
      {/* Card Header */}
      <div className="flex justify-between items-center px-6 py-5 border-b border-gray-50/50">
        <div>
          <h3 className="font-serif italic font-bold text-[#4B0002] text-lg tracking-wide">{promotion.restaurantName}</h3>
          <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">{promotion.category}</p>
        </div>
        <button className="text-gray-200 hover:text-[#C0A062] transition-colors">
           <Heart size={20} className="fill-current" />
        </button>
      </div>

      <div className="flex h-44 relative">
        {/* Image */}
        <div className="w-1/2 relative overflow-hidden">
          <img 
            src={promotion.imageUrl} 
            alt={promotion.restaurantName}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
        </div>

        {/* Floating Logo Badge */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-14 h-14 rounded-full bg-white shadow-xl p-0.5 flex items-center justify-center">
            <img 
              src={promotion.logoUrl} 
              alt="logo" 
              className="w-full h-full rounded-full object-cover border border-gray-100"
            />
          </div>
        </div>

        {/* Content */}
        <div className="w-1/2 bg-white p-6 flex flex-col justify-center items-center text-center pl-10">
          <p className="text-xs text-[#4B0002] font-serif italic font-medium leading-relaxed mb-4">
            {promotion.title}
          </p>
          <div className="h-0.5 w-6 bg-[#C0A062]/30 mb-4"></div>
          <p className="text-[9px] text-[#C0A062] font-bold uppercase tracking-[0.2em]">
            Rótulo Selecionado
          </p>
        </div>
      </div>

      {/* Footer Tag Left */}
      {promotion.acceptsNow && (
        <div className="absolute bottom-3 left-3">
           <span className="bg-[#059669]/90 backdrop-blur-sm text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide shadow-sm flex items-center gap-1">
             <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
             Disponível Agora
           </span>
        </div>
      )}

      {/* Distance Tag Right */}
      <div className="absolute bottom-3 right-3 bg-gray-100/80 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 text-[10px] font-bold text-gray-600 shadow-sm">
        <MapPin size={10} />
        {promotion.distanceKm} km
      </div>
    </div>
  );
};
