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
        <div className="text-white/80 text-xs font-bold uppercase tracking-widest">
           ONDE IR <span className="text-[#C0A062]">BC</span>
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
      <div className="bg-[#0F172A] pt-24 pb-32 px-6 rounded-b-[3rem] relative overflow-hidden text-center shadow-2xl">
        {/* Abstract Background Effects */}
        <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-[#C0A062] rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#3b82f6] rounded-full blur-[100px] opacity-10"></div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#C0A062]/30 bg-[#C0A062]/10 backdrop-blur-md mb-6">
             <Trophy size={12} className="text-[#C0A062]" />
             <span className="text-[#C0A062] text-[10px] font-bold uppercase tracking-[0.2em]">Membros Exclusivos</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-light text-white mb-4 leading-tight">
            Não pague o preço total <br/>
            <span className="font-serif italic font-bold text-[#C0A062]">nunca mais.</span>
          </h1>
          
          <p className="text-gray-400 text-sm max-w-xs mx-auto font-light leading-relaxed">
            O passaporte gastronômico que se paga no primeiro jantar. Experiências em dobro nos melhores lugares de BC.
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
              <h2 className="text-[#0F172A] text-lg font-bold mb-1">Acesso Anual Premium</h2>
              <p className="text-gray-400 text-xs mb-6">Válido por 12 meses • Uso Ilimitado</p>

              <div className="flex items-end justify-center gap-1 mb-2">
                 <span className="text-gray-400 text-lg line-through decoration-red-400 opacity-60">R$ 197</span>
              </div>
              <div className="flex items-end justify-center gap-1 mb-6">
                 <span className="text-5xl font-bold text-[#0F172A] tracking-tighter">R$ 97</span>
                 <span className="text-gray-500 font-medium text-sm mb-2">,00</span>
              </div>

              <button 
                onClick={onBuy}
                className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-4 rounded-xl font-bold text-sm shadow-xl shadow-[#0F172A]/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group mb-4"
              >
                <span>Quero Economizar Agora</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform text-[#C0A062]" />
              </button>

              <p className="text-[10px] text-gray-400 flex items-center justify-center gap-1">
                <ShieldCheck size={12} className="text-[#059669]" />
                Pagamento único. Sem mensalidades.
              </p>
           </div>

           {/* Features List */}
           <div className="bg-gray-50 p-6 border-t border-gray-100">
              <ul className="space-y-4">
                 <li className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-[#ECFDF5] flex items-center justify-center shrink-0">
                       <CheckCircle2 size={12} className="text-[#059669]" />
                    </div>
                    <span><strong className="text-[#0F172A]">ROI Imediato:</strong> Economize mais de R$ 100 já na primeira utilização.</span>
                 </li>
                 <li className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-[#ECFDF5] flex items-center justify-center shrink-0">
                       <CheckCircle2 size={12} className="text-[#059669]" />
                    </div>
                    <span><strong className="text-[#0F172A]">+220 Vouchers:</strong> Opções em restaurantes, bares e lazer.</span>
                 </li>
                 <li className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-[#ECFDF5] flex items-center justify-center shrink-0">
                       <CheckCircle2 size={12} className="text-[#059669]" />
                    </div>
                    <span><strong className="text-[#0F172A]">Sem Restrições:</strong> Use em feriados e finais de semana (conforme regras do local).</span>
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
         <p className="text-[#0F172A] font-serif italic text-lg mb-2">"O melhor investimento que fiz para minhas noites em BC."</p>
         <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-6 bg-gray-200 rounded-full overflow-hidden">
               <img src="https://ui-avatars.com/api/?name=Julia+M&background=random" alt="user" />
            </div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Julia M. • Membro desde 2023</span>
         </div>
      </div>

      {/* Comparison Logic */}
      <div className="mt-16 mx-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
         <div className="absolute right-[-20px] top-[-20px] w-24 h-24 bg-gray-100 rounded-full opacity-50"></div>
         <h3 className="text-[#0F172A] font-bold text-base mb-4 relative z-10">A Matemática é Simples:</h3>
         
         <div className="flex items-center justify-between mb-2 text-sm">
            <span className="text-gray-500">1 Jantar Casal (Sem App)</span>
            <span className="text-gray-400 line-through">R$ 300,00</span>
         </div>
         <div className="flex items-center justify-between mb-4 text-sm font-bold text-[#0F172A]">
            <span className="flex items-center gap-1"><Zap size={14} className="text-[#C0A062] fill-[#C0A062]"/> Com Onde Ir BC</span>
            <span className="text-[#059669]">R$ 150,00</span>
         </div>
         <div className="h-px bg-gray-100 w-full mb-4"></div>
         <p className="text-xs text-gray-500 leading-relaxed mb-4">
            Com apenas <strong>uma utilização</strong>, você já economizou R$ 150,00. A assinatura custa R$ 97,00. <br/>
            <span className="text-[#059669] font-bold">Você já está no lucro! 💰</span>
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
           className="w-full bg-[#0F172A] text-white py-3.5 rounded-full font-bold text-sm shadow-lg uppercase tracking-wide flex items-center justify-center gap-2"
         >
           Quero Economizar Agora
         </button>
      </div>

    </div>
  );
};