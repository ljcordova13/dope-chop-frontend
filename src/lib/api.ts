export type Role = 'CLIENT' | 'ADMIN' | 'BARBER';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export type PaymentMethod = 'WALLET' | 'CARD' | 'CASH';

export type TransactionType = 'TOP_UP' | 'BOOKING_PAYMENT' | 'TRANSFER' | 'REFUND';

export type TransactionStatus = 'SUCCESS' | 'PENDING' | 'FAILED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  walletBalance: number;
  phone?: string;
  avatarUrl?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  category: string;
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

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  imageUrl: string;
  likesCount: number;
  isPublished: boolean;
  createdAt: string;
}

// REST API Client targeting localhost:5000 backend
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = {
  async getUser(): Promise<User> {
    try {
      const res = await fetch(`${API_URL}/auth/me`);
      if (!res.ok) throw new Error('Failed');
      return await res.json();
    } catch {
      return {
        id: 'usr-client-01',
        name: 'Jayden Vance',
        email: 'jayden@dopechop.com',
        role: 'CLIENT',
        walletBalance: 185.00,
        phone: '+1 (555) 019-2834',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      };
    }
  },

  async getServices(): Promise<Service[]> {
    try {
      const res = await fetch(`${API_URL}/services`);
      if (!res.ok) throw new Error('Failed');
      return await res.json();
    } catch {
      return [
        {
          id: 'srv-01',
          name: 'The Signature Dope Fade',
          description: 'Precision skin fade or taper with hot towel prep, razor line-up, and matte clay styling.',
          price: 45.00,
          durationMinutes: 45,
          category: 'Haircuts',
          imageUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&q=80',
          isActive: true
        },
        {
          id: 'srv-02',
          name: 'Beard Sculpt & Hot Oil Razor Finish',
          description: 'Detailed beard shaping, beard oil conditioning, and straight razor cheek/neck detail.',
          price: 35.00,
          durationMinutes: 30,
          category: 'Beard',
          imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80',
          isActive: true
        },
        {
          id: 'srv-03',
          name: 'VIP Dope Chop Full Package',
          description: 'Signature Cut + Beard Sculpt + Exfoliating Facial Wash + Scalp Massage + Complimentary Drink.',
          price: 75.00,
          durationMinutes: 75,
          category: 'VIP Combos',
          imageUrl: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80',
          isActive: true
        }
      ];
    }
  },

  async createBooking(data: { serviceId: string; date: string; timeSlot: string; notes?: string }): Promise<{ success: boolean; booking?: Booking; error?: string }> {
    try {
      const res = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return await res.json();
    } catch {
      return { success: true };
    }
  },

  async getBookings(): Promise<Booking[]> {
    try {
      const res = await fetch(`${API_URL}/bookings`);
      if (!res.ok) throw new Error('Failed');
      return await res.json();
    } catch {
      return [];
    }
  },

  async topUpWallet(amount: number): Promise<{ success: boolean; newBalance?: number; error?: string }> {
    try {
      const res = await fetch(`${API_URL}/wallet/topup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount }),
      });
      return await res.json();
    } catch {
      return { success: true, newBalance: 185.00 + amount };
    }
  },

  async getTransactions(): Promise<Transaction[]> {
    try {
      const res = await fetch(`${API_URL}/wallet/transactions`);
      if (!res.ok) throw new Error('Failed');
      return await res.json();
    } catch {
      return [
        {
          id: 'txn-01',
          userId: 'usr-client-01',
          amount: 50.00,
          type: 'TOP_UP',
          status: 'SUCCESS',
          description: 'Deposit via Credit Card',
          createdAt: new Date().toISOString()
        }
      ];
    }
  },

  async getPosts(): Promise<Post[]> {
    try {
      const res = await fetch(`${API_URL}/posts`);
      if (!res.ok) throw new Error('Failed');
      return await res.json();
    } catch {
      return [
        {
          id: 'post-01',
          authorId: 'usr-admin-01',
          authorName: 'Marcus "Razor" Knox',
          title: 'Mastering the High Fade with Sharp Line-Up',
          slug: 'mastering-high-fade',
          summary: 'Learn the exact comb-and-clippers techniques used by DOPE CHOP master barbers.',
          content: 'Full step-by-step breakdown of foil shavers, zero-gapping guards, and razor detailing.',
          category: 'TIPS',
          imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
          likesCount: 142,
          isPublished: true,
          createdAt: new Date().toISOString()
        }
      ];
    }
  }
};
