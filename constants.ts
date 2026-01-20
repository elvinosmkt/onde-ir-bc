

import { Promotion, User, UserRole, RestaurantStats, FoodMall, Review, ValidationRecord } from './types';

export const COLORS = {
  primary: '#0F172A', // Slate 900 - Deep Premium Blue/Black
  gold: '#C0A062', // Premium Gold
  secondary: '#334155', // Slate 700
  background: '#FAFAFA', // Very light gray/white
  success: '#059669', // Emerald 600
  error: '#DC2626',
  surface: '#FFFFFF'
};

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Visitante',
  email: 'visitante@ondeirbc.com.br',
  role: UserRole.USER,
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop',
  credits: 0,
  hasAccess: false
};

const DEFAULT_USAGE_DAYS = [
  { day: 'D', available: true },
  { day: 'S', available: false },
  { day: 'T', available: true },
  { day: 'Q', available: true },
  { day: 'Q', available: true },
  { day: 'S', available: true },
  { day: 'S', available: true },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u2',
    userName: 'Ana Silva',
    userAvatar: 'https://ui-avatars.com/api/?name=Ana+Silva&background=random',
    rating: 5,
    comment: 'Experiência incrível! O atendimento foi impecável e a comida estava divina.',
    date: '2024-03-10'
  },
  {
    id: 'r2',
    userId: 'u3',
    userName: 'Carlos Oliveira',
    userAvatar: 'https://ui-avatars.com/api/?name=Carlos+O&background=random',
    rating: 4,
    comment: 'Ambiente muito agradável, ótimo para ir a dois. Recomendo.',
    date: '2024-03-08'
  },
  {
    id: 'r3',
    userId: 'u4',
    userName: 'Mariana Costa',
    userAvatar: 'https://ui-avatars.com/api/?name=Mariana+C&background=random',
    rating: 5,
    comment: 'O melhor sushi da cidade, sem dúvidas! O voucher valeu muito a pena.',
    date: '2024-03-05'
  }
];

// Mock data for user's past validations/economy
export const MOCK_VALIDATIONS: ValidationRecord[] = [
  {
    id: 'v1',
    userId: 'u1',
    restaurantName: 'Yujin Temakeria',
    restaurantImage: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&auto=format&fit=crop',
    date: '2024-02-15T20:30:00',
    rating: 5,
    billValue: 240.00,
    savedValue: 110.00,
    cashbackEarned: 12.00,
    comment: 'Excelente sushi!'
  },
  {
    id: 'v2',
    userId: 'u1',
    restaurantName: 'Brooklyn Burger',
    restaurantImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&auto=format&fit=crop',
    date: '2024-02-28T19:15:00',
    rating: 4,
    billValue: 98.00,
    savedValue: 38.00,
    cashbackEarned: 4.90,
    comment: 'O hambúrguer é ótimo.'
  },
  {
    id: 'v3',
    userId: 'u1',
    restaurantName: 'Campano Carne',
    restaurantImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=200&auto=format&fit=crop',
    date: '2024-03-05T13:00:00',
    rating: 5,
    billValue: 350.00,
    savedValue: 89.00,
    cashbackEarned: 17.50,
    comment: 'Melhor carne de BC.'
  }
];

export const FOOD_MALLS: FoodMall[] = [
  {
    id: 'm1',
    name: 'Passeio San Miguel',
    description: 'O primeiro shopping a céu aberto de BC. Charme, música e gastronomia.',
    address: 'Av. Brasil, 3322',
    imageUrl: 'https://images.unsplash.com/photo-1571212515416-f786d1a1a5b4?w=800&auto=format&fit=crop'
  },
  {
    id: 'm2',
    name: 'PZ Ecomall',
    description: 'Gastronomia sustentável e arquitetura moderna integrada à natureza.',
    address: 'Av. Brasil, 3393',
    imageUrl: 'https://images.unsplash.com/photo-1581452441908-1f6d901b0451?w=800&auto=format&fit=crop'
  },
  {
    id: 'm3',
    name: 'NY Food Lounge',
    description: 'A vibe cosmopolita de Nova York no centro de Balneário.',
    address: 'Rua 51, Centro',
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&auto=format&fit=crop'
  }
];

