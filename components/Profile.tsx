
import React from 'react';
import { User, ValidationRecord, CashbackBalance } from '../types';
import { Wallet, TrendingUp, Award, Calendar, ChevronRight, DollarSign, Star, MapPin, RefreshCw, Store } from 'lucide-react';

interface ProfileProps {
  user: User;
  validations: ValidationRecord[];
  cashbackBalances?: CashbackBalance[];
  onLogin: () => void;
  onRedeemStart?: (balance: CashbackBalance) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, validations, cashbackBalances = [], onLogin, onRedeemStart }) => {
  // Calculations
  const totalSaved = validations.reduce((acc, curr) => acc + curr.savedValue, 0);
  const totalSpent = validations.reduce((acc, curr) => acc + curr.billValue, 0);
  const totalVisits = validations.length;
  const avgSaved = totalVisits > 0 ? totalSaved / totalVisits : 0;
  
  // Overall Savings Percentage
  const savingsPercentage = totalSpent > 0 ? Math.round((totalSaved / totalSpent) * 100) : 0;

  if (!user) {
     return (
        <div className="pt-32 px-6 text-center h-screen flex flex-col items-center bg-[#FAFAFA]">
            <div className="w-20 h-20 bg-white shadow-sm border border-gray-100 rounded-full flex items-center justify-center mb-6">
               <Wallet size={32} className="text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-[#0F172A] mb-2">Acesse seu Perfil</h2>
            <p className="mb-8 text-gray-500 max-w-xs text-sm">Faça login para acompanhar sua economia e histórico de experiências.</p>
            <button onClick={onLogin} className="bg-[#0F172A] text-white px-8 py-3.5 rounded-full font-bold shadow-lg text-sm uppercase tracking-wide hover:bg-[#1E293B] transition-colors">Entrar Agora</button>
        </div>
     );
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-24">
       {/* Header Profile */}
       <div className="bg-[#0F172A] pb-12 pt-20 px-6 rounded-b-[2.5rem] shadow-lg relative z-10">
          <div className="flex items-center gap-4 mb-8">
             <div className="w-16 h-16 rounded-full border-2 border-[#C0A062] p-0.5">
                <img src={user.avatarUrl} className="w-full h-full rounded-full object-cover" />
             </div>
             <div>
                <h1 className="text-white text-xl font-bold">{user.name}</h1>
                <p className="text-[#C0A062] text-xs font-medium uppercase tracking-wider">Membro Onde Ir BC</p>
             </div>
          </div>

          {/* Main Economy Card */}
          <div className="bg-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#C0A062]/20 to-transparent rounded-bl-full"></div>
             
             <div className="flex justify-between items-start mb-2">
                <span className="text-[#0F172A] text-xs font-bold uppercase tracking-widest opacity-60">Total Economizado</span>
                <Wallet className="text-[#C0A062]" size={20} />
             </div>
             <div className="text-4xl font-light text-[#0F172A] mb-4">
               <span className="text-lg font-bold mr-1">R$</span>
               {totalSaved.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
             </div>

             <div className="flex gap-4 pt-4 border-t border-gray-100">
                <div>
                   <span className="text-[10px] text-gray-400 font-bold uppercase">Visitas</span>
                   <p className="text-[#0F172A] font-bold text-lg">{totalVisits}</p>
                </div>
                <div className="w-px bg-gray-100"></div>
                <div>
                   <span className="text-[10px] text-gray-400 font-bold uppercase">Média/Visita</span>
                   <p className="text-[#059669] font-bold text-lg">R$ {avgSaved.toFixed(0)}</p>
                </div>
                <div className="w-px bg-gray-100"></div>
                <div>
                   <span className="text-[10px] text-gray-400 font-bold uppercase">% Off Total</span>
                   <p className="text-[#C0A062] font-bold text-lg">{savingsPercentage}%</p>
                </div>
             </div>
          </div>
       </div>

       {/* Content */}
       <div className="px-6 mt-8">
          
          {/* Active Cashback Section */}
          {cashbackBalances.length > 0 && (
             <div className="mb-10 animate-in slide-in-from-bottom duration-500">
                <div className="flex items-center gap-2 mb-4">
                   <RefreshCw className="text-[#C0A062]" size={20} />
                   <h3 className="text-[#0F172A] font-serif italic text-2xl">Seu Cashback</h3>
                </div>
                
                <p className="text-xs text-gray-500 mb-4">Toque no cartão para utilizar o saldo.</p>

                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x">
                   {cashbackBalances.map((item, idx) => (
                      <button 
                        key={idx}
                        onClick={() => onRedeemStart && onRedeemStart(item)}
                        disabled={item.balance <= 0}
                        className="min-w-[160px] bg-white rounded-2xl p-4 border border-gray-100 shadow-sm snap-start relative overflow-hidden group text-left hover:border-[#C0A062] hover:shadow-md transition-all active:scale-95 disabled:opacity-60"
                      >
                         <div className="absolute top-0 right-0 w-12 h-12 bg-gray-50 rounded-bl-full -mr-2 -mt-2 group-hover:bg-[#C0A062]/10 transition-colors"></div>
                         
                         <div className="mb-3">
                            <Store size={18} className="text-gray-400 mb-2 group-hover:text-[#C0A062]" />
                            <h4 className="font-bold text-[#0F172A] text-sm leading-tight line-clamp-2 h-9">{item.restaurantName}</h4>
                         </div>
                         
                         <div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Disponível</span>
                            <p className="text-[#059669] font-bold text-xl">R$ {item.balance.toFixed(2)}</p>
                         </div>
                      </button>
                   ))}
                </div>
             </div>
          )}

          <h3 className="text-[#0F172A] font-serif italic text-2xl mb-6">Minha Jornada</h3>

          <div className="space-y-4">
             {validations.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center">
                   <p className="text-gray-400 text-sm">Você ainda não validou nenhuma experiência.</p>
                   <button className="text-[#C0A062] text-xs font-bold uppercase tracking-wide mt-2">Começar agora</button>
                </div>
             ) : (
                validations.map((record) => (
                   <div key={record.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gray-100 shrink-0 overflow-hidden relative">
                         <img src={record.restaurantImage} className="w-full h-full object-cover" />
                         {record.cashbackEarned > 0 && (
                            <div className="absolute bottom-0 left-0 right-0 bg-[#0F172A]/80 backdrop-blur-sm text-center py-0.5">
                               <span className="text-[8px] text-[#C0A062] font-bold uppercase">Cashback</span>
                            </div>
                         )}
                         {record.billValue === 0 && ( /* Indicator for redemption record */
                            <div className="absolute inset-0 bg-red-500/10 flex items-center justify-center">
                               <RefreshCw className="text-red-500" size={24} />
                            </div>
                         )}
                      </div>
                      <div className="flex-1">
                         <div className="flex justify-between items-start">
                            <h4 className="font-bold text-[#0F172A] text-sm leading-tight">{record.restaurantName}</h4>
                            <div className="flex flex-col items-end">
                              {record.savedValue > 0 && (
                                <span className="text-[#059669] text-xs font-bold bg-[#ECFDF5] px-2 py-0.5 rounded-full mb-1">
                                    + R$ {record.savedValue}
                                </span>
                              )}
                            </div>
                         </div>
                         <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                               <Star key={i} size={10} fill={i < record.rating ? "#C0A062" : "transparent"} stroke={i < record.rating ? "#C0A062" : "#CBD5E1"} />
                            ))}
                         </div>
                         <div className="flex justify-between items-end mt-2">
                            <span className="text-[10px] text-gray-400">{new Date(record.date).toLocaleDateString('pt-BR')}</span>
                            <div className="text-right">
                               <span className="text-[10px] text-gray-400 font-medium block">Conta: R$ {record.billValue}</span>
                               {record.cashbackEarned > 0 && (
                                 <span className="text-[9px] text-[#C0A062] font-bold flex items-center justify-end gap-1">
                                    <RefreshCw size={8} /> + R$ {record.cashbackEarned.toFixed(2)}
                                 </span>
                               )}
                            </div>
                         </div>
                      </div>
                   </div>
                ))
             )}
          </div>
       </div>
    </div>
  );
};
