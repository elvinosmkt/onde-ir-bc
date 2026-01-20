
import React from 'react';
import { ArrowLeft, Heart, Share2, MapPin, Phone, Instagram } from 'lucide-react';
import { Promotion } from '../types';

interface RestaurantDetailProps {
  promotion: Promotion;
  onBack: () => void;
  onRedeem: (promotion: Promotion) => void;
}

export const RestaurantDetail: React.FC<RestaurantDetailProps> = ({ promotion, onBack, onRedeem }) => {
  return (
    <div className="bg-[#FAFAFA] min-h-screen pb-20 relative z-50 animate-in slide-in-from-right duration-300">
      {/* Immersive Header Image */}
      <div className="relative h-80">
        <img 
          src={promotion.imageUrl} 
          alt={promotion.restaurantName} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
        
        {/* Top Nav */}
        <div className="absolute top-0 left-0 right-0 p-6 pt-12 flex justify-between items-center text-white">
          <button onClick={onBack} className="w-10 h-10 bg-white/10 rounded-full backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="flex gap-3">
             <button className="w-10 h-10 bg-white/10 rounded-full backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
                <Heart size={20} />
             </button>
             <button className="w-10 h-10 bg-white/10 rounded-full backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
                <Share2 size={20} />
             </button>
          </div>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
           <div className="flex items-center gap-3 mb-2">
             <div className="w-10 h-10 rounded-full bg-white p-0.5 shadow-lg">
                <img src={promotion.logoUrl} className="w-full h-full rounded-full object-cover" />
             </div>
             <div>
                <h2 className="font-bold text-xl tracking-tight">{promotion.restaurantName}</h2>
                <div className="flex items-center gap-1 text-gray-300 text-xs">
                   <MapPin size={12} />
                   {promotion.restaurantAddress}
                </div>
             </div>
           </div>
        </div>
      </div>

      <div className="px-6 -mt-6 relative z-10">
         <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-6 mb-6 border border-gray-100">
             {/* Title Offer */}
             <div className="inline-block bg-[#F0F9FF] text-[#0F172A] text-[10px] font-bold px-2 py-1 rounded mb-3">
                BENEFÍCIO EXCLUSIVO
             </div>
             <h1 className="text-[#0F172A] font-bold text-xl leading-snug mb-3">
               {promotion.title}
             </h1>
             <p className="text-gray-500 text-sm leading-relaxed mb-6">
               {promotion.description}
             </p>

             <div className="h-px bg-gray-100 w-full mb-6" />

             {/* Action Button */}
             <button 
               onClick={() => onRedeem(promotion)}
               className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold py-4 rounded-xl shadow-lg shadow-gray-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm tracking-wide"
             >
               VALIDAR EXPERIÊNCIA
             </button>
         </div>

         {/* Usage Rules */}
         <div className="mb-8 px-2">
            <h3 className="text-[#0F172A] text-xs font-bold uppercase tracking-wider mb-4 opacity-80">Regras de Utilização</h3>
            
            <div className="flex items-center text-sm text-gray-600 mb-5 gap-2 bg-gray-50 p-3 rounded-lg w-fit">
               <span>⏰ 11:30 às 22:30</span>
            </div>

            {/* Days Circles - Cleaner */}
            <div className="flex justify-between max-w-sm mb-6">
               {promotion.usageDays.map((rule, idx) => (
                 <div 
                  key={idx}
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs border transition-colors ${
                    rule.available 
                    ? 'bg-[#0F172A] border-[#0F172A] text-white shadow-md shadow-gray-200' 
                    : 'bg-white border-gray-100 text-gray-300'
                  }`}
                 >
                   {rule.day}
                 </div>
               ))}
            </div>
            
            <div className="space-y-3">
               {promotion.rules.map((rule, idx) => (
                 <div key={idx} className="flex items-start gap-3 text-sm text-gray-500 font-normal">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0"></span> 
                    {rule}
                 </div>
               ))}
               <div className="flex items-start gap-3 text-sm text-[#C0A062] font-medium mt-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C0A062] mt-1.5 shrink-0"></span>
                  Datas comemorativas sob consulta
               </div>
            </div>
         </div>

         {/* Tags */}
         <div className="flex flex-wrap gap-2 mb-8">
            <span className="px-3 py-1.5 bg-white border border-gray-200 rounded-md text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Consumo no local</span>
            <span className="px-3 py-1.5 bg-white border border-gray-200 rounded-md text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Vegetariano</span>
         </div>

         {/* Contact Buttons */}
         <div className="grid grid-cols-3 gap-4 mb-8">
            <button className="flex flex-col items-center justify-center gap-2 py-4 bg-white border border-gray-100 rounded-xl hover:border-gray-300 transition-colors">
               <Instagram size={20} className="text-[#0F172A]" />
               <span className="text-[10px] font-medium text-gray-600">Instagram</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 py-4 bg-white border border-gray-100 rounded-xl hover:border-gray-300 transition-colors">
               <Phone size={20} className="text-[#0F172A]" />
               <span className="text-[10px] font-medium text-gray-600">Ligar</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 py-4 bg-white border border-gray-100 rounded-xl hover:border-gray-300 transition-colors">
               <MapPin size={20} className="text-[#0F172A]" />
               <span className="text-[10px] font-medium text-gray-600">Rota</span>
            </button>
         </div>

         {/* Map Placeholder */}
         <div className="w-full h-40 bg-gray-200 rounded-2xl overflow-hidden relative mb-8 grayscale hover:grayscale-0 transition-all">
            <img src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-70" />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="bg-white px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-[#C0A062]"></div>
                 <span className="text-[10px] font-bold text-[#0F172A]">{promotion.restaurantAddress}</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