export const MOCK_PROMOTIONS: Promotion[] = [
  {
    id: 'p1',
    restaurantId: 'r1',
    restaurantName: 'Yujin Temakeria',
    restaurantAddress: 'Passeio San Miguel',
    category: 'Sushi',
    title: 'Na compra de um combinado de 40 peças ganhe outro igual',
    description: 'A melhor experiência japonesa no coração do Passeio San Miguel.',
    price: 110.00,
    originalPrice: 220.00,
    imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Yujin&background=0F172A&color=fff&size=128',
    distanceKm: 0.0,
    expiryDate: '2024-12-31',
    rules: ['Válido apenas jantar', 'Não cumulativo', 'Bebidas não inclusas'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(47) 99999-9999',
    instagram: '@yujin',
    mallId: 'm1',
    rating: 4.8,
    reviewCount: 124
  },
  {
    id: 'p2',
    restaurantId: 'r2',
    restaurantName: 'Campano Carne',
    restaurantAddress: 'Passeio San Miguel',
    category: 'Carnes',
    title: 'Na compra de um prato de Picanha ganhe outro',
    description: 'Cortes nobres preparados na parrilla argentina.',
    price: 89.00,
    originalPrice: 178.00,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Campano&background=78350F&color=fff&size=128',
    distanceKm: 0.0,
    expiryDate: '2024-11-20',
    rules: ['Válido almoço e jantar', 'Terça a Domingo'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(47) 98888-8888',
    instagram: '@campano',
    mallId: 'm1',
    rating: 4.9,
    reviewCount: 89
  },
  {
    id: 'p3',
    restaurantId: 'r3',
    restaurantName: 'Farm Fresh',
    restaurantAddress: 'PZ Ecomall',
    category: 'Saudável',
    title: 'Na compra de uma salada especial ganhe um suco detox',
    description: 'Ingredientes orgânicos e frescos direto da fazenda.',
    price: 45.00,
    originalPrice: 65.00,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Farm&background=059669&color=fff&size=128',
    distanceKm: 0.2,
    expiryDate: '2024-10-15',
    rules: ['Consumo no local'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(47) 97777-7777',
    instagram: '@farmfresh',
    mallId: 'm2',
    rating: 4.7,
    reviewCount: 56
  },
  {
    id: 'p4',
    restaurantId: 'r4',
    restaurantName: 'Brooklyn Burger',
    restaurantAddress: 'NY Food Lounge',
    category: 'Burger',
    title: 'Na compra de um NY Burger ganhe Fritas',
    description: 'O autêntico sabor de Nova York em BC.',
    price: 38.00,
    originalPrice: 58.00,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Brooklyn&background=334155&color=fff&size=128',
    distanceKm: 1.5,
    expiryDate: '2024-12-01',
    rules: ['Segunda a Sexta'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: false,
    phone: '(47) 96666-6666',
    instagram: '@brooklyn',
    mallId: 'm3',
    rating: 4.5,
    reviewCount: 201
  },
  {
    id: 'p5',
    restaurantId: 'r5',
    restaurantName: 'Babilônia Gastronomia',
    restaurantAddress: 'Av. Atlântica, 1000',
    category: 'Contemporâneos',
    title: 'Na compra de um prato principal ganhe outro',
    description: 'Gastronomia internacional 24 horas.',
    price: 120.00,
    originalPrice: 240.00,
    imageUrl: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Babilonia&background=10B981&color=fff&size=128',
    distanceKm: 0.1,
    expiryDate: '2024-12-30',
    rules: ['Não válido feriados', 'Taxa de serviço não inclusa'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(47) 3333-3333',
    instagram: '@babiloniabc',
    rating: 4.6,
    reviewCount: 310
  }
];

export const CATEGORIES = [
  { id: '1', name: 'Experiência', color: '#0F172A' },
  { id: '2', name: 'Contemporâneos', color: '#334155', icon: 'chef' },
  { id: '3', name: 'Bares & Drinks', color: '#C0A062', icon: 'drink' },
  { id: '4', name: 'Pizzarias', color: '#DC2626', icon: 'pizza' },
  { id: '5', name: 'Cafés', color: '#78350F', icon: 'coffee' },
  { id: '6', name: 'Japonesa', color: '#EF4444', icon: 'sushi' },
];