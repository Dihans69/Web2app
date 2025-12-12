
export enum AppPlatform {
  iOS = 'iOS',
  Android = 'Android',
  Both = 'Both'
}

export interface AppConfig {
  url: string;
  appName: string;
  bundleId: string;
  primaryColor: string;
  iconUrl: string | null;
  description: string;
  platforms: AppPlatform;
  permissions: {
    camera: boolean;
    location: boolean;
    notifications: boolean;
    microphone: boolean;
    biometrics: boolean;
  };
  features: {
    offlineMode: boolean;
    pullToRefresh: boolean;
    nativeNav: boolean;
    biometricAuth: boolean;
  };
  offlinePage: {
    enabled: boolean;
    title: string;
    message: string;
    backgroundColor: string;
    textColor: string;
    imageUrl: string | null;
  };
  buildSettings: {
    version: string;
    buildNumber: string;
    keystoreAlias: string;
    keystorePassword: string;
  };
}

export interface BuildLog {
  id: string;
  message: string;
  status: 'pending' | 'success' | 'error' | 'processing';
  timestamp: number;
}

export interface AiSuggestion {
  suggestedName: string;
  suggestedColor: string;
  suggestedDescription: string;
  featuresDetected: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  priceUSD: string;
  priceINR: string;
  period: string;
  description: string;
  features: string[];
  notIncluded: string[];
  cta: string;
  popular: boolean;
  color: string;
  allowedFeatures: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  plan: string;
  status: 'Active' | 'Banned';
  joinedDate: string;
}

export interface PaymentConfig {
  upiId: string;
  merchantName: string;
  qrCodeUrl: string | null;
  paypalEmail: string;
  supportEmail: string;
}
