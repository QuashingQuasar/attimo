import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'sonner';
import { CartItem, createStorefrontCheckout, type ShopifyContext } from '@/lib/shopify';

interface CartStore {
  items: CartItem[];
  cartId: string | null;
  checkoutUrl: string | null;
  isLoading: boolean;
  
  addItem: (item: CartItem) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  setCartId: (cartId: string) => void;
  setCheckoutUrl: (url: string) => void;
  setLoading: (loading: boolean) => void;
  // Shopify localization context for the active storefront locale: country
  // pins the checkout market/currency (buyerIdentity), language sets the
  // checkout language (@inContext). Pass it for language markets (France →
  // {country:"FR",language:"FR"}); omit for default/dk/se (English checkout).
  createCheckout: (context?: ShopifyContext) => Promise<void>;
}

// A cart line read back from localStorage is untrusted: it may come from an
// older build with a different shape, or be corrupted. The drawer reads
// product.node.title, price.amount and quantity on every line, and one bad
// line threw during render and took the whole header island (nav + cart)
// down on every page. Keep only lines the drawer and cartCreate can use, with
// a positive whole quantity.
function sanitizeItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const out: CartItem[] = [];
  for (const it of raw) {
    if (!it || typeof it !== 'object') continue;
    const line = it as Partial<CartItem>;
    const qty = Math.floor(Number(line.quantity));
    if (
      typeof line.variantId !== 'string' || !line.variantId ||
      !line.product?.node || typeof line.product.node.title !== 'string' ||
      !line.price || !Number.isFinite(parseFloat(line.price.amount)) ||
      !Number.isFinite(qty) || qty < 1
    ) continue;
    out.push({
      ...(line as CartItem),
      quantity: qty,
      selectedOptions: Array.isArray(line.selectedOptions) ? line.selectedOptions : [],
    });
  }
  return out;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      checkoutUrl: null,
      isLoading: false,

      addItem: (item) => {
        const { items } = get();
        const existingItem = items.find(i => i.variantId === item.variantId);
        
        if (existingItem) {
          set({
            items: items.map(i =>
              i.variantId === item.variantId
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
          });
        } else {
          set({ items: [...items, item] });
        }
      },

      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantId);
          return;
        }
        
        set({
          items: get().items.map(item =>
            item.variantId === variantId ? { ...item, quantity } : item
          )
        });
      },

      removeItem: (variantId) => {
        set({
          items: get().items.filter(item => item.variantId !== variantId)
        });
      },

      clearCart: () => {
        set({ items: [], cartId: null, checkoutUrl: null });
      },

      setCartId: (cartId) => set({ cartId }),
      setCheckoutUrl: (checkoutUrl) => set({ checkoutUrl }),
      setLoading: (isLoading) => set({ isLoading }),

      createCheckout: async (context?: ShopifyContext) => {
        const { items, setLoading, setCheckoutUrl } = get();
        if (items.length === 0) return;

        // Clear any prior checkoutUrl first so a failed attempt can't redirect
        // the caller to a stale/expired checkout from an earlier click.
        setCheckoutUrl(null);
        setLoading(true);
        try {
          const checkoutUrl = await createStorefrontCheckout(items, context);
          setCheckoutUrl(checkoutUrl);
        } catch (error) {
          console.error('Failed to create checkout:', error);
          const message = error instanceof Error ? error.message : 'Could not start checkout. Please try again.';
          toast.error(message);
        } finally {
          setLoading(false);
        }
      }
    }),
    {
      name: 'shopify-cart',
      // Persist the cart contents only. isLoading and checkoutUrl describe one
      // checkout attempt in one tab: persisting them meant a tab closed (or
      // killed by the phone) while cartCreate was in flight left
      // isLoading:true in storage, and every later visit showed a disabled,
      // spinning checkout button that never recovered.
      partialize: (state) => ({ items: state.items, cartId: state.cartId }),
      // Carts saved before the partialize above still carry isLoading and
      // checkoutUrl; never take those from storage. Keeping this tab's own
      // values also matters for the cross-tab rehydrate below, which must not
      // reset a checkout that is in flight here.
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<CartStore>;
        return {
          ...current,
          items: p.items === undefined ? current.items : sanitizeItems(p.items),
          cartId: p.cartId ?? current.cartId,
          isLoading: current.isLoading,
          checkoutUrl: current.checkoutUrl,
        };
      },
    }
  )
);

// Keep open tabs on one cart. Each tab holds the cart in memory and writes the
// whole thing back on every change, so adding a product in a second tab
// overwrote (and lost) what the first tab had added. Reload from storage
// whenever another tab writes it.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === 'shopify-cart' && e.storageArea === window.localStorage) {
      void useCartStore.persist.rehydrate();
    }
  });
}
