import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, MapPin, UserPlus, LogIn } from 'lucide-react';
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
      <div className="fixed inset-0 z-[60] bg-white flex flex-col">
        <div className="bg-[#0F172A] h-14 flex items-center px-4 justify-between">
           <button onClick={onClose} className="text-white">
             <ArrowLeft size={24} />
           </button>
           <span className="text-white font-semibold text-sm uppercase tracking-wide">Login</span>
           <div className="w-6"></div> {/* Spacer */}
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center px-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="mb-10 text-center">
             <div className="inline-flex items-center justify-center gap-2 mb-2">
                <MapPin size={32} className="text-[#0F172A]" strokeWidth={2.5} />
             </div>
             <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Bem-vindo de volta!</h1>
             <p className="text-gray-400 text-sm mt-1">Acesse sua conta para utilizar seus benefícios.</p>
           </div>

           <form onSubmit={handleLoginSubmit} className="w-full max-w-sm space-y-4">
             <div>
               <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1 mb-1 block">Email</label>
               <input 
                 type="email" 
                 required
                 placeholder="seu@email.com"
                 className="w-full h-14 px-4 rounded-xl border border-gray-300 text-base focus:ring-2 focus:ring-[#0F172A] focus:border-transparent outline-none transition-all placeholder:text-gray-300"
                 value={email}
                 onChange={e => setEmail(e.target.value)}
               />
             </div>
             <div>
               <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1 mb-1 block">Senha</label>
               <input 
                 type="password" 
                 required
                 placeholder="Sua senha"
                 className="w-full h-14 px-4 rounded-xl border border-gray-300 text-base focus:ring-2 focus:ring-[#0F172A] focus:border-transparent outline-none transition-all placeholder:text-gray-300"
                 value={password}
                 onChange={e => setPassword(e.target.value)}
               />
             </div>
             
             <div className="text-right">
                <button type="button" className="text-xs text-gray-400 hover:text-[#0F172A]">Esqueceu a senha?</button>
             </div>

             <button 
               type="submit"
               disabled={loading}
               className="w-full h-14 bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-lg rounded-full shadow-lg transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wide flex items-center justify-center gap-2 mt-4"
             >
               {loading ? 'Entrando...' : (
                 <>
                   <LogIn size={20} /> Entrar
                 </>
               )}
             </button>
           </form>

           <div className="mt-12 text-center">
              <p className="text-gray-400 text-sm mb-3">Ainda não é membro?</p>
              <button 
                onClick={() => setView('register')}
                className="text-[#C0A062] font-bold text-sm uppercase tracking-wider border border-[#C0A062] rounded-full px-6 py-2 hover:bg-[#C0A062] hover:text-white transition-all"
              >
                Criar minha conta
              </button>
           </div>
        </div>
      </div>
    );
  }

  // REGISTRATION VIEW
  return (
    <div className="fixed inset-0 z-[60] bg-[#F9FAFB] flex flex-col overflow-y-auto">
       <div className="bg-[#0F172A] h-16 shrink-0 flex items-center px-4 sticky top-0 z-10 shadow-md justify-between">
         <button onClick={() => setView('login')} className="text-white p-2">
           <ArrowLeft size={24} />
         </button>
         <span className="text-white font-semibold text-sm uppercase tracking-wide">Novo Cadastro</span>
         <div className="w-6"></div>
      </div>

      <div className="p-6 pb-24 max-w-lg mx-auto w-full animate-in slide-in-from-right duration-300">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6 text-center">
            <h3 className="text-[#0F172A] font-bold text-lg mb-1">Crie sua conta</h3>
            <p className="text-gray-500 text-sm">Preencha seus dados para liberar seu acesso exclusivo.</p>
         </div>

         <form onSubmit={handleRegisterSubmit} className="space-y-4">
            
            <input 
                 type="email" 
                 required
                 placeholder="Seu melhor email"
                 className="w-full h-14 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0F172A] outline-none"
                 value={email}
                 onChange={e => setEmail(e.target.value)}
            />

            <div className="space-y-4">
               <input 
                  type="password" 
                  placeholder="Crie uma Senha" 
                  className="w-full h-14 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0F172A] outline-none"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
               />
               <input 
                  type="password" 
                  placeholder="Confirme sua Senha" 
                  className="w-full h-14 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0F172A] outline-none"
                  required
               />
            </div>

            <hr className="border-gray-200 my-6" />

            <input 
              type="text" 
              placeholder="Nome Completo" 
              className="w-full h-14 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0F172A] outline-none"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              required
            />
            
            <input 
              type="tel" 
              placeholder="Número de telefone" 
              className="w-full h-14 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0F172A] outline-none"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
              required
            />

             <input 
              type="text" 
              placeholder="CPF" 
              className="w-full h-14 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0F172A] outline-none"
              value={formData.cpf}
              onChange={e => setFormData({...formData, cpf: e.target.value})}
              required
            />

            <div className="grid grid-cols-2 gap-4">
               <input 
                type="date" 
                placeholder="Data de Nasc." 
                className="w-full h-14 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0F172A] outline-none text-gray-500"
                value={formData.birth}
                onChange={e => setFormData({...formData, birth: e.target.value})}
                required
              />
              <select 
                className="w-full h-14 px-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0F172A] outline-none bg-white text-gray-500"
                value={formData.gender}
                onChange={e => setFormData({...formData, gender: e.target.value})}
              >
                <option>Masculino</option>
                <option>Feminino</option>
                <option>Outro</option>
              </select>
            </div>

            <div className="flex items-center gap-3 pt-2">
               <input 
                type="checkbox" 
                id="terms" 
                className="w-5 h-5 text-[#0F172A] rounded focus:ring-[#0F172A]"
                checked={formData.terms}
                onChange={e => setFormData({...formData, terms: e.target.checked})}
              />
               <label htmlFor="terms" className="text-sm text-gray-600">
                 Declaro que li e aceito os <span className="text-[#00477E] font-bold">termos de uso</span>
               </label>
            </div>

            <button 
               type="submit"
               disabled={loading}
               className="w-full h-14 bg-[#10B981] hover:bg-[#059669] text-white font-bold text-lg rounded-full shadow-lg shadow-emerald-100 transition-all active:scale-[0.98] mt-6 flex items-center justify-center gap-2 uppercase tracking-wide"
             >
               {loading ? 'Cadastrando...' : (
                 <>
                   <UserPlus size={20} /> Finalizar Cadastro
                 </>
               )}
             </button>

             <div className="text-center pt-4 pb-8">
                <button type="button" onClick={() => setView('login')} className="text-[#00477E] text-sm font-bold border border-[#00477E] rounded-full px-6 py-2">
                  Já sou cadastrado
                </button>
             </div>
         </form>
      </div>
    </div>
  );
};