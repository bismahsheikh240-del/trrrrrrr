import { createContext, useContext, useEffect, useReducer, ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
  type: "product" | "custom" | "upload";
}

type State = { items: CartItem[] };
type Action =
  | { type: "ADD"; item: CartItem }
  | { type: "REMOVE"; id: string; size: string }
  | { type: "QTY"; id: string; size: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "INIT"; state: State };

const KEY = "tt_cart_v1";

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "INIT": return action.state;
    case "ADD": {
      const idx = state.items.findIndex(i => i.id === action.item.id && i.size === action.item.size);
      if (idx >= 0) {
        const items = [...state.items];
        items[idx] = { ...items[idx], quantity: items[idx].quantity + action.item.quantity };
        return { items };
      }
      return { items: [...state.items, action.item] };
    }
    case "REMOVE":
      return { items: state.items.filter(i => !(i.id === action.id && i.size === action.size)) };
    case "QTY":
      return { items: state.items.map(i =>
        i.id === action.id && i.size === action.size ? { ...i, quantity: Math.max(1, action.quantity) } : i) };
    case "CLEAR": return { items: [] };
  }
}

interface Ctx {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (id: string, size: string) => void;
  setQty: (id: string, size: string, q: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  delivery: number;
  total: number;
}

const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(KEY) : null;
      if (raw) dispatch({ type: "INIT", state: JSON.parse(raw) });
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  }, [state]);

  const subtotal = state.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const delivery = state.items.length === 0 ? 0 : subtotal >= 3000 ? 0 : 150;
  const count = state.items.reduce((s, i) => s + i.quantity, 0);

  const value: Ctx = {
    items: state.items,
    add: (item) => dispatch({ type: "ADD", item }),
    remove: (id, size) => dispatch({ type: "REMOVE", id, size }),
    setQty: (id, size, q) => dispatch({ type: "QTY", id, size, quantity: q }),
    clear: () => dispatch({ type: "CLEAR" }),
    count, subtotal, delivery, total: subtotal + delivery,
  };
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}

export function formatPKR(n: number) {
  return "Rs " + n.toLocaleString("en-PK");
}
