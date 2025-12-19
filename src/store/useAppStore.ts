import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  isAgeVerified: boolean
  verifyAge: () => void
  isSidebarOpen: boolean
  toggleSidebar: () => void
  appMode: 'mvp' | 'full'
  setAppMode: (mode: 'mvp' | 'full') => void
  isAnonymousMode: boolean
  toggleAnonymousMode: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isAgeVerified: false,
      verifyAge: () => set({ isAgeVerified: true }),
      isSidebarOpen: false,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      appMode: 'mvp',
      setAppMode: (mode) => set({ appMode: mode }),
      isAnonymousMode: false,
      toggleAnonymousMode: () => set((state) => ({ isAnonymousMode: !state.isAnonymousMode })),
    }),
    {
      name: 'shandons-den-storage',
    }
  )
)
