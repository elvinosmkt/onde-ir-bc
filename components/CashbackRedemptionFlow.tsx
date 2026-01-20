
import React, { useState, useEffect } from 'react';
import { CashbackBalance } from '../types';
import { X, QrCode, Wallet, ArrowRight, CheckCircle2, Store, Receipt } from 'lucide-react';

interface CashbackRedemptionFlowProps {
  balance: CashbackBalance;
  onClose: () => void;
  onSuccess: (amountUsed: number) => void;
}

export const CashbackRedemptionFlow: React.FC<CashbackRedemptionFlowProps> = ({ balance, onClose, onSuccess }) => {
  const [step, setStep] = useState<'input' | 'scanner' | 'success'>('input');
  const [billValue, setBillValue] = useState('');
  const [redeemableAmount, setRedeemableAmount] = useState(0);

  // Scanner Simulation
  useEffect(() => {
    if (step === 'scanner') {
      const timer = setTimeout(() => {
        setStep('success');
        onSuccess(redeemableAmount);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // Calculate redeemable amount based on input
  useEffect(() => {
    const bill = parseFloat(billValue.replace(',', '.'));
    if (!isNaN(bill) && bill > 0) {
      // Logic: You can pay up to the total bill or your total balance, whichever is lower
      setRedeemableAmount(Math.min(bill, balance.balance));
    } else {
      setRedeemableAmount(0);
    }
  }, [billValue, balance.balance]);

  const handleStartScan = () => {
    if (redeemableAmount <= 0) return;
    setStep('scanner');
  };

  if (step === 'input') {
    return (
      <div className="fixed inset-0 z-[100] bg-white flex flex-col animate-in slide-in-from-bottom duration-300">
        <div className="bg-[#0F172A] p-6 text-white shrink-0">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-lg font-bold">Usar Cashback</h2>
            <button onClick={onClose} className="p-2 bg-white/10 rounded-full hover:bg-white/20">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                <Store size={24} className="text-[#C0A062]" />
             </div>
             <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Restaurante</p>
                <h3 className="text-xl font-bold">{balance.restaurantName}</h3>
             </div>
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
           
           {/* Balance Card */}
           <div className="bg-gradient-to-br from-[#F8FAFC] to-[#F1F5F9] border border-gray-200 p-6 rounded-2xl mb-8 relative overflow-hidden">
              <div className="absolute right-[-10px] top-[-10px] w-20 h-20 bg-[#059669]/10 rounded-full blur-xl"></div>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-wide mb-1">Seu Saldo Disponível</p>
              <p className="text-4xl font-bold text-[#059669]">R$ {balance.balance.toFixed(2)}</p>
           </div>

           <div className="space-y-6">
              <div>
                 <label className="text-sm font-bold text-[#0F172A] mb-2 block">Qual o valor total da conta?</label>
                 <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">R$</span>
                    <input 
                      type="number"
                      placeholder="0.00"
                      className="w-full h-16 bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 text-xl font-bold text-[#0F172A] focus:ring-2 focus:ring-[#0F172A] outline-none transition-all"
                      value={billValue}
                      onChange={(e) => setBillValue(e.target.value)}
                      autoFocus
                    />
                 </div>
              </div>

              {redeemableAmount > 0 && (
                <div className="bg-[#FFFBEB] border border-[#FCD34D] rounded-xl p-4 flex justify-between items-center animate-in fade-in slide-in-from-top-2">
                   <div>
                      <p className="text-[#B45309] text-xs font-bold uppercase tracking-wide">Desconto a aplicar</p>
                      <p className="text-[#0F172A] font-bold text-lg">R$ {redeemableAmount.toFixed(2)}</p>
                   </div>
                   <div className="text-right">
                      <p className="text-[#B45309] text-xs font-bold uppercase tracking-wide">Saldo Restante</p>
                      <p className="text-gray-500 font-bold text-sm">R$ {(balance.balance - redeemableAmount).toFixed(2)}</p>
                   </div>
                </div>
              )}
           </div>

           <div className="mt-auto">
              <button 
                onClick={handleStartScan}
                disabled={redeemableAmount <= 0}
                className="w-full bg-[#0F172A] text-white h-16 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 hover:bg-[#1E293B] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <QrCode size={20} />
                Ler QR Code para Pagar
              </button>
              <p className="text-center text-xs text-gray-400 mt-4">
                 Escaneie o código do estabelecimento para abater o valor.
              </p>
           </div>
        </div>
      </div>
    );
  }

  if (step === 'scanner') {
    return (
      <div className="fixed inset-0 z-[100] bg-black text-white flex flex-col">
        <div className="p-6 flex justify-between items-center bg-black/50 backdrop-blur-md">
          <h2 className="text-lg font-bold">Validar Desconto</h2>
          <button onClick={() => setStep('input')} className="p-2 bg-white/10 rounded-full">
            <X size={20} />
          </button>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
           <div className="w-72 h-72 border-2 border-[#059669] rounded-3xl relative overflow-hidden shadow-[0_0_50px_rgba(5,150,105,0.3)]">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#059669]/20 to-transparent animate-scan h-full w-full"></div>
              {/* Corner markers */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#059669] rounded-tl-xl"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#059669] rounded-tr-xl"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#059669] rounded-bl-xl"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#059669] rounded-br-xl"></div>
           </div>
           
           <div className="mt-8 text-center bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
              <p className="text-[#059669] font-bold text-lg mb-0.5">R$ {redeemableAmount.toFixed(2)}</p>
              <p className="text-gray-400 text-xs">Valor a ser abatido</p>
           </div>
        </div>

        {/* Simulating Camera Feed */}
        <div className="absolute inset-0 -z-10 bg-gray-900">
           <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop')] bg-cover opacity-30 blur-sm"></div>
        </div>
      </div>
    );
  }

  // SUCCESS STEP
  return (
    <div className="fixed inset-0 z-[100] bg-[#059669] flex flex-col items-center justify-center p-6 text-center animate-in zoom-in duration-300">
       <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-[#059669] p-8 pb-12 relative">
             <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg mb-4 animate-bounce-short">
                <CheckCircle2 size={40} className="text-[#059669]" />
             </div>
             <h2 className="text-white font-bold text-2xl">Pagamento Autorizado!</h2>
             <p className="text-white/80 text-sm mt-1">Mostre esta tela ao atendente</p>
             
             {/* Rip effect */}
             <div className="absolute -bottom-2 left-0 right-0 h-4 bg-transparent bg-[radial-gradient(circle,transparent_0.5rem,white_0.5rem)] bg-[length:1rem_1rem] bg-[position:0.5rem_0]"></div>
          </div>
          
          <div className="p-8 pt-6 bg-white relative">
             <div className="space-y-6">
                <div>
                   <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Restaurante</p>
                   <h3 className="text-lg font-bold text-[#0F172A]">{balance.restaurantName}</h3>
                </div>
                
                <div className="py-4 border-y border-dashed border-gray-200">
                   <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-500 text-sm">Valor da Conta</span>
                      <span className="text-[#0F172A] font-bold">R$ {parseFloat(billValue).toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between items-center text-[#059669]">
                      <span className="font-bold text-sm">Desconto Cashback</span>
                      <span className="font-bold">- R$ {redeemableAmount.toFixed(2)}</span>
                   </div>
                </div>

                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                   <span className="text-gray-500 text-sm font-bold">A Pagar</span>
                   <span className="text-[#0F172A] text-xl font-bold">R$ {(parseFloat(billValue) - redeemableAmount).toFixed(2)}</span>
                </div>
             </div>

             <button 
               onClick={onClose}
               className="w-full mt-8 border border-gray-200 text-gray-600 font-bold py-4 rounded-xl hover:bg-gray-50 transition-colors uppercase tracking-wide text-sm"
             >
               Fechar Comprovante
             </button>
             
             <p className="text-[10px] text-gray-300 mt-4 font-mono">{new Date().toLocaleString('pt-BR')} • ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
          </div>
       </div>
    </div>
  );
};
