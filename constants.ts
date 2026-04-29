

import { Promotion, User, UserRole, RestaurantStats, FoodMall, Review, ValidationRecord } from './types';

export const COLORS = {
  primary: '#4B0002', // Deep Wine Red / Burgundy
  gold: '#C0A062', // Premium Gold
  secondary: '#1A1A1A', // Off Black
  background: '#F5F2ED', // Warm Cream / Paper
  success: '#059669', // Emerald 600
  error: '#DC2626',
  surface: '#FFFFFF'
};

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Visitante',
  email: 'visitante@2wine.com.br',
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
    restaurantName: 'Grand Cru São Paulo',
    restaurantImage: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=200&auto=format&fit=crop',
    date: '2024-02-15T20:30:00',
    rating: 5,
    billValue: 450.00,
    savedValue: 180.00,
    cashbackEarned: 22.50,
    comment: 'Seleção de vinhos incrível!'
  },
  {
    id: 'v2',
    userId: 'u1',
    restaurantName: 'Enoteca Saint VinSaint',
    restaurantImage: 'https://images.unsplash.com/photo-1566417713940-db46cb6007ec?w=200&auto=format&fit=crop',
    date: '2024-02-28T19:15:00',
    rating: 4,
    billValue: 320.00,
    savedValue: 120.00,
    cashbackEarned: 16.00,
    comment: 'Vinhos naturais maravilhosos.'
  }
];

export const FOOD_MALLS: FoodMall[] = [
  {
    id: 'm1',
    name: 'Vale dos Vinhedos',
    description: 'A capital brasileira do vinho, no Rio Grande do Sul.',
    address: 'Bento Gonçalves, RS',
    imageUrl: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&auto=format&fit=crop'
  },
  {
    id: 'm2',
    name: 'Jardins',
    description: 'O polo gastronômico e de wine bars mais sofisticado de SP.',
    address: 'São Paulo, SP',
    imageUrl: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=800&auto=format&fit=crop'
  }
];

export const CITIES = [
  'São Paulo, SP',
  'Rio de Janeiro, RJ',
  'Bento Gonçalves, RS',
  'Curitiba, PR',
  'Florianópolis, SC',
  'Porto Alegre, RS',
  'Belo Horizonte, MG',
  'Brasília, DF'
];

