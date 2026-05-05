"use client";
import { useCart } from "./context/CartContext";

const productos = [
  { name: "iPhone 15 Pro", price: 999 },
  { name: "MacBook Air M3", price: 1299 },
  { name: "Apple Watch Series 10", price: 499 },
];

export default function HomePage() {
  const { addToCart } = useCart();

  return (
    <div style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
      <header style={{ backgroundColor: "#000", color: "#fff", padding: "1rem", textAlign: "center", fontSize: "1.5rem", letterSpacing: "2px" }}>
        VELTRON - Catálogo
      </header>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem", padding: "2rem" }}>
        {productos.map((p, i) => (
          <div key={i} style={{ backgroundColor: "#f9f9f9", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", textAlign: "center" }}>
            <h3 style={{ marginBottom: "0.5rem" }}>{p.name}</h3>
            <p style={{ marginBottom: "1rem", fontWeight: "bold" }}>${p.price}</p>
            <button
              onClick={() => addToCart(p)}
              style={{
                backgroundColor: "#0044cc",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "0.5rem 1rem",
                cursor: "pointer",
                transition: "background-color 0.3s ease"
              }}
            >
              Añadir al carrito
            </button>
          </div>
        ))}
      </section>

      <footer style={{ textAlign: "center", padding: "1rem", backgroundColor: "#000", color: "#fff" }}>
        © 2026 VELTRON - Todos los derechos reservados
      </footer>
    </div>
  );
}
