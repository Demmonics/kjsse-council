import { create } from 'zustand'

export const useStore = create((set) => ({
  expandedMemberId: null,
  setExpandedMember: (id) =>
    set((state) => ({
      expandedMemberId: state.expandedMemberId === id ? null : id,
    })),

  selectedEvent: null,
  setSelectedEvent: (event) => set({ selectedEvent: event }),
}))
