import { useState } from "react";
import { API_URL } from "./api.js";
import Header from "./components/Header.jsx";
import FilterBar from "./components/FilterBar.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import CartPanel from "./components/CartPanel.jsx";

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("all");

  // ─────────────────────────────────────────────────────────────
  // CHECKPOINT 1 — fetch on mount
  //   • add `useEffect` to the import at the top of this file
  //   • create state: products (start as []) and loading (start as true)
  //   • inside useEffect (with the right dependency array!) call
  //       fetch(API_URL)  →  response.json()  →  setProducts(data)
  //   • while loading, show a "ກຳລັງໂຫຼດ…" message instead of the grid

  

  //
  // CHECKPOINT 2 — errors
  //   • create state: error (start as null)
  //   • wrap the fetch in try / catch / finally
  //   • check `response.ok` — fetch does NOT throw on 404 or 500!
  //   • show a readable error message (never a blank page)
  //   • set loading to false in `finally`, so the spinner never gets stuck
  //
  // CHECKPOINT 3 — empty + Retry
  //   • if the API returns [] show "ຍັງບໍ່ມີສິນຄ້າໃນຮ້ານ"
  //   • add a Retry button to the error message that fetches again
  //     (hint: a small piece of state that the effect depends on)
  //
  // CHECKPOINT 4 — test every state, on purpose
  //   change API_URL in src/api.js to  "/api/products?fail=1"  then
  //   "/api/products?empty=1"  — take a screenshot of each state for your README.
  //   Open the browser's Network tab: you should NOT see requests repeating.
  // ─────────────────────────────────────────────────────────────

  const products = []; // TODO: replace with state that is filled by fetch

  // ── cart (unchanged from the Bug Hunt shop) ──
  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((i) => i.id === product.id);
      if (existing) {
        return current.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...current, { ...product, qty: 1 }];
    });
  }
  function increase(id) {
    setCart((current) => current.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
  }
  function decrease(id) {
    setCart((current) =>
      current.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0)
    );
  }
  function removeFromCart(id) {
    setCart((current) => current.filter((i) => i.id !== id));
  }

  // derived at render — never their own useState
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const visible =
    category === "all" ? products : products.filter((p) => p.category === category);

  // TODO (Checkpoints 1–3): decide what to show — loading, error, empty, or the grid.
  const content = <ProductGrid products={visible} onAdd={addToCart} />;

  return (
    <div className="wrap">
      <Header shopName="ຮ້ານ Lao Handmade" itemCount={itemCount} />
      <div className="layout">
        <div>
          <FilterBar value={category} onChange={setCategory} />
          {content}
        </div>
        <CartPanel
          cart={cart}
          total={total}
          onIncrease={increase}
          onDecrease={decrease}
          onRemove={removeFromCart}
        />
      </div>
    </div>
  );
}

export default App;
