
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, Variant } from '../types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  addItem: (product: Product, variant: Variant) => void;
  removeItem: (productId: string, variantKey: string) => void;
  updateQuantity: (productId: string, variantKey: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
}

const getVariantKey = (variant: Variant) => `${variant.size || ''}-${variant.color || ''}`;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      setOpen: (open) => set({ isOpen: open }),
      addItem: (product, variant) => {
        const variantKey = getVariantKey(variant);
        const existingItem = get().items.find(
          item => item.id === product.id && getVariantKey(item.selectedVariant) === variantKey
        );

        if (existingItem) {
          set({
            items: get().items.map(item =>
              item.id === product.id && getVariantKey(item.selectedVariant) === variantKey
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          set({ items: [...get().items, { ...product, selectedVariant: variant, quantity: 1 }] });
        }
        set({ isOpen: true });
      },
      removeItem: (productId, variantKey) => {
        set({
          items: get().items.filter(
            item => !(item.id === productId && getVariantKey(item.selectedVariant) === variantKey)
          )
        });
      },
      updateQuantity: (productId, variantKey, quantity) => {
        if (quantity < 1) return;
        set({
          items: get().items.map(item =>
            item.id === productId && getVariantKey(item.selectedVariant) === variantKey
              ? { ...item, quantity }
              : item
          )
        });
      },
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        return get().items.reduce((acc, item) => acc + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'zhubajie-cart-storage',
    }
  )
);
