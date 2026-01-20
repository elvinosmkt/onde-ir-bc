
import React from 'react';
import { Home, Ticket, MapPin, ShoppingBag } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User | null;
  onNavigate: (path: string) => void;
  currentPath: string;
  onLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentUser, 
  onNavigate, 
  currentPath, 
  onLogin
}) => {
  const isActive = (path: string) => currentPath === path ? 'text-[#0F172A] font-semibold' : 'text-gray-400 font-normal hover:text-gray-600';

  return (
    <>
      {/* Top Header - Transparent/Glass */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md z-40 flex items-center justify-between px-6 border-b border-gray-100/50 shadow-sm transition-all duration-300">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('/')}>
           <div className="w-8 h-8 bg-[#0F172A] rounded-lg flex items-center justify-center text-white shadow-lg shadow-[#0F172A]/20">
              <MapPin size={18} strokeWidth={2.5} />
           </div>
           <span className="font-bold text-lg tracking-tight text-[#0F172A]">ONDE IR <span className="text-[#C0A062] font-serif italic">BC</span></span>
        </div>
        
        {!currentUser ? (
           <button 
              onClick={onLogin}
              className="text-[#0F172A] font-medium text-xs border border-[#0F172A] px-4 py-1.5 rounded-full hover:bg-[#0F172A] hover:text-white transition-all"
            >
              Entrar
            </button>
        ) : (
          <div className="w-8 h-8 rounded-full bg-gray-100 overflow-hidden border border-gray-200">
             <img src={currentUser.avatarUrl} className="w-full h-full object-cover" alt="Profile" />
          </div>
        )}
      </header>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 z-50 flex justify-between items-center px-6 pb-safe shadow-[0_-5px_30px_rgba(0,0,0,0.04)]">
        
        {/* Início */}
        <button onClick={() => onNavigate('/')} className={`flex flex-col items-center justify-center w-1/4 gap-1.5 transition-colors group ${isActive('/')}`}>
          <div className={`p-1 rounded-xl transition-all ${currentPath === '/' ? 'bg-gray-50' : ''}`}>
             <Home size={22} strokeWidth={currentPath === '/' ? 2.5 : 1.5} className="group-active:scale-90 transition-transform" />
          </div>
          <span className="text-[10px] tracking-wide">Início</span>
        </button>
        
        {/* Vouchers (Wallet) */}
        <button onClick={() => onNavigate('/wallet')} className={`flex flex-col items-center justify-center w-1/4 gap-1.5 transition-colors group ${isActive('/wallet')}`}>
          <div className={`p-1 rounded-xl transition-all ${currentPath === '/wallet' ? 'bg-gray-50' : ''}`}>
             <Ticket size={22} strokeWidth={currentPath === '/wallet' ? 2.5 : 1.5} className="group-active:scale-90 transition-transform" />
          </div>
          <span className="text-[10px] tracking-wide">Vouchers</span>
        </button>

        {/* Onde Fui (History) */}
        <button onClick={() => onNavigate('/history')} className={`flex flex-col items-center justify-center w-1/4 gap-1.5 transition-colors group ${isActive('/history')}`}>
          <div className={`p-1 rounded-xl transition-all ${currentPath === '/history' ? 'bg-gray-50' : ''}`}>
             <MapPin size={22} strokeWidth={currentPath === '/history' ? 2.5 : 1.5} className="group-active:scale-90 transition-transform" />
          </div>
          <span className="text-[10px] tracking-wide">Onde Fui</span>
        </button>

        {/* Compre (Access) */}
        <button onClick={() => onNavigate('/buy')} className={`flex flex-col items-center justify-center w-1/4 gap-1.5 transition-colors group ${isActive('/buy')}`}>
          <div className={`rounded-full p-1.5 ${currentPath === '/buy' ? 'bg-[#C0A062] text-white shadow-lg shadow-[#C0A062]/30' : 'bg-gray-50 text-gray-400'}`}>
             <ShoppingBag size={20} strokeWidth={2} className="group-active:scale-90 transition-transform" />
          </div>
          <span className={`text-[10px] tracking-wide ${currentPath === '/buy' ? 'text-[#C0A062] font-bold' : 'text-gray-400'}`}>Compre</span>
        </button>
      </nav>
    </>
  );
};
