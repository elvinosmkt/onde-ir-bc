
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { CouponWallet } from './components/CouponWallet';
import { PromotionCard } from './components/PromotionCard';
import { RestaurantDetail } from './components/RestaurantDetail';
import { Auth } from './components/Auth';
import { ValidationFlow } from './components/ValidationFlow';
import { CashbackRedemptionFlow } from './components/CashbackRedemptionFlow';
import { Profile } from './components/Profile';
import { BuyPlan } from './components/BuyPlan';
import { AdminDashboard } from './components/AdminDashboard'; // Importar novo painel
import { 
  MOCK_PROMOTIONS, 
  CATEGORIES,
  MOCK_VALIDATIONS,
  CITIES
} from './constants';
import { User, Promotion, Coupon, CouponStatus, ValidationRecord, CashbackBalance, UserRole, PromotionStatus } from './types';
import { Search, MapPin, CheckCircle2, Lock, ArrowLeft, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('/');
  const [user, setUser] = useState<User | null>(null);
  const [promotions, setPromotions] = useState<Promotion[]>(MOCK_PROMOTIONS);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'default' | 'distance'>('default');
  const [selectedCity, setSelectedCity] = useState<string>(CITIES[0]);
  
  // Economy/Validation History State
  const [validationHistory, setValidationHistory] = useState<ValidationRecord[]>(MOCK_VALIDATIONS);
  
  // Cashback State
  const [cashbackBalances, setCashbackBalances] = useState<CashbackBalance[]>([]);

  // Auth State
  const [showAuth, setShowAuth] = useState(false);
  const [authInitialView, setAuthInitialView] = useState<'login' | 'register'>('login');

  // Admin View State
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // Validation Flow State
  const [couponToValidate, setCouponToValidate] = useState<Coupon | null>(null);

  // Cashback Redemption State
  const [balanceToRedeem, setBalanceToRedeem] = useState<CashbackBalance | null>(null);

  const handleLoginClick = () => {
    setAuthInitialView('login');
    setShowAuth(true);
  };

  const handleBuyAccessClick = () => {
    if (user && !user.hasAccess) {
       alert("Simulação: Redirecionando para pagamento...");
       setUser({...user, hasAccess: true});
       return;
    }
    setAuthInitialView('register');
    setShowAuth(true);
  };

  const handleAuthSuccess = (newUser: User) => {
    setUser(newUser);
    setShowAuth(false);
    
    // Simulação: Se o email conter 'admin', dá permissão de admin para testes
    if (newUser.email.includes('admin')) {
      setUser({ ...newUser, role: UserRole.ADMIN });
    }

    if (currentPath === '/buy') {
        setCurrentPath('/');
    }
  };

  const handleUpdatePromotionStatus = (id: string, status: PromotionStatus) => {
    setPromotions(prev => prev.map(p => p.id === id ? { ...p, status } : p));
  };

  const handleSelectPromotion = (promotion: Promotion) => {
    setSelectedPromotion(promotion);
    window.scrollTo(0, 0);
  };

  const handlePurchase = (promotion: Promotion) => {
    if (!user) {
        handleLoginClick();
        return;
    }
    if (!user.hasAccess) {
       if(confirm("Você precisa ter o plano Onde Ir BC para usar este benefício. Deseja adquirir agora?")) {
           handleBuyAccessClick();
       }
       return;
    }

    const newCoupon: Coupon = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      promotion: promotion,
      status: CouponStatus.ACTIVE,
      purchasedAt: new Date().toISOString(),
      qrCodeData: `ondeirbc-${promotion.id}-${Date.now()}`
    };

    setCoupons(prev => [newCoupon, ...prev]);
    setSelectedPromotion(null);
    setCurrentPath('/wallet');
    alert(`Experiência validada! Apresente o cupom na sua carteira.`);
  };

  const handleValidationSuccess = (validationCode: string) => {
    if (couponToValidate) {
        setCoupons(prev => prev.map(c => {
          if (c.id === couponToValidate.id) {
            return { 
                ...c, 
                status: CouponStatus.USED, 
                usedAt: new Date().toISOString(),
                validationCode: validationCode
            };
          }
          return c;
        }));
    }
  };

  const handleReviewSubmit = (record: ValidationRecord) => {
    setValidationHistory(prev => [record, ...prev]);
    
    if (record.restaurantName && record.cashbackEarned > 0) {
      setCashbackBalances(prev => {
        const existing = prev.find(b => b.restaurantName === record.restaurantName);
        if (existing) {
          return prev.map(b => b.restaurantName === record.restaurantName 
            ? { ...b, balance: b.balance + record.cashbackEarned, lastUpdated: new Date().toISOString() } 
            : b
          );
        } else {
          return [...prev, {
             restaurantId: record.restaurantId || 'unknown',
             restaurantName: record.restaurantName,
             balance: record.cashbackEarned,
             lastUpdated: new Date().toISOString()
          }];
        }
      });
    }
  };

  const handleRedemptionSuccess = (amountUsed: number) => {
    if (balanceToRedeem) {
      setCashbackBalances(prev => prev.map(b => 
        b.restaurantName === balanceToRedeem.restaurantName 
          ? { ...b, balance: b.balance - amountUsed, lastUpdated: new Date().toISOString() }
          : b
      ));

      const redemptionRecord: ValidationRecord = {
        id: 'redemption-' + Date.now(),
        userId: user!.id,
        restaurantName: balanceToRedeem.restaurantName,
        restaurantImage: 'https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?w=100',
        restaurantId: balanceToRedeem.restaurantId,
        date: new Date().toISOString(),
        rating: 5,
        billValue: 0,
        savedValue: amountUsed,
        cashbackEarned: 0,
        comment: 'Utilização de Saldo Cashback'
      };
      
      setValidationHistory(prev => [redemptionRecord, ...prev]);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  // Auth Overlay
  if (showAuth) {
    return <Auth onLogin={handleAuthSuccess} onClose={() => setShowAuth(false)} initialView={authInitialView} />;
  }

  // Admin Overlay
  if (isAdminPanelOpen) {
    return (
      <AdminDashboard 
        promotions={promotions} 
        onUpdatePromotionStatus={handleUpdatePromotionStatus}
        onClose={() => setIsAdminPanelOpen(false)}
      />
    );
  }

  // Validation Scanner Overlay
  if (couponToValidate) {
      return (
          <ValidationFlow 
             coupon={couponToValidate} 
             onClose={() => setCouponToValidate(null)}
             onSuccess={handleValidationSuccess}
             onReviewSubmit={handleReviewSubmit}
          />
      );
  }

  // Cashback Redemption Overlay
  if (balanceToRedeem) {
    return (
      <CashbackRedemptionFlow 
        balance={balanceToRedeem}
        onClose={() => setBalanceToRedeem(null)}
        onSuccess={handleRedemptionSuccess}
      />
    );
  }

  // Detailed View Overlay
  if (selectedPromotion) {
    return (
      <RestaurantDetail 
        promotion={selectedPromotion} 
        onBack={() => setSelectedPromotion(null)} 
        onRedeem={(p) => handlePurchase(p)}
      />
    );
  }

  const renderContent = () => {
    switch (currentPath) {
      case '/':
        return (
          <>
            {user?.role === UserRole.ADMIN && (
              <div className="fixed top-20 right-6 z-40 animate-bounce">
                <button 
                  onClick={() => setIsAdminPanelOpen(true)}
                  className="bg-[#0F172A] text-[#C0A062] px-4 py-2 rounded-full shadow-2xl font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 border border-[#C0A062]/30"
                >
                  <ShieldCheck size={14} /> Painel Admin
                </button>
              </div>
            )}
            <LandingPage 
              onExplore={() => setCurrentPath('/explore')} 
              featuredPromotions={promotions.filter(p => !selectedCity || p.restaurantAddress.includes(selectedCity.split(',')[0]))}
              onSelectPromotion={handleSelectPromotion}
              onBuyAccess={handleBuyAccessClick}
              selectedCity={selectedCity}
              onCityChange={setSelectedCity}
            />
          </>
        );
      
      case '/wallet':
        if (!user) return (
             <div className="pt-32 px-6 text-center h-screen flex flex-col items-center">
                 <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <Lock size={32} className="text-gray-400" />
                 </div>
                 <h2 className="text-xl font-bold text-[#0F172A] mb-2">Carteira Bloqueada</h2>
                 <p className="mb-8 text-gray-500 max-w-xs text-sm">Faça login para acessar seus vouchers e benefícios adquiridos.</p>
                 <button onClick={handleLoginClick} className="bg-[#0F172A] text-white px-8 py-3.5 rounded-full font-bold shadow-lg text-sm">Entrar Agora</button>
             </div>
        );
        return (
          <CouponWallet 
            coupons={coupons} 
            onSelectForValidation={setCouponToValidate} 
            promotions={promotions}
            onExplore={() => setCurrentPath('/explore')}
            onSelectPromotion={handleSelectPromotion}
          />
        );
      
      case '/history':
        return (
          <Profile 
            user={user!} 
            validations={validationHistory} 
            cashbackBalances={cashbackBalances}
            onLogin={handleLoginClick} 
            onRedeemStart={setBalanceToRedeem}
          />
        );

      case '/buy':
        return <BuyPlan onBuy={handleBuyAccessClick} onLogin={handleLoginClick} />;

      case '/explore':
        const filteredPromotions = promotions.filter(p => 
          (selectedCategory === 'all' || p.category === selectedCategory) &&
          (p.restaurantName.toLowerCase().includes(searchTerm.toLowerCase()) || p.title.toLowerCase().includes(searchTerm.toLowerCase())) &&
          (!selectedCity || p.restaurantAddress.includes(selectedCity.split(',')[0]))
        ).sort((a, b) => {
          if (sortBy === 'distance') {
            return a.distanceKm - b.distanceKm;
          }
          return 0;
        });

        return (
          <div className="pt-20 px-4 pb-24 min-h-screen bg-white">
             <div className="flex items-center gap-2 mb-4">
                <button onClick={() => setCurrentPath('/')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ArrowLeft size={20} className="text-[#0F172A]" />
                </button>
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    placeholder="Busque por nome ou prato" 
                    className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:ring-1 focus:ring-[#0F172A] outline-none transition-all placeholder:font-light"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search className="absolute left-3 top-3 text-gray-400" size={16} />
                </div>
             </div>

             <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar mb-2">
                <button 
                  onClick={() => setSortBy(sortBy === 'distance' ? 'default' : 'distance')}
                  className={`flex items-center gap-1 px-4 py-2 border rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${sortBy === 'distance' ? 'bg-[#0F172A] text-white border-[#0F172A]' : 'border-gray-200 text-gray-600 bg-white'}`}
                >
                  <MapPin size={12} />
                  Perto de mim
                </button>

                <button 
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 border rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${selectedCategory === 'all' ? 'bg-[#0F172A] text-white border-[#0F172A]' : 'border-gray-200 text-gray-600 bg-white'}`}
                >
                  Todos
                </button>
                {CATEGORIES.slice(1).map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-4 py-2 border rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${selectedCategory === cat.name ? 'bg-[#0F172A] text-white border-[#0F172A]' : 'border-gray-200 text-gray-600 bg-white'}`}
                  >
                    {cat.name}
                  </button>
                ))}
             </div>

             <div>
               {filteredPromotions.map(promo => (
                 <PromotionCard key={promo.id} promotion={promo} onClick={handleSelectPromotion} />
               ))}
               {filteredPromotions.length === 0 && (
                 <div className="text-center py-20 text-gray-400 font-light text-sm">
                   Nenhum resultado encontrado.
                 </div>
               )}
             </div>
          </div>
        );
      default:
        return <div className="pt-24 px-4 text-center">Página não encontrada</div>;
    }
  };

  return (
    <div className="bg-[#F3F4F6] min-h-screen font-sans text-gray-900">
      {!showAuth && !isAdminPanelOpen && (
        <Navbar 
          currentUser={user} 
          currentPath={currentPath}
          onNavigate={setCurrentPath}
          onLogin={handleLoginClick}
        />
      )}
      <main>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
