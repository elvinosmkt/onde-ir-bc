import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, MapPin, UserPlus, LogIn, Wine } from 'lucide-react';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
  onClose: () => void;
  initialView?: 'login' | 'register';
}

export const Auth: React.FC<AuthProps> = ({ onLogin, onClose, initialView = 'login' }) => {
  const [view, setView] = useState<'login' | 'register'>(initialView); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    cpf: '',
    birth: '',
    gender: 'Masculino',
    terms: false
  });

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate Login
    setTimeout(() => {
      setLoading(false);
      // Create mock user
      const newUser: User = {
        id: 'u1-logged',
        name: 'Usuário Membro',
        email: email,
        role: 'user' as any,
        avatarUrl: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=0F172A&color=fff`,
        credits: 100,
        hasAccess: true // Simulating a paid user logging in
      };
      onLogin(newUser);
    }, 1500);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.terms) {
      alert("Você precisa aceitar os termos.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Create mock user
      const newUser: User = {
        id: Math.random().toString(),
        name: formData.name || 'Novo Membro',
        email: email,
        role: 'user' as any,
        avatarUrl: `https://ui-avatars.com/api/?name=${formData.name}&background=0F172A&color=fff`,
        credits: 0,
        hasAccess: true // Assuming immediate access after registration/payment flow
      };
      onLogin(newUser);
    }, 1500);
  };

  // LOGIN VIEW
  if (view === 'login') {
    return (
      <div className="fixed inset-0 z-[60] bg-[#F5F2ED] flex flex-col">
        <div className="bg-[#4B0002] h-14 flex items-center px-4 justify-between shadow-lg">
           <button onClick={onClose} className="text-white">
             <ArrowLeft size={24} />
           </button>
           <span className="text-white font-serif font-black italic tracking-tighter text-lg">2Wine</span>
           <div className="w-6"></div> {/* Spacer */}
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center px-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="mb-10 text-center">
             <div className="inline-flex items-center justify-center gap-2 mb-4">
                <Wine size={48} strokeWidth={1.5} className="text-[#4B0002]" />
             </div>
             <h1 className="text-3xl font-serif italic font-bold text-[#4B0002] tracking-tight">Bem-vindo à Adega.</h1>
             <p className="text-gray-500 text-sm mt-2 max-w-[240px] mx-auto">Acesse sua conta para degustar seus benefícios exclusivos.</p>
           </div>

           <form onSubmit={handleLoginSubmit} className="w-full max-w-sm space-y-4">
             <div>
               <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] ml-1 mb-1.5 block">Email</label>
               <input 
                 type="email" 
                 required
                 placeholder="seu@degustador.com"
                 className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-white text-base focus:ring-2 focus:ring-[#4B0002] focus:border-transparent outline-none transition-all placeholder:text-gray-300 shadow-sm"
                 value={email}
                 onChange={e => setEmail(e.target.value)}
               />
             </div>
             <div>
               <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] ml-1 mb-1.5 block">Senha</label>
               <input 
                 type="password" 
                 required
                 placeholder="Seu código secreto"
                 className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-white text-base focus:ring-2 focus:ring-[#4B0002] focus:border-transparent outline-none transition-all placeholder:text-gray-300 shadow-sm"
                 value={password}
                 onChange={e => setPassword(e.target.value)}
               />
             </div>
             
             <div className="text-right">
                <button type="button" className="text-[10px] font-bold uppercase tracking-widest text-[#C0A062] hover:text-[#4B0002]">Esqueci minha senha</button>
             </div>

             <button 
               type="submit"
               disabled={loading}
               className="w-full h-14 bg-[#4B0002] hover:bg-[#600002] text-white font-bold text-[10px] uppercase tracking-[0.3em] rounded-full shadow-xl shadow-red-950/20 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
             >
               {loading ? 'Entrando...' : (
                 <>
                    Entrar <LogIn size={16} />
                 </>
               )}
             </button>
           </form>

           <div className="mt-16 text-center">
              <p className="text-gray-400 text-[10px] uppercase tracking-widest mb-4">Ainda não é membro?</p>
              <button 
                onClick={() => setView('register')}
                className="text-[#C0A062] font-bold text-[10px] uppercase tracking-[0.2em] border border-[#C0A062] rounded-full px-8 py-3 hover:bg-[#C0A062] hover:text-white transition-all shadow-sm"
              >
                Tornar-se Membro
              </button>
           </div>
        </div>
      </div>
    );
  }

  // REGISTRATION VIEW
  return (
    <div className="fixed inset-0 z-[60] bg-[#F5F2ED] flex flex-col overflow-y-auto">
       <div className="bg-[#4B0002] h-16 shrink-0 flex items-center px-4 sticky top-0 z-10 shadow-md justify-between">
         <button onClick={() => setView('login')} className="text-white p-2">
           <ArrowLeft size={24} />
         </button>
         <span className="text-white font-serif font-black italic tracking-tighter text-xl">2Wine</span>
         <div className="w-6"></div>
      </div>

      <div className="p-6 pb-24 max-w-lg mx-auto w-full animate-in slide-in-from-right duration-300">
         <div className="bg-white p-8 rounded-3xl shadow-xl shadow-red-950/5 border border-gray-50 mb-8 text-center">
            <h3 className="text-[#4B0002] font-serif italic text-2xl mb-2">Crie sua conta</h3>
            <p className="text-gray-500 text-sm font-light">Preencha seus dados para entrar no Círculo de Sommeliers.</p>
         </div>

         <form onSubmit={handleRegisterSubmit} className="space-y-4">
            
            <input 
                 type="email" 
                 required
                 placeholder="Seu melhor email"
                 className="w-full h-14 px-5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#4B0002] outline-none shadow-sm"
                 value={email}
                 onChange={e => setEmail(e.target.value)}
            />

            <div className="space-y-4">
               <input 
                  type="password" 
                  placeholder="Crie uma Senha" 
                  className="w-full h-14 px-5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#4B0002] outline-none shadow-sm"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
               />
               <input 
                  type="password" 
                  placeholder="Confirme sua Senha" 
                  className="w-full h-14 px-5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#4B0002] outline-none shadow-sm"
                  required
               />
            </div>

            <div className="h-px bg-gray-100 my-8" />

            <input 
              type="text" 
              placeholder="Nome Completo" 
              className="w-full h-14 px-5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#4B0002] outline-none shadow-sm"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              required
            />
            
            <input 
              type="tel" 
              placeholder="Número de telefone" 
              className="w-full h-14 px-5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#4B0002] outline-none shadow-sm"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
              required
            />

             <input 
              type="text" 
              placeholder="CPF" 
              className="w-full h-14 px-5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#4B0002] outline-none shadow-sm"
              value={formData.cpf}
              onChange={e => setFormData({...formData, cpf: e.target.value})}
              required
            />

            <div className="grid grid-cols-2 gap-4">
               <input 
                type="date" 
                placeholder="Data de Nasc." 
                className="w-full h-14 px-5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#4B0002] outline-none text-gray-500 shadow-sm"
                value={formData.birth}
                onChange={e => setFormData({...formData, birth: e.target.value})}
                required
              />
              <select 
                className="w-full h-14 px-5 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#4B0002] outline-none bg-white text-gray-500 shadow-sm"
                value={formData.gender}
                onChange={e => setFormData({...formData, gender: e.target.value})}
              >
                <option>Masculino</option>
                <option>Feminino</option>
                <option>Outro</option>
              </select>
            </div>

            <div className="flex items-center gap-3 pt-4">
               <input 
                type="checkbox" 
                id="terms" 
                className="w-5 h-5 text-[#4B0002] rounded focus:ring-[#4B0002]"
                checked={formData.terms}
                onChange={e => setFormData({...formData, terms: e.target.checked})}
              />
               <label htmlFor="terms" className="text-xs text-gray-600 leading-relaxed">
                 Declaro que li e aceito os <span className="text-[#C0A062] font-bold">termos de uso</span> e a <span className="text-[#C0A062] font-bold">política de privacidade</span>
               </label>
            </div>

            <button 
               type="submit"
               disabled={loading}
               className="w-full h-14 bg-[#4B0002] hover:bg-[#600002] text-white font-bold text-[10px] uppercase tracking-[0.2em] rounded-full shadow-xl shadow-red-950/20 transition-all active:scale-[0.98] mt-8 flex items-center justify-center gap-2"
             >
               {loading ? 'Cadastrando...' : (
                 <>
                   Finalizar Cadastro <UserPlus size={16} />
                 </>
               )}
             </button>

             <div className="text-center pt-6 pb-8">
                <button type="button" onClick={() => setView('login')} className="text-[#4B0002] text-[10px] font-bold uppercase tracking-[0.2em] border-b border-[#4B0002] pb-1">
                  Já sou cadastrado
                </button>
             </div>
         </form>
      </div>
    </div>
  );
};