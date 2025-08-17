// Authentication and user management system

export interface User {
  id: string;
  email?: string;
  name?: string;
  avatar?: string;
  provider: 'google' | 'facebook' | 'twitter' | 'linkedin' | 'email';
  subscription: 'free' | 'premium';
  createdAt: Date;
  lastLoginAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Mock authentication - in production this would use real OAuth/JWT
class AuthService {
  private currentUser: User | null = null;
  private listeners: Set<(state: AuthState) => void> = new Set();

  constructor() {
    // Check localStorage for existing session
    const savedUser = localStorage.getItem('rabat_user');
    if (savedUser) {
      try {
        this.currentUser = JSON.parse(savedUser);
      } catch (e) {
        localStorage.removeItem('rabat_user');
      }
    }
  }

  subscribe(listener: (state: AuthState) => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notifyListeners() {
    const state: AuthState = {
      user: this.currentUser,
      isAuthenticated: !!this.currentUser,
      isLoading: false
    };
    this.listeners.forEach(listener => listener(state));
  }

  async signIn(provider: string, email?: string): Promise<{ success: boolean; error?: string }> {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create mock user
      const user: User = {
        id: `user_${Date.now()}`,
        email: email || `user@${provider}.com`,
        name: `User via ${provider}`,
        provider: provider as any,
        subscription: 'free', // Default to free
        createdAt: new Date(),
        lastLoginAt: new Date()
      };

      this.currentUser = user;
      localStorage.setItem('rabat_user', JSON.stringify(user));
      this.notifyListeners();

      return { success: true };
    } catch (error) {
      return { success: false, error: 'فشل في تسجيل الدخول' };
    }
  }

  async signOut(): Promise<void> {
    this.currentUser = null;
    localStorage.removeItem('rabat_user');
    this.notifyListeners();
  }

  async upgradeSubscription(): Promise<{ success: boolean; error?: string }> {
    if (!this.currentUser) {
      return { success: false, error: 'غير مسجل دخول' };
    }

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      this.currentUser.subscription = 'premium';
      localStorage.setItem('rabat_user', JSON.stringify(this.currentUser));
      this.notifyListeners();

      return { success: true };
    } catch (error) {
      return { success: false, error: 'فشل في معالجة الدفع' };
    }
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return !!this.currentUser;
  }

  isPremium(): boolean {
    return this.currentUser?.subscription === 'premium';
  }

  getAuthState(): AuthState {
    return {
      user: this.currentUser,
      isAuthenticated: !!this.currentUser,
      isLoading: false
    };
  }
}

// Export singleton instance
export const authService = new AuthService();

// Hook for React components
import { useState, useEffect } from 'react';

export function useAuth(): AuthState & {
  signIn: (provider: string, email?: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  upgradeSubscription: () => Promise<{ success: boolean; error?: string }>;
} {
  const [authState, setAuthState] = useState<AuthState>(authService.getAuthState());

  useEffect(() => {
    const unsubscribe = authService.subscribe(setAuthState);
    return unsubscribe;
  }, []);

  return {
    ...authState,
    signIn: authService.signIn.bind(authService),
    signOut: authService.signOut.bind(authService),
    upgradeSubscription: authService.upgradeSubscription.bind(authService)
  };
}

// Utility functions
export function requireAuth(): boolean {
  return authService.isAuthenticated();
}

export function requirePremium(): boolean {
  return authService.isAuthenticated() && authService.isPremium();
}

export function getSubscriptionStatus(): 'free' | 'premium' | 'none' {
  const user = authService.getCurrentUser();
  if (!user) return 'none';
  return user.subscription;
}
