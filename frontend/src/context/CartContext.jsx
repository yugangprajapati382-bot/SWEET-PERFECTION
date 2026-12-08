import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { api } from "../services/api.js";
import { useAuth } from "./AuthContext.jsx";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

// Keep these in step with backend/config/constants.js. The server recalculates anyway.
const FREE_OVER = 1000;
const FEE = 80;

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("md-cart")) || []; } catch { return []; }
  });
  const synced = useRef(false);

  // Items look like { product: {_id, name, price, image, stock}, qty }.
  useEffect(() => { localStorage.setItem("md-cart", JSON.stringify(items)); }, [items]);

  // On login, merge the saved server cart with whatever the guest added.
  // Using max (not sum) means refreshing the page never doubles quantities.
  useEffect(() => {
    if (!user) { synced.current = false; return; }
    let live = true;
    api.get("/cart").then(({ data }) => {
      if (!live) return;
      setItems((local) => {
        const map = new Map();
        [...data.items, ...local].forEach((i) => {
          const id = i.product._id;
          map.set(id, { product: i.product, qty: Math.max(map.get(id)?.qty || 0, i.qty) });
        });
        return [...map.values()];
      });
    }).catch(() => {}).finally(() => { synced.current = true; });
    return () => { live = false; };
  }, [user]);

  // Push changes to the server (debounced) while logged in.
  useEffect(() => {
    if (!user || !synced.current) return;
    const t = setTimeout(() => api.put("/cart", { items: items.map((i) => ({ product: i.product._id, qty: i.qty })) }).catch(() => {}), 500);
    return () => clearTimeout(t);
  }, [items, user]);

  // Logging out empties the local cart so the next person doesn't inherit it.
  const wasUser = useRef(false);
  useEffect(() => {
    if (wasUser.current && !user) setItems([]);
    wasUser.current = !!user;
  }, [user]);

  const add = (product, qty = 1) =>
    setItems((cur) => {
      const found = cur.find((i) => i.product._id === product._id);
      const max = product.stock ?? 99;
      if (found) return cur.map((i) => (i === found ? { ...i, qty: Math.min(max, i.qty + qty) } : i));
      return [...cur, { product: { _id: product._id, name: product.name, price: product.price, image: product.image, stock: product.stock }, qty: Math.min(max, qty) }];
    });
  const setQty = (id, qty) => setItems((cur) => cur.map((i) => (i.product._id === id ? { ...i, qty: Math.max(1, Math.min(i.product.stock ?? 99, qty)) } : i)));
  const remove = (id) => setItems((cur) => cur.filter((i) => i.product._id !== id));
  const clear = () => setItems([]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
    const delivery = !items.length || subtotal >= FREE_OVER ? 0 : FEE;
    return { count: items.reduce((n, i) => n + i.qty, 0), subtotal, delivery, total: subtotal + delivery };
  }, [items]);

  return <CartContext.Provider value={{ items, add, setQty, remove, clear, ...totals }}>{children}</CartContext.Provider>;
}
