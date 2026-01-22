import { create } from 'zustand';
import { Player } from '../types';
import { supabase } from '../lib/supabase';

interface UserState {
  user: Player | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  setUser: (user: Player | null) => void;
  checkSession: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  checkSession: async () => {
    set({ isLoading: true });
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        // Fetch player profile
        const { data: player } = await supabase
          .from('players')
          .select('*')
          .eq('id', session.user.id)
          .single();
          
        if (player) {
          set({ user: player, isAuthenticated: true });
        }
      }
    } catch (error) {
      console.error('Session check failed', error);
    } finally {
      set({ isLoading: false });
    }
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, isAuthenticated: false });
  }
}));
