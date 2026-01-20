
import React from 'react';
import { Promotion } from '../types';
import { PromotionCard } from './PromotionCard';
import { CATEGORIES, FOOD_MALLS } from '../constants';
import { MapPin, Wine, UtensilsCrossed, Star, Coffee, ArrowRight, Ticket, DollarSign, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onExplore: () => void;
  featuredPromotions: Promotion[];
  onSelectPromotion: (p: Promotion) => void;
  onBuyAccess: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onExplore, featuredPromotions, onSelectPromotion, onBuyAccess }) => {
  
  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans pb-24">
      
      {/* 1. HEADER - Clean & Simple */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 h-16 px-6 flex items-center justify-between transition-all">
         <div className="flex items-center gap-2">
            {/* Try to load logo image, fallback to text if missing */}
            <img 
              src="/ONDEIRBC.png" 
              alt="ONDE IR BC" 
              className="h-8 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            {/* Fallback Text Logo */}
            <div className="hidden flex flex-col leading-none">
               <span className="text-sm font-black text-[#0F172A] tracking-tighter">ONDE IR <span className="text-[#C0A062]">BC</span></span>
            </div>
         </div>

         <button 
           onClick={() => window.location.hash = 'login'} // Simple trigger for auth in parent
           className="text-xs font-bold text-[#0F172A] uppercase tracking-wider hover:text-[#C0A062] transition-colors"
         >
           Entrar
         </button>
      </header>

      {/* 2. HERO SECTION - Image Background "Cube/Drink" */}
      <div className="px-4 pt-6 pb-8">
        <div className="relative w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-[#0F172A]/10 aspect-[4/5] md:aspect-[21/9] min-h-[500px]">
          {/* Background Image - Premium Splashing Cocktail */}
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop&q=80" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
            alt="Premium Experience"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent"></div>
          
          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-end text-center p-8 pb-12 z-10">
            
            <div className="mb-6 animate-in slide-in-from-bottom-4 duration-700">
               <span className="inline-block px-3 py-1 rounded-full border border-[#C0A062]/50 bg-[#0F172A]/60 backdrop-blur-md text-[#C0A062] text-[10px] uppercase tracking-[0.2em] font-bold mb-4 shadow-lg">
                 Clube de Benefícios
               </span>
               
               <h1 className="text-4xl md:text-5xl font-extralight text-white leading-[1.1] mb-4 drop-shadow-lg">
                 Descubra o<br/>
                 <span className="font-serif italic font-bold text-[#C0A062]">Melhor de BC.</span>
               </h1>

               <p className="text-gray-200 text-sm font-light leading-relaxed max-w-xs mx-auto mb-8 opacity-90">
                 Experiências gastronômicas exclusivas e benefícios em dobro selecionados para você.
               </p>

               <button 
                 onClick={onBuyAccess}
                 className="bg-white text-[#0F172A] px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:bg-[#C0A062] hover:text-white transition-all active:scale-95"
               >
                 Saiba mais
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. STATS SECTION */}
      <div className="px-6 mb-12">
         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between divide-y md:divide-y-0 md:divide-x divide-gray-100 gap-4">
            <div className="flex flex-col items-center pt-2 md:pt-0">
               <span className="text-[#0F172A] font-black text-xl">+220</span>
               <span className="text-gray-400 text-[9px] uppercase tracking-widest font-bold">Vouchers</span>
            </div>
            <div className="flex flex-col items-center pt-4 md:pt-0">
               <span className="text-[#0F172A] font-black text-xl">10k+</span>
               <span className="text-gray-400 text-[9px] uppercase tracking-widest font-bold">Economia</span>
            </div>
            <div className="flex flex-col items-center pt-4 md:pt-0">
               <span className="text-[#0F172A] font-black text-xl">BC</span>
               <span className="text-gray-400 text-[9px] uppercase tracking-widest font-bold">Lifestyle</span>
            </div>
         </div>
      </div>

      {/* 4. PREMIUM ACCESS HIGHLIGHT - "Clube Onde Ir" */}
      <div className="px-6 mb-16 relative z-10">
        <div className="bg-[#0F172A] rounded-2xl overflow-hidden relative shadow-2xl shadow-blue-900/20 group cursor-pointer" onClick={onBuyAccess}>
           
           {/* Image Background */}
           <img 
             src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=60" 
             className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
             alt="Background"
           />
           
           {/* Abstract Gradient Overlay */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-[#C0A062] rounded-full blur-[100px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
           <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] to-transparent"></div>

           <div className="p-8 relative z-10">
              <div className="flex items-center gap-2 mb-3">
                 <Star size={14} className="text-[#C0A062] fill-[#C0A062]" />
                 <span className="text-[#C0A062] text-[10px] font-bold uppercase tracking-widest">Acesso Premium</span>
              </div>
              
              <h2 className="text-3xl font-serif italic text-white mb-3">Clube Onde Ir</h2>
              <p className="text-gray-200 text-sm font-light leading-relaxed mb-6 max-w-sm">
                 Garanta acesso imediato a todos os vouchers e comece a economizar hoje mesmo nas melhores experiências da cidade.
              </p>

              <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                 Quero Fazer Parte <ArrowRight size={14} />
              </div>
           </div>
        </div>
      </div>

      {/* 5. EXPLORE BY STYLE (Categories) */}
      <div className="px-6 mb-16">
         <div className="flex items-end justify-between mb-6">
            <h3 className="text-[#0F172A] text-lg font-bold">Explore por Estilo</h3>
         </div>

         <div className="grid grid-cols-4 gap-3">
            {CATEGORIES.slice(1).map((cat) => (
              <div 
                key={cat.id} 
                onClick={onExplore}
                className="aspect-square bg-white border border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#C0A062] hover:shadow-lg hover:-translate-y-1 transition-all group shadow-sm"
              >
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-110`} style={{ backgroundColor: cat.color }}>
                     {cat.icon === 'drink' && <Wine size={14} />}
                     {cat.icon === 'pizza' && <UtensilsCrossed size={14} />}
                     {cat.icon === 'sushi' && <Star size={14} />}
                     {cat.icon === 'coffee' && <Coffee size={14} />}
                     {cat.icon === 'chef' && <UtensilsCrossed size={14} />}
                 </div>
                 <span className="text-[8px] font-bold uppercase tracking-wide text-[#0F172A] text-center">{cat.name}</span>
              </div>
            ))}
         </div>
      </div>

      {/* 6. FOOD MALLS */}
      <div className="px-6 mb-16">
         <div className="flex items-center gap-2 mb-6 text-[#0F172A]">
            <MapPin className="text-[#C0A062]" size={18} />
            <h3 className="text-lg font-bold">Passeios & Malls</h3>
         </div>
         
         <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar snap-x">
            {FOOD_MALLS.map((mall) => (
              <div 
                key={mall.id}
                onClick={onExplore}
                className="min-w-[85%] h-64 rounded-[1.5rem] overflow-hidden relative shadow-lg cursor-pointer group snap-center"
              >
                 <img src={mall.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={mall.name} />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-90"></div>
                 <div className="absolute bottom-0 left-0 p-6">
                    <div className="flex items-center gap-1 text-[#C0A062] text-[10px] font-bold uppercase tracking-widest mb-1">
                       <MapPin size={12} />
                       <span>{mall.address.split(',')[0]}</span>
                    </div>
                    <h4 className="text-white text-2xl font-serif italic mb-1">{mall.name}</h4>
                    <p className="text-gray-300 text-xs line-clamp-2">{mall.description}</p>
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* 7. HIGHLIGHTS / FOOTER CTA */}
      <div className="px-6 pb-8">
        <div className="text-center mb-8">
           <span className="text-[#C0A062] text-[10px] uppercase tracking-[0.2em] font-bold block mb-2">Curadoria Onde Ir</span>
           <h3 className="text-[#0F172A] font-serif italic text-2xl">Experiências em Dobro</h3>
        </div>

        <div className="space-y-6">
           {featuredPromotions.slice(0, 3).map(promo => (
             <PromotionCard key={promo.id} promotion={promo} onClick={onSelectPromotion} />
           ))}
        </div>
        
        <div className="mt-12 text-center">
          <button onClick={onExplore} className="px-8 py-3 rounded-full border border-[#0F172A] text-[#0F172A] text-xs uppercase tracking-widest font-bold hover:bg-[#0F172A] hover:text-white transition-colors">
            Ver todas as ofertas
          </button>
        </div>
      </div>

    </div>
  );
};