export const MOCK_PROMOTIONS: Promotion[] = [
  {
    id: 'p1',
    restaurantId: 'r1',
    restaurantName: 'Vinum Est',
    restaurantAddress: 'Jardins, São Paulo',
    category: 'Tinto',
    title: 'Compre uma garrafa de Vinho Tinto e ganhe outra igual',
    description: 'Curadoria exclusiva de rótulos europeus e sul-americanos nos Jardins.',
    price: 180.00,
    originalPrice: 360.00,
    imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Vinum&background=4B0002&color=fff&size=128',
    distanceKm: 0.0,
    expiryDate: '2024-12-31',
    rules: ['Válido para rótulos selecionados', 'Não cumulativo'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(11) 99999-9999',
    instagram: '@vinumest',
    rating: 4.9,
    reviewCount: 245,
    menuUrl: 'https://vinumest.com.br/menu',
    menuItems: [
      { name: 'Malbec Reserva', price: 180, description: 'Vinho intenso de Mendoza', category: 'Tintos' },
      { name: 'Cabernet Franc', price: 210, description: 'Elegante e frutado', category: 'Tintos' },
      { name: 'Tábua de Queijos', price: 85, description: 'Seleção de queijos artesanais', category: 'Petiscos' }
    ]
  },
  {
    id: 'p2',
    restaurantId: 'r2',
    restaurantName: 'Casa Valduga',
    restaurantAddress: 'Vale dos Vinhedos, RS',
    category: 'Espumante',
    title: 'Compre um Espumante 130 e ganhe outro igual',
    description: 'Experiência direta na vinícola mais premiada do Brasil em Bento Gonçalves.',
    price: 150.00,
    originalPrice: 300.00,
    imageUrl: 'https://images.unsplash.com/photo-1553075241-768a49934250?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Valduga&background=C0A062&color=fff&size=128',
    distanceKm: 0.0,
    expiryDate: '2024-11-20',
    rules: ['Válido no Varejo da Vinícola'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(54) 2105-3122',
    instagram: '@casavalduga',
    mallId: 'm1',
    rating: 5.0,
    reviewCount: 1540,
    menuUrl: 'https://www.casavalduga.com.br/visitacao/menu',
    menuItems: [
      { name: 'Espumante 130 Brut', price: 150, description: 'O ícone da Casa Valduga', category: 'Espumantes' },
      { name: 'Terroir Chardonnay', price: 120, description: 'Branco complexo e encorpado', category: 'Brancos' }
    ]
  },
  {
    id: 'p3',
    restaurantId: 'r3',
    restaurantName: 'Mistral Wine Bar',
    restaurantAddress: 'JK Iguatemi, São Paulo',
    category: 'Branco',
    title: 'Compre uma garrafa de Chardonnay e ganhe outra igual',
    description: 'O melhor lugar para degustar vinhos premiados em São Paulo.',
    price: 120.00,
    originalPrice: 240.00,
    imageUrl: 'https://images.unsplash.com/photo-1506377247377-2a5b3b0ca3ef?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Mistral&background=1A1A1A&color=fff&size=128',
    distanceKm: 2.2,
    expiryDate: '2024-10-15',
    rules: ['Consumo no local'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(11) 3152-6050',
    instagram: '@mistralvinhos',
    rating: 4.8,
    reviewCount: 312,
    menuItems: [
      { name: 'Catena Chardonnay', price: 120, description: 'Excelente branco argentino', category: 'Brancos' },
      { name: 'Bruschetta Mediterrânea', price: 42, description: 'Tomates, manjericão e azeite', category: 'Petiscos' }
    ]
  },
  {
    id: 'p4',
    restaurantId: 'r4',
    restaurantName: 'Enoteca Copacabana',
    restaurantAddress: 'Copacabana, Rio de Janeiro',
    category: 'Rosé',
    title: 'Compre um Rosé Provance e ganhe outro igual',
    description: 'A melhor curadoria de vinhos franceses de frente para o mar do Rio.',
    price: 140.00,
    originalPrice: 280.00,
    imageUrl: 'https://images.unsplash.com/photo-1558001373-7b93ee48fffb?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Enoteca&background=F43F5E&color=fff&size=128',
    distanceKm: 5.5,
    expiryDate: '2024-12-20',
    rules: ['Válido de Terça a Quinta'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(21) 2222-3344',
    instagram: '@enotecario',
    rating: 4.7,
    reviewCount: 189,
    menuItems: [
      { name: 'Miraval Rose', price: 210, description: 'O clássico de Provence', category: 'Rosés' },
      { name: 'Carpaccio de Salmão', price: 65, description: 'Finas fatias com alcaparras', category: 'Entradas' }
    ]
  },
  {
    id: 'p5',
    restaurantId: 'r5',
    restaurantName: 'Terroir Curitiba',
    restaurantAddress: 'Batel, Curitiba',
    category: 'Tinto',
    title: 'Compre uma garrafa de Pinot Noir e ganhe outra igual',
    description: 'Vinhos de altitude e clima frio em um ambiente sofisticado no Batel.',
    price: 165.00,
    originalPrice: 330.00,
    imageUrl: 'https://images.unsplash.com/photo-1528823331199-6516082f5362?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=Terroir&background=4B0002&color=fff&size=128',
    distanceKm: 1.2,
    expiryDate: '2024-12-31',
    rules: ['Válido para consumo no restaurante'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(41) 3333-4455',
    instagram: '@terroircuritiba',
    rating: 4.9,
    reviewCount: 420,
    menuUrl: 'https://terroircuritiba.com/menu',
    menuItems: [
      { name: 'Villa Francioni Pinot Noir', price: 165, description: 'Ícone catarinense', category: 'Tintos' },
      { name: 'Mignon ao Molho Madeira', price: 110, description: 'Acompanha risoto de queijo', category: 'Pratos Principais' }
    ]
  },
  {
    id: 'p6',
    restaurantId: 'r6',
    restaurantName: 'Wine & Art Floripa',
    restaurantAddress: 'Beira-mar Norte, Florianópolis',
    category: 'Branco',
    title: 'Compre um Sauvignon Blanc e ganhe outro igual',
    description: 'Deguste vinhos brancos refrescantes na ilha da magia.',
    price: 95.00,
    originalPrice: 190.00,
    imageUrl: 'https://images.unsplash.com/photo-1474767821094-a8fe320b332b?w=800&auto=format&fit=crop',
    logoUrl: 'https://ui-avatars.com/api/?name=WineArt&background=EAB308&color=fff&size=128',
    distanceKm: 3.8,
    expiryDate: '2024-11-30',
    rules: ['Necessário reserva antecipada'],
    usageDays: DEFAULT_USAGE_DAYS,
    acceptsNow: true,
    phone: '(48) 3222-1100',
    instagram: '@wineartfloripa',
    rating: 4.6,
    reviewCount: 215,
    menuItems: [
      { name: 'Sauvignon Blanc NZ', price: 130, description: 'Clássico da Nova Zelândia', category: 'Brancos' },
      { name: 'Camarão na Moranga', price: 180, description: 'Especialidade da ilha', category: 'Pratos Principais' }
    ]
  }
];

export const CATEGORIES = [
  { id: '1', name: 'Tintos', color: '#4B0002', icon: 'wine' },
  { id: '2', name: 'Brancos', color: '#EAB308', icon: 'wine' },
  { id: '3', name: 'Espumantes', color: '#C0A062', icon: 'sparkles' },
  { id: '4', name: 'Rosés', color: '#F43F5E', icon: 'wine' },
  { id: '5', name: 'Wine Bars', color: '#1A1A1A', icon: 'map-pin' },
  { id: '6', name: 'Vinícolas', color: '#059669', icon: 'leaf' },
];