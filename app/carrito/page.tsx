"use client";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function CarritoPage() {
  const { cart, clearCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const [showModal, setShowModal] = useState(false);

  const finalizarCompra = () => {
    clearCart();
    setShowModal(true);
  };

  return (
    <div style={{ fontFamily: "Helvetica, Arial, sans-serif", margin: 0 }}>
      <header style={{ backgroundColor: "#000", color: "#fff", padding: "1rem", textAlign: "center", fontSize: "1.5rem", letterSpacing: "2px" }}>
        VELTRON - Carrito
      </header>

      <section
        style={{
          maxWidth: "700px",
          margin: "2rem auto",
          padding: "2rem",
          borderRadius: "12px",
          backgroundColor: "#f9f9f9",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Tu Carrito</h1>

        {cart.length === 0 ? (
          <p style={{ textAlign: "center", color: "#555" }}>No hay productos en el carrito.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "0.75rem 1rem",
                  borderBottom: "1px solid #ddd"
                }}
              >
                <span>{item.name}</span>
                <span>${item.price}</span>
              </li>
            ))}
          </ul>
        )}

        <h2 style={{ textAlign: "right", marginTop: "1.5rem" }}>Total: ${total}</h2>

        {cart.length > 0 && (
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <button
              style={{
                backgroundColor: "#0044cc",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "0.75rem 1.5rem",
                fontSize: "1rem",
                fontWeight: "500",
                cursor: "pointer",
                transition: "background-color 0.3s ease"
              }}
              onClick={finalizarCompra}
            >
              Finalizar compra
            </button>
          </div>
        )}
      </section>

      {/* Modal con animación */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            animation: "fadeIn 0.5s ease"
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              padding: "2rem",
              borderRadius: "12px",
              textAlign: "center",
              maxWidth: "400px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              animation: "scaleUp 0.4s ease"
            }}
          >
            <h2>¡Gracias por tu compra!</h2>
            <p>Tu pedido ha sido procesado con éxito.</p>
            <button
              style={{
                marginTop: "1rem",
                backgroundColor: "#0044cc",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "0.5rem 1rem",
                cursor: "pointer"
              }}
              onClick={() => setShowModal(false)}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      <footer style={{ textAlign: "center", padding: "1rem", backgroundColor: "#000", color: "#fff" }}>
        © 2026 VELTRON - Todos los derechos reservados
      </footer>

      {/* Animaciones CSS */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
