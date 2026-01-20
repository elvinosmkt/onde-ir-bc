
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

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  credits: number;
  hasAccess: boolean;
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
  restaurantId?: string; // Added to link cashback
  date: string;
  rating: number; // 1-5
  billValue: number; // Total bill
  savedValue: number; // Discount amount
  cashbackEarned: number; // New field
  comment?: string;
}

export interface CashbackBalance {
  restaurantName: string;
  restaurantId: string; // To match future promotions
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
  mallId?: string; // Links to a FoodMall
  rating?: number;
  reviewCount?: number;
}

export interface Coupon {
  id: string;
  userId: string;
  promotion: Promotion;
  status: CouponStatus;
  purchasedAt: string;
  usedAt?: string;
  qrCodeData: string;
  validationCode?: string; // Short code for staff
}

export interface RestaurantStats {
  totalCouponsRedeemed: number;
  revenueGenerated: number;
  activePromotions: number;
  views: number;
}
