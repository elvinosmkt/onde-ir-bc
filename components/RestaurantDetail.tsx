
import React from 'react';
import { ArrowLeft, Heart, Share2, MapPin, Phone, Instagram, Wine, ExternalLink } from 'lucide-react';
import { Promotion } from '../types';

interface RestaurantDetailProps {
  promotion: Promotion;
  onBack: () => void;
  onRedeem: (promotion: Promotion) => void;
}

export const RestaurantDetail: React.FC<RestaurantDetailProps> = ({ promotion, onBack, onRedeem }) => {
  return (
    <div className="bg-[#F5F2ED] min-h-screen pb-20 relative z-50 animate-in slide-in-from-right duration-300">
      {/* Immersive Header Image */}
      <div className="relative h-96">
        <img 
          src={promotion.imageUrl} 
          alt={promotion.restaurantName} 
          className="w-full h-full object-cover shadow-inner"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#4B0002]/90"></div>
        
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

          {/* Menu / Cardapio Section */}
          <div className="mb-8 px-2">
             <h3 className="text-[#4B0002] text-[10px] font-bold uppercase tracking-[0.2em] mb-4 opacity-80 border-b border-[#4B0002]/10 pb-2">Menu / Cardápio</h3>
             
             {promotion.menuUrl && (
               <a 
                 href={promotion.menuUrl} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="w-full bg-[#F5F2ED] border border-[#C0A062]/20 text-[#4B0002] flex items-center justify-between p-4 rounded-2xl mb-4 hover:border-[#C0A062] transition-all group"
               >
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                     <Wine size={18} className="text-[#C0A062]" />
                   </div>
                   <div>
                     <p className="text-xs font-bold uppercase tracking-widest">Ver Cardápio Completo</p>
                     <p className="text-[10px] text-gray-500 font-light">Link oficial do estabelecimento</p>
                   </div>
                 </div>
                 <ExternalLink size={16} className="text-[#C0A062] group-hover:translate-x-1 transition-transform" />
               </a>
             )}

             {promotion.menuItems && promotion.menuItems.length > 0 ? (
               <div className="space-y-4">
                 <p className="text-[9px] text-[#C0A062] font-bold uppercase tracking-wider mb-2">Destaques da Casa</p>
                 {promotion.menuItems.map((item, idx) => (
                   <div key={idx} className="flex justify-between items-start gap-4 pb-3 border-b border-gray-50 last:border-0">
                     <div className="flex-1">
                       <h4 className="text-sm font-bold text-[#4B0002]">{item.name}</h4>
                       <p className="text-[10px] text-gray-500 font-light">{item.description}</p>
                     </div>
                     <span className="text-sm font-bold text-[#C0A062]">R$ {item.price.toFixed(2)}</span>
                   </div>
                 ))}
               </div>
             ) : (
               !promotion.menuUrl && <p className="text-xs text-gray-400 italic">Menu indisponível no momento.</p>
             )}
          </div>

          {/* Usage Rules */}
          <div className="mb-8 px-2">
             <h3 className="text-[#4B0002] text-[10px] font-bold uppercase tracking-[0.2em] mb-6 opacity-80 border-b border-[#4B0002]/10 pb-2">Condições da Vinícola</h3>
             
             <div className="flex items-center text-sm text-[#4B0002] mb-6 gap-2 bg-[#FEF2F2] p-4 rounded-2xl w-fit shadow-sm">
                <span className="font-bold">Horário de Atendimento:</span>
                <span className="font-medium">11:30 às 22:30</span>
             </div>

             {/* Days Circles - Cleaner */}
             <div className="flex justify-between max-w-sm mb-8">
                {promotion.usageDays.map((rule, idx) => (
                  <div 
                   key={idx}
                   className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-300 ${
                     rule.available 
                     ? 'bg-[#4B0002] border-[#4B0002] text-white shadow-lg shadow-red-950/20 scale-110' 
                     : 'bg-white border-gray-100 text-gray-200'
                   }`}
                  >
                    {rule.day}
                  </div>
                ))}
             </div>
             
             <div className="space-y-4">
                {promotion.rules.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-4 text-sm text-gray-500 font-normal leading-relaxed">
                     <span className="w-1.5 h-1.5 rounded-full bg-[#C0A062] mt-1.5 shrink-0 opacity-60"></span> 
                     {rule}
                  </div>
                ))}
                <div className="flex items-start gap-4 text-sm text-[#4B0002] font-bold italic mt-6">
                   <span className="w-1.5 h-1.5 rounded-full bg-[#4B0002] mt-1.5 shrink-0"></span>
                   Degustações em feriados sob consulta prévia
                </div>
             </div>
          </div>

         {/* Tags */}
         <div className="flex flex-wrap gap-2 mb-8">
            <span className="px-3 py-1.5 bg-white border border-gray-200 rounded-md text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Consumo no local</span>
            <span className="px-3 py-1.5 bg-white border border-gray-200 rounded-md text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Vegetariano</span>
         </div>

         {/* Contact Buttons */}
         <div className="grid grid-cols-3 gap-6 mb-10">
            <button className="flex flex-col items-center justify-center gap-3 py-6 bg-white border border-gray-100 rounded-2xl hover:border-[#C0A062] transition-colors shadow-sm">
               <Instagram size={20} className="text-[#4B0002]" />
               <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Instagram</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 py-6 bg-white border border-gray-100 rounded-2xl hover:border-[#C0A062] transition-colors shadow-sm">
               <Phone size={20} className="text-[#4B0002]" />
               <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Reservar</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 py-6 bg-white border border-gray-100 rounded-2xl hover:border-[#C0A062] transition-colors shadow-sm">
               <MapPin size={20} className="text-[#4B0002]" />
               <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Localização</span>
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
