import React, { useState } from "react";
import "./App.css";
function App() {
  const [cartCount, setCartCount] = useState(0);
  const [addedId, setAddedId] = useState(null);
  const products = [
    { id: 1, name: "Wooden Dining Table", price: "₹18,000", tag: "Hot", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80" },
    { id: 2, name: "Cozy Sofa", price: "₹32,000", tag: "New", img: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80" },
    { id: 3, name: "Bookshelf", price: "₹8,500", tag: "Sale", img: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&q=80" },
    { id: 4, name: "Bedside Lamp", price: "₹2,200", tag: "New", img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80" },
    { id: 5, name: "Lounge Chair", price: "₹14,000", tag: "Hot", img: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80" },
    { id: 6, name: "Wooden Bed Frame", price: "₹24,000", tag: "Sale", img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80" },
    { id: 7, name: "Coffee Table", price: "₹7,500", tag: "New", img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80" },
    { id: 8, name: "Wall Mirror", price: "₹3,800", tag: "Hot", img: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80" },
  ];
  const handleAdd = (id) => {
    setCartCount(c => c + 1);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 900);
  };
  return (
    <div>
      <header className="navbar">
        <h2>🪵 TheCozyCabin</h2>
        <ul>
          {["Home", "Products", "About"].map(item => <li key={item}>{item}</li>)}
          <li className="cart-li">Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}</li>
        </ul>
      </header>
      <div className="banner">
        <h1>Warm Up Your Home</h1>
        <p>Handpicked furniture & décor for cozy living spaces</p>
        <button className="banner-btn">Shop Now →</button>
      </div>
      <div className="section-title">Our Collection</div>
      <div className="container">
        {products.map(p => (
          <div className="card" key={p.id}>
            <div className="img-wrap">
              <img src={p.img} alt={p.name} />
              <span className={`tag tag-${p.tag.toLowerCase()}`}>{p.tag}</span>
            </div>
            <div className="card-body">
              <h3>{p.name}</h3>
              <p className="price">{p.price}</p>
              <button
                className={addedId === p.id ? "added" : ""}
                onClick={() => handleAdd(p.id)}>
                {addedId === p.id ? "✓ Added!" : "Add to Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>
      <footer className="footer">
        <p>© 2026 TheCozyCabin · Contact · About Us · Returns</p>
      </footer>
    </div>
  );
}
export default App;

