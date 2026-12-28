import { create } from 'zustand'
import { Store } from '@tanstack/react-store'
import Cookies from 'js-cookie'

// Zustand: language preference + gallery order/filter (persisted to localStorage)
type UiState = {
  lang: string
  setLang: (lang: string) => void
  galleryOrder: string[]
  setGalleryOrder: (order: string[]) => void
}
export const useUiStore = create<UiState>((set) => ({
  lang: 'en',
  setLang: (lang) => {
    set({ lang })
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('certfolio-lang', lang)
      Cookies.set('certfolio-lang', lang, { expires: 365, sameSite: 'lax' })
    }
  },
  galleryOrder: [],
  setGalleryOrder: (galleryOrder) => set({ galleryOrder }),
}))

// TanStack Store: tiny site state — gallery density toggle (complements Zustand)
export const densityStore = new Store<'comfortable' | 'compact'>('comfortable')
