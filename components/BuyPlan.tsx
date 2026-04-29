import React from 'react';
import { CheckCircle2, Star, ShieldCheck, Zap, ArrowRight, Trophy, LogIn } from 'lucide-react';

interface BuyPlanProps {
  onBuy: () => void;
  onLogin: () => void;
}

export const BuyPlan: React.FC<BuyPlanProps> = ({ onBuy, onLogin }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 relative animate-in fade-in duration-500">
      
      {/* Navbar Overlay for Buy Page */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-30">
        <div className="text-white/80 text-xl font-serif italic font-black uppercase tracking-tighter">
           2<span className="text-[#C0A062]">Wine</span>
        </div>
        <button 
          onClick={onLogin}
          className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center gap-2 border border-white/10"
        >
          <LogIn size={12} />
          Já sou membro
        </button>
      </div>

      {/* Hero Header */}
      <div className="bg-[#4B0002] pt-24 pb-32 px-6 rounded-b-[3rem] relative overflow-hidden text-center shadow-2xl">
        {/* Abstract Background Effects */}
        <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-[#C0A062] rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#F5F2ED] rounded-full blur-[100px] opacity-10"></div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#C0A062]/30 bg-[#C0A062]/10 backdrop-blur-md mb-6">
             <Trophy size={12} className="text-[#C0A062]" />
             <span className="text-[#C0A062] text-[10px] font-bold uppercase tracking-[0.2em]">Círculo de Sommeliers</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-serif text-white mb-4 leading-tight">
            Sua segunda garrafa <br/>
            <span className="italic font-bold text-[#C0A062]">é por nossa conta.</span>
          </h1>
          
          <p className="text-gray-400 text-sm max-w-xs mx-auto font-light leading-relaxed">
            O maior clube de vinhos com Garrafa em Dobro do Brasil. Descubra milhares de parceiros em todo o território nacional.
          </p>
        </div>
      </div>

      {/* Main Pricing Card - Floating */}
      <div className="px-6 -mt-20 relative z-20">
        <div className="bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden relative">
           
           {/* Ribbon */}
           <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#C0A062] text-white text-[10px] font-bold px-4 py-1 rounded-b-lg uppercase tracking-widest shadow-lg">
             Melhor Oferta
           </div>

           <div className="p-8 pt-10 text-center">
              <h2 className="text-[#4B0002] text-xl font-serif font-bold mb-1 italic">Signature Anual</h2>
              <p className="text-gray-400 text-xs mb-6">Acesso Ilimitado a Nível Nacional</p>

              <div className="flex items-end justify-center gap-1 mb-2">
                 <span className="text-gray-400 text-lg line-through decoration-red-900 opacity-60">R$ 297</span>
              </div>
              <div className="flex items-end justify-center gap-1 mb-6">
                 <span className="text-5xl font-bold text-[#4B0002] tracking-tighter">R$ 147</span>
                 <span className="text-gray-500 font-medium text-sm mb-2">,00</span>
              </div>

              <button 
                onClick={onBuy}
                className="w-full bg-[#4B0002] hover:bg-[#600002] text-white py-4 rounded-xl font-bold text-[10px] uppercase tracking-[0.25em] shadow-xl shadow-[#4B0002]/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group mb-4"
              >
                <span>Ativar Minha Assinatura</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform text-[#C0A062]" />
              </button>

              <p className="text-[10px] text-gray-400 flex items-center justify-center gap-1">
                <ShieldCheck size={12} className="text-[#059669]" />
                Pagamento único. Sem mensalidades.
              </p>
           </div>

           {/* Features List */}
           <div className="bg-[#FEF2F2] p-8 border-t border-gray-100">
              <ul className="space-y-6">
                 <li className="flex items-start gap-4 text-sm text-gray-700">
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                       <CheckCircle2 size={14} className="text-[#991B1B]" />
                    </div>
                    <span><strong className="text-[#4B0002]">Degustação Gratuita:</strong> Ganhe uma garrafa de igual ou menor valor em cada visita aos parceiros.</span>
                 </li>
                 <li className="flex items-start gap-4 text-sm text-gray-700">
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                       <CheckCircle2 size={14} className="text-[#991B1B]" />
                    </div>
                    <span><strong className="text-[#4B0002]">Nacional:</strong> Milhares de restaurantes, wine bars e adegas em todo o Brasil.</span>
                 </li>
                 <li className="flex items-start gap-4 text-sm text-gray-700">
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                       <CheckCircle2 size={14} className="text-[#991B1B]" />
                    </div>
                    <span><strong className="text-[#4B0002]">Eventos VIP:</strong> Convites exclusivos para degustações e lançamentos de novos rótulos.</span>
                 </li>
              </ul>
           </div>
        </div>
      </div>

      {/* Social Proof / Trust */}
      <div className="px-8 mt-12 text-center">
         <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="#C0A062" stroke="#C0A062" />
            ))}
         </div>
         <p className="text-[#4B0002] font-serif italic text-lg mb-2">"A melhor forma de conhecer novos vinhos e economizar ao mesmo tempo."</p>
         <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-6 bg-gray-200 rounded-full overflow-hidden">
               <img src="https://ui-avatars.com/api/?name=Ricardo+G&background=random" alt="user" />
            </div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Ricardo G. • Sommelier Amador</span>
         </div>
      </div>

      {/* Comparison Logic */}
      <div className="mt-16 mx-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
         <div className="absolute right-[-20px] top-[-20px] w-24 h-24 bg-gray-100 rounded-full opacity-50"></div>
         <h3 className="text-[#4B0002] font-serif italic text-xl mb-4 relative z-10">A Matemática da Degustação:</h3>
         
         <div className="flex items-center justify-between mb-2 text-sm">
            <span className="text-gray-500">1 Garrafa (Sem App)</span>
            <span className="text-gray-400 line-through">R$ 220,00</span>
         </div>
         <div className="flex items-center justify-between mb-4 text-sm font-bold text-[#4B0002]">
            <span className="flex items-center gap-1"><Zap size={14} className="text-[#C0A062] fill-[#C0A062]"/> Com 2Wine Selection</span>
            <span className="text-[#4B0002]">R$ 110,00</span>
         </div>
         <div className="h-px bg-gray-100 w-full mb-4"></div>
         <p className="text-xs text-gray-500 leading-relaxed mb-4">
            Em apenas <strong>uma garrafa</strong>, você já economizou R$ 110,00. A assinatura anual custa R$ 147,00. <br/>
            <span className="text-[#4B0002] font-bold">Você se torna sommelier economizando! 🍷</span>
         </p>
      </div>

      {/* Footer Login Link */}
      <div className="mt-8 text-center pb-8">
         <p className="text-gray-400 text-xs mb-2">Já possui uma assinatura ativa?</p>
         <button 
           onClick={onLogin}
           className="text-[#0F172A] text-xs font-bold uppercase tracking-wider border-b border-[#0F172A] hover:text-[#C0A062] hover:border-[#C0A062] transition-colors"
         >
           Acessar minha conta
         </button>
      </div>

      {/* Sticky Bottom CTA for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 md:hidden z-40">
         <button 
           onClick={onBuy}
           className="w-full bg-[#4B0002] text-white py-4 rounded-full font-bold text-[10px] uppercase tracking-[0.25em] shadow-lg flex items-center justify-center gap-2"
         >
           Ativar Assinatura 2Wine
         </button>
      </div>

    </div>
  );
};