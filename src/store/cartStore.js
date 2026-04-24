import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      closeCart: () => set({ isOpen: false }),

      addItem: (item) => set((state) => {
        const itemId = item._id || item.id; 
        const isExisting = state.items.some(i => (i._id || i.id) === itemId);

        // التعديل الهندسي: استخدام map لضمان عدم تحوير الحالة الأصلية (Immutability)
        if (isExisting) {
          return {
            items: state.items.map(i => 
              (i._id || i.id) === itemId 
                ? { ...i, quantity: i.quantity + 1 } 
                : i
            )
          };
        }

        return { 
          items: [...state.items, { ...item, quantity: 1, normalizedId: itemId }]
        };
      }),

      removeItem: (idToRemove) => set((state) => ({
        items: state.items.filter(item => (item._id || item.id) !== idToRemove)
      })),

      updateQuantity: (idToUpdate, amount) => set((state) => ({
        items: state.items.map(item => {
          if ((item._id || item.id) === idToUpdate) {
            return { ...item, quantity: Math.max(1, item.quantity + amount) };
          }
          return item;
        })
      })),

      clearCart: () => set({ items: [] }),

      getCartTotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      }
    }),
    {
      name: 'maxpotato-cart-storage',
      storage: createJSONStorage(() => localStorage), 
      partialize: (state) => ({ items: state.items }), 
    }
  )
);

// done