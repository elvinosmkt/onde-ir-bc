
import React from 'react';
import { Promotion } from '../types';
import { PromotionCard } from './PromotionCard';
import { CATEGORIES, FOOD_MALLS, CITIES } from '../constants';
import { MapPin, Wine, UtensilsCrossed, Star, Coffee, ArrowRight, Ticket, DollarSign, CheckCircle2, ChevronDown, Navigation } from 'lucide-react';

interface LandingPageProps {
  onExplore: () => void;
  featuredPromotions: Promotion[];
  onSelectPromotion: (p: Promotion) => void;
  onBuyAccess: () => void;
  selectedCity?: string;
  onCityChange?: (city: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ 
  onExplore, 
  featuredPromotions, 
  onSelectPromotion, 
  onBuyAccess,
  selectedCity,
  onCityChange 
}) => {
  
  return (
    <div className="bg-[#F5F2ED] min-h-screen font-sans pb-24">
      
      {/* 1. HEADER - Clean & Simple with City Selector */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 h-16 px-6 flex items-center justify-between transition-all">
         <div className="flex items-center gap-6">
            <div className="flex flex-col leading-none">
               <span className="text-xl font-serif font-black text-[#4B0002] tracking-tighter italic">2<span className="text-[#C0A062]">Wine</span></span>
            </div>
            
            {/* City Selector */}
            <div className="relative group hidden sm:block">
               <div className="flex items-center gap-1.5 cursor-pointer">
                  <MapPin size={12} className="text-[#C0A062]" />
                  <select 
                    value={selectedCity}
                    onChange={(e) => onCityChange?.(e.target.value)}
                    className="bg-transparent text-[10px] font-bold text-[#4B0002] uppercase tracking-[0.1em] border-none focus:ring-0 cursor-pointer pr-4 appearance-none"
                  >
                    {CITIES.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                  <ChevronDown size={10} className="text-gray-400 absolute right-0 pointer-events-none" />
               </div>
            </div>
         </div>

         <button 
           onClick={() => window.location.hash = 'login'} // Simple trigger for auth in parent
           className="text-[10px] font-bold text-[#4B0002] uppercase tracking-[0.2em] hover:text-[#C0A062] transition-colors"
         >
           Entrar
         </button>
      </header>

      {/* City Selector Mobile Area */}
      <div className="px-6 pt-4 sm:hidden bg-[#F5F2ED]">
         <div className="flex items-center justify-between bg-white px-4 py-3 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2">
               <MapPin size={16} className="text-[#C0A062]" />
               <select 
                 value={selectedCity}
                 onChange={(e) => onCityChange?.(e.target.value)}
                 className="bg-transparent text-xs font-bold text-[#4B0002] border-none focus:ring-0 appearance-none pr-6"
               >
                 {CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                 ))}
               </select>
            </div>
            <button className="text-[#C0A062] flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest">
               <Navigation size={12} />
               Usar Localização
            </button>
         </div>
      </div>

      {/* 2. HERO SECTION - Elegant Wine Background */}
      <div className="px-4 pt-6 pb-8">
        <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#4B0002]/10 aspect-[4/5] md:aspect-[21/9] min-h-[500px]">
          {/* Background Image - Premium Wine Pouring */}
          <img 
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&auto=format&fit=crop&q=80" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
            alt="Wine Experience"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4B0002] via-[#4B0002]/40 to-transparent"></div>
          
          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-end text-center p-8 pb-12 z-10">
            
            <div className="mb-6 animate-in slide-in-from-bottom-4 duration-700">
               <span className="inline-block px-4 py-1.5 rounded-full border border-[#C0A062]/50 bg-[#4B0002]/60 backdrop-blur-md text-[#C0A062] text-[10px] uppercase tracking-[0.3em] font-bold mb-6 shadow-lg">
                 O Clube dos Amantes de Vinho
               </span>
               
               <h1 className="text-4xl md:text-6xl font-serif text-white leading-[1.1] mb-6 drop-shadow-lg">
                 Sempre em dobro.<br/>
                 <span className="italic font-bold text-[#C0A062]">Pelo Brasil inteiro.</span>
               </h1>

               <p className="text-gray-200 text-sm font-light leading-relaxed max-w-sm mx-auto mb-10 opacity-90">
                 Explore os melhores restaurantes, wine bars e adegas do Brasil com o benefício exclusivo de comprar uma garrafa e ganhar outra.
               </p>

               <button 
                 onClick={onBuyAccess}
                 className="bg-[#C0A062] text-white px-10 py-4 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-white hover:text-[#4B0002] transition-all active:scale-95"
               >
                 Assinar Agora
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. STATS SECTION */}
      <div className="px-6 mb-12">
         <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between divide-y md:divide-y-0 md:divide-x divide-gray-100 gap-6">
            <div className="flex flex-col items-center pt-2 md:pt-0">
               <span className="text-[#4B0002] font-serif italic font-bold text-2xl">+3.000</span>
               <span className="text-gray-400 text-[9px] uppercase tracking-widest font-bold mt-1">Parceiros no Brasil</span>
            </div>
            <div className="flex flex-col items-center pt-6 md:pt-0">
               <span className="text-[#4B0002] font-serif italic font-bold text-2xl">2X1</span>
               <span className="text-gray-400 text-[9px] uppercase tracking-widest font-bold mt-1">Garrafa em Dobro</span>
            </div>
            <div className="flex flex-col items-center pt-6 md:pt-0">
               <span className="text-[#4B0002] font-serif italic font-bold text-2xl">BRASIL</span>
               <span className="text-gray-400 text-[9px] uppercase tracking-widest font-bold mt-1">Nível Nacional</span>
            </div>
         </div>
      </div>

      {/* 4. PREMIUM ACCESS HIGHLIGHT - "2Wine Signature" */}
      <div className="px-6 mb-16 relative z-10">
        <div className="bg-[#4B0002] rounded-[2.5rem] overflow-hidden relative shadow-2xl shadow-red-950/20 group cursor-pointer" onClick={onBuyAccess}>
           
           {/* Image Background */}
           <img 
             src="https://images.unsplash.com/photo-1566417713940-db46cb6007ec?w=800&auto=format&fit=crop&q=60" 
             className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
             alt="Background"
           />
           
           {/* Abstract Gradient Overlay */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-[#C0A062] rounded-full blur-[100px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
           <div className="absolute inset-0 bg-gradient-to-r from-[#4B0002] to-transparent"></div>

           <div className="p-10 relative z-10">
              <div className="flex items-center gap-2 mb-4">
                 <Star size={14} className="text-[#C0A062] fill-[#C0A062]" />
                 <span className="text-[#C0A062] text-[10px] font-bold uppercase tracking-[0.25em]">2Wine Signature</span>
              </div>
              
              <h2 className="text-4xl font-serif italic text-white mb-4">Assine e Deguste</h2>
              <p className="text-gray-200 text-sm font-light leading-relaxed mb-8 max-w-sm">
                 Torne-se membro do clube e tenha acesso ilimitado a ofertas de "1 ganhe outro" em vinhos selecionados por sommeliers.
              </p>

              <div className="flex items-center gap-2 text-white font-bold text-[10px] uppercase tracking-[0.2em] group-hover:translate-x-2 transition-transform border-b border-white/20 pb-1 w-fit">
                 Quero Ser Membro <ArrowRight size={14} />
              </div>
           </div>
        </div>
      </div>

      {/* 5. EXPLORE BY STYLE (Categories) */}
      <div className="px-6 mb-16">
         <div className="flex items-end justify-between mb-8 text-center w-full flex-col items-center">
            <span className="text-[#C0A062] text-[10px] uppercase tracking-[0.2em] font-bold block mb-2">Curadoria</span>
            <h3 className="text-[#4B0002] text-2xl font-serif italic">Explore por variedades</h3>
         </div>

         <div className="grid grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => (
              <div 
                key={cat.id} 
                onClick={onExplore}
                className="aspect-square bg-white border border-gray-100 rounded-3xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-[#C0A062] hover:shadow-xl hover:-translate-y-1 transition-all group shadow-sm p-4"
              >
                 <div className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-110" style={{ backgroundColor: cat.color }}>
                     <Wine size={18} />
                 </div>
                 <span className="text-[9px] font-bold uppercase tracking-wider text-[#4B0002] text-center">{cat.name}</span>
              </div>
            ))}
         </div>
      </div>

      {/* 6. REGIONS / MALLS */}
      <div className="px-6 mb-16">
         <div className="flex flex-col items-center gap-1 mb-10 text-[#4B0002]">
            <MapPin className="text-[#C0A062] mb-2" size={24} />
            <h3 className="text-2xl font-serif italic">Principais Regiões</h3>
         </div>
         
         <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar snap-x">
            {FOOD_MALLS.map((mall) => (
              <div 
                key={mall.id}
                onClick={onExplore}
                className="min-w-[85%] h-80 rounded-[2.5rem] overflow-hidden relative shadow-2xl cursor-pointer group snap-center"
              >
                 <img src={mall.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={mall.name} />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#4B0002] via-transparent to-transparent opacity-90"></div>
                 <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="flex items-center gap-1 text-[#C0A062] text-[10px] font-bold uppercase tracking-widest mb-2">
                       <MapPin size={12} />
                       <span>{mall.address}</span>
                    </div>
                    <h4 className="text-white text-3xl font-serif italic mb-2 tracking-wide">{mall.name}</h4>
                    <p className="text-gray-300 text-xs font-light leading-relaxed line-clamp-2 max-w-[80%]">{mall.description}</p>
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* 7. HIGHLIGHTS / FOOTER CTA */}
      <div className="px-6 pb-8">
        <div className="text-center mb-12">
           <span className="text-[#C0A062] text-[10px] uppercase tracking-[0.3em] font-bold block mb-3">2Wine Selection</span>
           <h3 className="text-[#4B0002] font-serif italic text-3xl">Experiências em Destaque</h3>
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
