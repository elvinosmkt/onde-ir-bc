
import React, { useState, useEffect } from 'react';
import { Coupon, Review, ValidationRecord } from '../types';
import { QrCode, CheckCircle2, Star, MessageSquare, ThumbsUp, X, Clock, AlertCircle, DollarSign, Wallet, RefreshCw } from 'lucide-react';
import { MOCK_REVIEWS } from '../constants';

interface ValidationFlowProps {
  coupon: Coupon;
  onClose: () => void;
  onSuccess: (code: string) => void;
  onReviewSubmit?: (record: ValidationRecord) => void;
}

export const ValidationFlow: React.FC<ValidationFlowProps> = ({ coupon, onClose, onSuccess, onReviewSubmit }) => {
  const [step, setStep] = useState<'scanner' | 'validated'>('scanner');
  const [validationMode, setValidationMode] = useState<'qr' | 'manual'>('qr');
  const [manualCode, setManualCode] = useState('');
  const [validationCode, setValidationCode] = useState('');
  const [validationTime, setValidationTime] = useState('');
  const [activeTab, setActiveTab] = useState<'ticket' | 'comments' | 'rate'>('ticket');
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);

  // Rate Form State
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [billValue, setBillValue] = useState('');
  const [savedValue, setSavedValue] = useState('');
  
  // Cashback State
  const CASHBACK_PERCENTAGE = 0.05; // 5%
  const [estimatedCashback, setEstimatedCashback] = useState(0);

  // Simulation of QR Scanning
  useEffect(() => {
    if (step === 'scanner' && validationMode === 'qr') {
      const timer = setTimeout(() => {
        handleScanSuccess();
      }, 4000); // Simulate 4s scanning
      return () => clearTimeout(timer);
    }
  }, [step, validationMode]);

  // Update cashback when bill value changes
  useEffect(() => {
    const bill = parseFloat(billValue.replace(',', '.'));
    if (!isNaN(bill) && bill > 0) {
      setEstimatedCashback(bill * CASHBACK_PERCENTAGE);
    } else {
      setEstimatedCashback(0);
    }
  }, [billValue]);

  const handleScanSuccess = () => {
    const code = 'V-' + Math.floor(10000 + Math.random() * 90000);
    const now = new Date();
    setValidationCode(code);
    setValidationTime(now.toLocaleTimeString('pt-BR'));
    setStep('validated');
    onSuccess(code); // Trigger parent update
  };

  const handleManualValidation = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualCode.length >= 4) {
       handleScanSuccess();
    } else {
       alert("O código do estabelecimento deve ter pelo menos 4 dígitos.");
    }
  };

  const getRatingLabel = (stars: number) => {
    switch (stars) {
      case 1: return "Ruim";
      case 2: return "Poderia melhorar";
      case 3: return "Bom";
      case 4: return "Muito bom";
      case 5: return "Excelente";
      default: return "Toque nas estrelas";
    }
  };

  const handleSubmitEvaluation = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert strings to numbers safely
    const bill = parseFloat(billValue.replace(',', '.'));
    const saved = parseFloat(savedValue.replace(',', '.'));

    if (isNaN(bill) || isNaN(saved)) {
      alert("Por favor, insira valores válidos.");
      return;
    }

    const record: ValidationRecord = {
      id: Math.random().toString(),
      userId: coupon.userId,
      restaurantName: coupon.promotion.restaurantName,
      restaurantImage: coupon.promotion.imageUrl,
      restaurantId: coupon.promotion.restaurantId,
      date: new Date().toISOString(),
      rating,
      billValue: bill,
      savedValue: saved,
      cashbackEarned: estimatedCashback,
      comment
    };

    if (onReviewSubmit) {
      onReviewSubmit(record);
      alert(`Avaliação salva! Você economizou R$ ${savedValue} e ganhou R$ ${estimatedCashback.toFixed(2)} de cashback!`);
      onClose();
    }
  };

  if (step === 'scanner') {
    return (
      <div className="fixed inset-0 z-[100] bg-[#1A1A1A] text-white flex flex-col">
        <div className="p-6 flex justify-between items-center bg-black/20 backdrop-blur-md">
          <div className="flex flex-col">
             <h2 className="text-lg font-bold font-serif italic">Validar Experiência</h2>
             <p className="text-[10px] text-gray-400 tracking-wider">ESTABELECIMENTO: {coupon.promotion.restaurantName.toUpperCase()}</p>
          </div>
          <button onClick={onClose} className="p-2 bg-white/10 rounded-full">
            <X size={20} />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="flex px-6 gap-2 mt-4">
           <button 
             onClick={() => setValidationMode('qr')}
             className={`flex-1 py-1 px-3 text-[10px] font-bold uppercase rounded-full border transition-all ${validationMode === 'qr' ? 'bg-[#C0A062] border-[#C0A062] text-black' : 'border-white/10 text-white/50'}`}
           >
             QR CODE
           </button>
           <button 
             onClick={() => setValidationMode('manual')}
             className={`flex-1 py-1 px-3 text-[10px] font-bold uppercase rounded-full border transition-all ${validationMode === 'manual' ? 'bg-[#C0A062] border-[#C0A062] text-black' : 'border-white/10 text-white/50'}`}
           >
             CÓDIGO MANUAL
           </button>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
           {validationMode === 'qr' ? (
             <>
               <div className="w-72 h-72 border-2 border-[#C0A062] rounded-3xl relative overflow-hidden shadow-[0_0_50px_rgba(192,160,98,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#C0A062]/20 to-transparent animate-scan h-full w-full"></div>
                  {/* Corner markers */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#C0A062] rounded-tl-xl"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#C0A062] rounded-tr-xl"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#C0A062] rounded-bl-xl"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#C0A062] rounded-br-xl"></div>
               </div>
               <p className="mt-8 text-gray-400 text-sm text-center animate-pulse">Aponte para o QR Code no balcão...</p>
             </>
           ) : (
             <form onSubmit={handleManualValidation} className="w-full max-w-xs text-center space-y-6">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                   <QrCode size={32} className="text-[#C0A062]" />
                </div>
                <div>
                   <h3 className="text-xl font-bold mb-2">Código do Local</h3>
                   <p className="text-xs text-gray-400">Peça o código de 4 ou 5 dígitos para o atendente da casa.</p>
                </div>
                <input 
                  type="text" 
                  placeholder="DIGITE O CÓDIGO AQUI"
                  className="w-full text-center bg-transparent border-b-2 border-[#C0A062] py-4 text-3xl font-mono focus:outline-none tracking-[0.3em] placeholder:text-white/10"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                  autoFocus
                />
                <button 
                  type="submit"
                  className="w-full bg-[#C0A062] text-black font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95 uppercase tracking-widest text-xs"
                >
                  Validar Código
                </button>
             </form>
           )}
        </div>

        {/* Simulating Camera Feed only for QR */}
        {validationMode === 'qr' && (
          <div className="absolute inset-0 -z-10 bg-gray-900">
             <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?w=800&auto=format&fit=crop')] bg-cover opacity-30 blur-sm"></div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-[#FAFAFA] flex flex-col animate-in slide-in-from-bottom duration-300">
      {/* Header */}
      <div className="bg-[#0F172A] px-6 pt-12 pb-6 text-white shadow-lg shrink-0">
         <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h1 className="text-xl font-bold">{coupon.promotion.restaurantName}</h1>
              <p className="text-white/60 text-xs">Voucher validado com sucesso</p>
            </div>
            <button onClick={onClose} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
              <X size={20} />
            </button>
         </div>
      </div>

      {/* Tabs Header */}
      <div className="flex bg-white shadow-sm border-b border-gray-100 shrink-0">
        <button 
          onClick={() => setActiveTab('ticket')}
          className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'ticket' ? 'border-[#0F172A] text-[#0F172A]' : 'border-transparent text-gray-400'}`}
        >
          Validação
        </button>
        <button 
          onClick={() => setActiveTab('comments')}
          className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'comments' ? 'border-[#0F172A] text-[#0F172A]' : 'border-transparent text-gray-400'}`}
        >
          Comentários
        </button>
        <button 
          onClick={() => setActiveTab('rate')}
          className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'rate' ? 'border-[#0F172A] text-[#0F172A]' : 'border-transparent text-gray-400'}`}
        >
          Avaliar
        </button>
      </div>

      {/* Tabs Content */}
      <div className="flex-1 overflow-y-auto p-6">
        
        {/* TAB 1: VALIDATION TICKET */}
        {activeTab === 'ticket' && (
          <div className="animate-in fade-in duration-300 flex flex-col h-full justify-center">
             <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
                <div className="bg-[#059669] p-6 text-center text-white relative overflow-hidden">
                   <div className="absolute inset-0 bg-white/10 opacity-30" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
                   <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-bounce-short">
                      <CheckCircle2 size={40} className="text-[#059669]" />
                   </div>
                   <h2 className="text-2xl font-bold mb-1">VALIDADO</h2>
                   <p className="text-white/80 text-xs uppercase tracking-wide">Apresente ao atendente</p>
                </div>
                
                <div className="p-8 text-center space-y-6">
                   <div>
                     <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">Código Único</p>
                     <p className="text-4xl font-mono font-bold text-[#0F172A] tracking-wider">{validationCode}</p>
                   </div>
                   
                   <div className="flex items-center justify-center gap-2 text-gray-500 bg-gray-50 py-2 px-4 rounded-full w-fit mx-auto">
                      <Clock size={14} />
                      <span className="text-sm font-medium">{validationTime}</span>
                   </div>

                   <div className="pt-4 border-t border-dashed border-gray-200">
                      <p className="text-xs text-gray-400">Mostre esta tela para o funcionário confirmar o uso do benefício.</p>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* TAB 2: COMMENTS */}
        {activeTab === 'comments' && (
          <div className="animate-in fade-in duration-300 space-y-4">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-[#0F172A] font-bold text-lg">O que estão falando</h3>
                <div className="flex items-center gap-1 bg-[#FDF8EF] px-3 py-1 rounded-full text-[#C0A062] font-bold text-sm">
                   <Star size={14} fill="currentColor" />
                   <span>4.8</span>
                </div>
             </div>
             
             {reviews.map((review) => (
               <div key={review.id} className="bg-white p-4 rounded-2xl border border-gray-50 shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                     <div className="flex items-center gap-3">
                        <img src={review.userAvatar} className="w-10 h-10 rounded-full bg-gray-100" />
                        <div>
                           <p className="font-bold text-[#0F172A] text-sm">{review.userName}</p>
                           <p className="text-[10px] text-gray-400">{new Date(review.date).toLocaleDateString('pt-BR')}</p>
                        </div>
                     </div>
                     <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} fill={i < review.rating ? "#C0A062" : "transparent"} stroke={i < review.rating ? "#C0A062" : "#CBD5E1"} />
                        ))}
                     </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
               </div>
             ))}
          </div>
        )}

        {/* TAB 3: RATE (UPDATED WITH ECONOMY FIELDS) */}
        {activeTab === 'rate' && (
          <div className="animate-in fade-in duration-300">
             <form onSubmit={handleSubmitEvaluation} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center mb-6">
                <h3 className="text-[#0F172A] font-bold text-lg mb-2">Como foi sua experiência?</h3>
                <p className="text-gray-500 text-sm mb-6">Registre sua economia e garanta seu cashback.</p>
                
                {/* 1. STAR RATING */}
                <div className="flex flex-col items-center mb-8">
                   <div className="flex justify-center gap-3 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="transition-transform hover:scale-110 focus:outline-none"
                        >
                           <Star 
                             size={32} 
                             fill={star <= rating ? "#C0A062" : "transparent"} 
                             stroke={star <= rating ? "#C0A062" : "#CBD5E1"}
                             strokeWidth={1.5}
                           />
                        </button>
                      ))}
                   </div>
                   <span className="text-[#C0A062] font-bold text-sm h-5 transition-all">
                     {getRatingLabel(rating)}
                   </span>
                </div>

                {/* 2. FINANCIAL INPUTS */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                   <div className="text-left">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Valor da Conta</label>
                      <div className="relative">
                         <DollarSign size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                         <input 
                           type="number" 
                           step="0.01"
                           placeholder="0.00"
                           className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-9 pr-4 text-[#0F172A] font-bold outline-none focus:ring-2 focus:ring-[#0F172A]/10 transition-all"
                           value={billValue}
                           onChange={e => setBillValue(e.target.value)}
                           required
                         />
                      </div>
                   </div>
                   <div className="text-left">
                      <label className="text-xs font-bold text-[#059669] uppercase tracking-wide mb-1.5 block">Economia</label>
                      <div className="relative">
                         <Wallet size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#059669]" />
                         <input 
                           type="number" 
                           step="0.01"
                           placeholder="0.00"
                           className="w-full bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl py-3 pl-9 pr-4 text-[#059669] font-bold outline-none focus:ring-2 focus:ring-[#059669]/20 transition-all placeholder:text-[#6EE7B7]"
                           value={savedValue}
                           onChange={e => setSavedValue(e.target.value)}
                           required
                         />
                      </div>
                   </div>
                </div>

                {/* CASHBACK PREVIEW */}
                {estimatedCashback > 0 && (
                  <div className="mb-6 bg-gradient-to-r from-[#0F172A] to-[#1E293B] rounded-xl p-4 flex items-center justify-between text-white shadow-lg shadow-blue-900/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <RefreshCw size={20} className="text-[#C0A062]" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wide text-gray-300">Cashback Gerado</p>
                        <p className="text-sm font-light">Para sua próxima visita</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className="block text-xl font-bold text-[#C0A062]">R$ {estimatedCashback.toFixed(2)}</span>
                       <span className="text-[10px] bg-[#C0A062] text-[#0F172A] px-2 py-0.5 rounded-full font-bold">5% de volta</span>
                    </div>
                  </div>
                )}

                {/* 3. COMMENT */}
                <div className="text-left mb-6">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Comentário</label>
                   <textarea
                     placeholder="Conte detalhes sobre o atendimento, comida e ambiente..."
                     className="w-full h-24 p-4 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#0F172A]/10 text-sm resize-none placeholder:text-gray-400 outline-none"
                     value={comment}
                     onChange={(e) => setComment(e.target.value)}
                     minLength={10}
                     required
                   />
                </div>

                <button 
                  type="submit"
                  disabled={rating === 0 || !billValue || !savedValue}
                  className="w-full bg-[#0F172A] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#1E293B] transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide text-sm flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={18} />
                  Salvar Avaliação
                </button>
             </form>
          </div>
        )}

      </div>
    </div>
  );
};
