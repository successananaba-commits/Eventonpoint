// User & Authentication
export type UserRole = 'DIY' | 'Planner' | 'Corporate';
export type TierLevel = 'Bronze' | 'Silver' | 'Gold';
export type EventType = 'Wedding' | 'Corporate' | 'Birthday' | 'Graduation' | 'Concert' | 'Conference' | 'Other';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  tier: TierLevel;
  password: string; // hashed
  createdAt: Date;
  updatedAt: Date;
  profileComplete: boolean;
  profileImage?: string;
  bio?: string;
}

export interface AuthResponse {
  user: Omit<User, 'password'>;
  token: string;
  refreshToken?: string;
}

// Events
export interface Event {
  id: string;
  userId: string;
  title: string;
  eventType: EventType;
  date: Date;
  location: string;
  guestCount: number;
  budget: number;
  description?: string;
  status: 'draft' | 'planning' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

// Tier System
export interface Tier {
  id: string;
  name: TierLevel;
  description: string;
  maxGuests: number;
  maxBudget: number;
  vendorLimit: number;
  features: string[];
  pricing?: number;
}

// Planner (for Planner role)
export interface Planner {
  id: string;
  userId: string;
  experienceYears: number;
  specialties: string[];
  rating: number;
  totalEvents: number;
  availableTiers: TierLevel[];
  verified: boolean;
}

// Corporate Package (for Corporate role)
export interface CorporatePackage {
  id: string;
  userId: string;
  packageName: string;
  tier: TierLevel;
  basePrice: number;
  inclusions: string[];
  customizations?: Record<string, any>;
  createdAt: Date;
}

// Vendor
export interface Vendor {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  category: 'MC' | 'Hall' | 'Catering' | 'Décor' | 'Security' | 'Photography' | 'Music' | 'Transportation';
  tier: TierLevel[];
  rating: number;
  reviews: number;
  availability: Date[];
  priceRange: { min: number; max: number };
  description?: string;
  portfolio?: string[];
  culturalPreferences?: string[];
  verified: boolean;
  responseTime?: number;
  completionRate: number;
  createdAt: Date;
  updatedAt: Date;
}

// Booking
export interface Booking {
  id: string;
  eventId: string;
  vendorId: string;
  userId: string;
  status: 'pending' | 'confirmed' | 'rejected' | 'completed' | 'cancelled';
  bookedDate: Date;
  cost: number;
  notes?: string;
  paymentStatus: 'pending' | 'partial' | 'completed';
  milestones?: Milestone[];
  rating?: Rating;
  createdAt: Date;
  updatedAt: Date;
}

export interface Milestone {
  description: string;
  percentage: number;
  amount: number;
  status: string;
  dueDate: Date;
}

export interface Rating {
  score: number;
  review?: string;
  timestamp: Date;
}

// Message
export interface Message {
  id: string;
  eventId: string;
  conversationId: string;
  senderId: string;
  senderName?: string;
  senderRole?: string;
  content: string;
  attachments?: Attachment[];
  readBy?: string[];
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attachment {
  type: string;
  name?: string;
}

// Conversation
export interface Conversation {
  id: string;
  eventId: string;
  participants: string[];
  participantNames?: string[];
  title?: string;
  type: 'user-planner' | 'user-vendor' | 'user-vendor-planner' | 'group';
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount?: Record<string, number>;
  archivedBy?: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Payment
export interface Payment {
  id: string;
  userId: string;
  eventId: string;
  bookingId?: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  provider: 'paystack' | 'flutterwave' | 'opay' | 'moniepoint' | 'bank_transfer';
  transactionRef?: string;
  paymentMethod?: string;
  paymentType: 'full' | 'milestone' | 'escrow';
  description?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

// Report
export interface Report {
  id: string;
  eventId: string;
  userId: string;
  eventTitle?: string;
  eventType?: string;
  eventDate?: Date;
  guestCount?: number;
  budgetSummary: BudgetSummary;
  vendorPerformance: VendorPerformance[];
  timeline: Timeline;
  feedback: Feedback;
  loyaltyPoints: LoyaltyPoints;
  attendanceStats: AttendanceStats;
  status: 'draft' | 'submitted' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

export interface BudgetSummary {
  planned: number;
  actual: number;
  variance: number;
  percentageUsed: number;
}

export interface VendorPerformance {
  vendorId?: string;
  vendorName?: string;
  category?: string;
  rating: number;
  review?: string;
  cost: number;
  completed: boolean;
}

export interface Timeline {
  plannedStart?: Date;
  plannedEnd?: Date;
  actualStart?: Date;
  actualEnd?: Date;
  onTimePercentage?: number;
}

export interface Feedback {
  overallRating?: number;
  wouldRecommend?: boolean;
  suggestions?: string;
  highlights?: string;
}

export interface LoyaltyPoints {
  earned: number;
  category?: string;
}

export interface AttendanceStats {
  expectedGuests: number;
  actualGuests?: number;
  attendanceRate?: number;
}

// Onboarding
export interface OnboardingStep {
  step: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface OnboardingData {
  role: UserRole | null;
  tier: TierLevel | null;
  eventDetails: Partial<Event> | null;
}

// API Responses
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
