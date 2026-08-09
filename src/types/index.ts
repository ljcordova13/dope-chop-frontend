export type Role = 'CLIENT' | 'ADMIN' | 'BARBER';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export type PaymentMethod = 'WALLET' | 'CARD' | 'CASH';

export type TransactionType = 'TOP_UP' | 'BOOKING_PAYMENT' | 'TRANSFER' | 'REFUND';

export type TransactionStatus = 'SUCCESS' | 'PENDING' | 'FAILED';

export type PostCategory = 'LOOKBOOK' | 'ANNOUNCEMENT' | 'PROMO' | 'TIPS';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  walletBalance: number;
  phone?: string;
  avatarUrl?: string;
}

export interface DopeService {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  category: 'Details' | 'Cuts' | 'PROMO' | 'Calendar' | 'Top Up' | 'Cloths';
  imageUrl?: string;
  isActive: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  userName?: string;
  userEmail?: string;
  serviceId: string;
  serviceName?: string;
  barberId?: string;
  barberName?: string;
  date: string;
  timeSlot: string;
  status: BookingStatus;
  totalPrice: number;
  paymentMethod: PaymentMethod;
  notes?: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  bookingId?: string;
  amount: number;
  type: TransactionType;
  status: TransactionStatus;
  description: string;
  createdAt: string;
}

export interface LookbookPost {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: PostCategory;
  imageUrl: string;
  likesCount: number;
  isPublished: boolean;
  createdAt: string;
}
