
export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  RESTAURANT = 'restaurant'
}

export enum CouponStatus {
  ACTIVE = 'active',
  USED = 'used',
  EXPIRED = 'expired'
}

export enum PromotionStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  PAUSED = 'paused'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  credits: number;
  hasAccess: boolean;
}

// Added missing Coupon interface
export interface Coupon {
  id: string;
  userId: string;
  promotion: Promotion;
  status: CouponStatus;
  purchasedAt: string;
  qrCodeData: string;
  usedAt?: string;
  validationCode?: string;
}

export interface UsageRule {
  day: string;
  available: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ValidationRecord {
  id: string;
  userId: string;
  restaurantName: string;
  restaurantImage: string;
  restaurantId?: string;
  date: string;
  rating: number;
  billValue: number;
  savedValue: number;
  cashbackEarned: number;
  comment?: string;
}

export interface CashbackBalance {
  restaurantName: string;
  restaurantId: string;
  balance: number;
  lastUpdated: string;
}

export interface FoodMall {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  address: string;
}

export interface MenuItem {
  name: string;
  price: number;
  description?: string;
  category: string;
}

export interface Promotion {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantAddress: string;
  category: string;
  categoryColor?: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  logoUrl: string;
  distanceKm: number;
  expiryDate: string;
  rules: string[];
  usageDays: UsageRule[];
  acceptsNow: boolean;
  phone?: string;
  instagram?: string;
  coordinates?: { lat: number; lng: number };
  mallId?: string;
  rating?: number;
  reviewCount?: number;
  status?: PromotionStatus; 
  menuItems?: MenuItem[]; // Added for restaurant menu
  menuUrl?: string; // Link to external menu
}

export interface RestaurantStats {
  totalCouponsRedeemed: number;
  revenueGenerated: number;
  activePromotions: number;
  views: number;
}

export interface AdminStats {
  totalSavings: number;
  activeUsers: number;
  totalCashbackInCirculation: number;
  monthlyRevenue: number;
}