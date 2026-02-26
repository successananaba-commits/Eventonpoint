// Tier Information
export const TIER_INFO = {
  Bronze: {
    name: 'Bronze',
    description: 'Perfect for intimate gatherings and small celebrations',
    maxGuests: 100,
    maxBudget: 500000, // NGN
    vendorLimit: 5,
    features: [
      'Up to 100 guests',
      'Basic vendor access',
      'Email planning support',
      'Budget tracking'
    ]
  },
  Silver: {
    name: 'Silver',
    description: 'Ideal for medium-sized events with professional coordination',
    maxGuests: 500,
    maxBudget: 2000000,
    vendorLimit: 15,
    features: [
      'Up to 500 guests',
      'Extended vendor marketplace',
      'Priority email and chat support',
      'Advanced budget tracker',
      'Timeline management',
      'Vendor ratings and reviews'
    ]
  },
  Gold: {
    name: 'Gold',
    description: 'Premium tier for large-scale events with dedicated support',
    maxGuests: 2000,
    maxBudget: 10000000,
    vendorLimit: 30,
    features: [
      'Unlimited guests',
      'Full vendor marketplace access',
      '24/7 dedicated support',
      'Premium analytics',
      'Advanced timeline management',
      'Negotiation tools',
      'Payment milestone tracking'
    ]
  }
};

// Event Types
export const EVENT_TYPES = [
  'Wedding',
  'Corporate',
  'Birthday',
  'Graduation',
  'Concert',
  'Conference',
  'Other'
];

// User Roles
export const USER_ROLES = {
  DIY: 'DIY',
  Planner: 'Planner',
  Corporate: 'Corporate'
} as const;

// API Routes
export const API_ROUTES = {
  // Auth
  SIGN_UP: '/api/auth/signup',
  LOGIN: '/api/auth/login',
  LOGOUT: '/api/auth/logout',
  REFRESH_TOKEN: '/api/auth/refresh',
  VERIFY_EMAIL: '/api/auth/verify-email',

  // Users
  GET_PROFILE: '/api/users/profile',
  UPDATE_PROFILE: '/api/users/profile',
  UPDATE_ROLE: '/api/users/role',
  UPDATE_TIER: '/api/users/tier',

  // Events
  CREATE_EVENT: '/api/events',
  GET_EVENTS: '/api/events',
  GET_EVENT: '/api/events/:id',
  UPDATE_EVENT: '/api/events/:id',
  DELETE_EVENT: '/api/events/:id',

  // Tiers
  GET_TIERS: '/api/tiers',
  GET_TIER: '/api/tiers/:id',

  // Planners
  GET_PLANNERS: '/api/planners',
  MATCH_PLANNER: '/api/planners/match',

  // Corporate Packages
  CREATE_PACKAGE: '/api/packages',
  GET_PACKAGES: '/api/packages',
  UPDATE_PACKAGE: '/api/packages/:id'
};

// Validation rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50
};
