
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { CouponWallet } from './components/CouponWallet';
import { PromotionCard } from './components/PromotionCard';
import { RestaurantDetail } from './components/RestaurantDetail';
import { Auth } from './components/Auth';
import { ValidationFlow } from './components/ValidationFlow';
import { CashbackRedemptionFlow } from './components/CashbackRedemptionFlow'; // Import the new component
import { Profile } from './components/Profile';
import { BuyPlan } from './components/BuyPlan';
import { 
  MOCK_PROMOTIONS, 
  CATEGORIES,
  MOCK_VALIDATIONS
} from './constants';
import { User, Promotion, Coupon, CouponStatus, ValidationRecord, CashbackBalance } from './types';
import { Search, MapPin, CheckCircle2, Lock, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('/');
  const [user, setUser] = useState<User | null>(null);
  const [promotions] = useState<Promotion[]>(MOCK_PROMOTIONS);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'default' | 'distance'>('default');
  
  // Economy/Validation History State
  const [validationHistory, setValidationHistory] = useState<ValidationRecord[]>(MOCK_VALIDATIONS);
  
  // Cashback State (Aggregated from History)
  const [cashbackBalances, setCashbackBalances] = useState<CashbackBalance[]>([]);

  // Auth State
  const [showAuth, setShowAuth] = useState(false);
  const [authInitialView, setAuthInitialView] = useState<'login' | 'register'>('login');

  // Validation Flow State
  const [couponToValidate, setCouponToValidate] = useState<Coupon | null>(null);

  // Cashback Redemption State
  const [balanceToRedeem, setBalanceToRedeem] = useState<CashbackBalance | null>(null);

  const handleLoginClick = () => {
    setAuthInitialView('login');
    setShowAuth(true);
  };

  const handleBuyAccessClick = () => {
    // If user is logged in but has no access, go to payment. 
    // If not logged in, register first.
    if (user && !user.hasAccess) {
       // Ideally show payment modal, here we just show register view for simplicity of flow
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
    if (currentPath === '/buy') {
        setCurrentPath('/');
    }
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

  // Called when scanner is successful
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

  // Called when user submits review/economy data
  const handleReviewSubmit = (record: ValidationRecord) => {
    setValidationHistory(prev => [record, ...prev]);
    
    // Update/Create Cashback Balance
    if (record.restaurantName && record.cashbackEarned > 0) {
      setCashbackBalances(prev => {
        // Simple logic: we match by name for simplicity in this mock, but should be ID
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
      // 1. Deduct from balance
      setCashbackBalances(prev => prev.map(b => 
        b.restaurantName === balanceToRedeem.restaurantName 
          ? { ...b, balance: b.balance - amountUsed, lastUpdated: new Date().toISOString() }
          : b
      ));

      // 2. Add record to history (optional, using ValidationRecord structure)
      // We record it as a validation with 0 bill but 'savedValue' = amountUsed to reflect "Savings"
      const redemptionRecord: ValidationRecord = {
        id: 'redemption-' + Date.now(),
        userId: user!.id,
        restaurantName: balanceToRedeem.restaurantName,
        restaurantImage: 'https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?w=100', // Generic or lookup logic needed
        restaurantId: balanceToRedeem.restaurantId,
        date: new Date().toISOString(),
        rating: 5,
        billValue: 0, // It's a redemption, not a new bill per se in this logic context
        savedValue: amountUsed, // This is what we saved the user
        cashbackEarned: 0,
        comment: 'Utilização de Saldo Cashback'
      };
      
      setValidationHistory(prev => [redemptionRecord, ...prev]);
      
      // Close modal is handled by UI flow usually or we force check here? 
      // The flow itself handles the success screen then user closes it which calls onClose below.
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  // Auth Overlay
  if (showAuth) {
    return <Auth onLogin={handleAuthSuccess} onClose={() => setShowAuth(false)} initialView={authInitialView} />;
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
          <LandingPage 
            onExplore={() => setCurrentPath('/explore')} 
            featuredPromotions={promotions}
            onSelectPromotion={handleSelectPromotion}
            onBuyAccess={handleBuyAccessClick}
          />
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
        return <CouponWallet coupons={coupons} onSelectForValidation={setCouponToValidate} />;
      
      case '/history':
        // HISTORY Route is now the Profile/Economy Dashboard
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
          (p.restaurantName.toLowerCase().includes(searchTerm.toLowerCase()) || p.title.toLowerCase().includes(searchTerm.toLowerCase()))
        ).sort((a, b) => {
          if (sortBy === 'distance') {
            return a.distanceKm - b.distanceKm;
          }
          return 0;
        });

        return (
          <div className="pt-20 px-4 pb-24 min-h-screen bg-white">
             {/* Header Section of Explore */}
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

             {/* Filters Scroll */}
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

             {/* List */}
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
      {!showAuth && (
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
