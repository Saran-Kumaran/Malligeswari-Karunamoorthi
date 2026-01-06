
export interface Service {
  id: string;
  title: string;
  description: string;
  fullContent: string;
  imageUrl: string;
  outcomes?: string[];
  requirements?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // In a real app, this would be hashed
  createdAt: string;
}

export interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Message {
  id: string;
  userName: string;
  userEmail: string;
  query: string;
  adminReply?: string;
  isReplied: boolean;
  satisfaction?: 'satisfied' | 'unsatisfied';
  createdAt: string;
}

export interface VisionItem {
  id: number;
  title: string;
  content: string;
  icon: string;
}
