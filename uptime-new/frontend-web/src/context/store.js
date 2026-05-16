import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,

  setUser: (user) => set({ user }),
  setTokens: (accessToken, refreshToken) =>
    set({ accessToken, refreshToken, isAuthenticated: !!accessToken }),
  setLoading: (isLoading) => set({ isLoading }),
  
  logout: () =>
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
    }),
}));

export const useUIStore = create((set) => ({
  isMenuOpen: false,
  notification: null,

  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  closeMenu: () => set({ isMenuOpen: false }),
  showNotification: (message, type = 'info') =>
    set({ notification: { message, type, id: Date.now() } }),
  clearNotification: () => set({ notification: null }),
}));

export const useContentStore = create((set) => ({
  contents: [],
  isLoading: false,
  hasMore: true,
  page: 1,

  setContents: (contents) => set({ contents }),
  addContents: (contents) => 
    set((state) => ({ contents: [...state.contents, ...contents] })),
  setLoading: (isLoading) => set({ isLoading }),
  setPage: (page) => set({ page }),
}));
