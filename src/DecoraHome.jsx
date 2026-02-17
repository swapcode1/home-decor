import React from "react";
import "./DecoraHome.css";

const whyChooseData = [
  "Lighting",
  "Wall Décor",
  "Kitchen Décor",
  "All Products",
];

const products = [
  { name: "Modern Dome Pendant", price: "$31.99" },
  { name: "Vintage Style Wall Art", price: "$76.99" },
  { name: "Elegant Ceramic Vase", price: "$32.99" },
  { name: "Oak Wood Table Lamp", price: "$92.99" },
];

export default function DecoraHome() {
  return (
    <div className="decora">
      {/* WHY CHOOSE DECORA */}
      <section className="section">
        <h2>Why Choose Decora?</h2>
        <div className="grid">
          {whyChooseData.map((item) => (
            <div className="card" key={item}>
              <div className="img" />
              <h4>{item}</h4>
              <button>Shop Now →</button>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="section soft">
        <h2>Featured Collection</h2>

        <div className="features">
          <span>✔ Premium Materials</span>
          <span>✔ Handcrafted Designs</span>
          <span>✔ Affordable</span>
          <span>✔ Pan‑India Delivery</span>
        </div>

        <div className="grid">
          {products.map((p) => (
            <div className="product" key={p.name}>
              <div className="img" />
              <h4>{p.name}</h4>
              <p>{p.price}</p>
              <button>View Details →</button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <h3>DECORA</h3>
          <p>Timeless décor for a modern home.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        <div>
          <h4>Join our mailing list</h4>
          <input type="email" placeholder="Email address" />
          <button>Subscribe</button>
        </div>
      </footer>
    </div>
  );
}
