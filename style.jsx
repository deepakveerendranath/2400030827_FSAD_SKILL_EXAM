import React, { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: "$20",
    shortDesc: "Smooth and fast response",
    image: "https://via.placeholder.com/200",
    fullDesc: "A high-precision wireless mouse with ergonomic design and long battery life."
  },
  {
    id: 2,
    name: "Bluetooth Headphones",
    price: "$50",
    shortDesc: "Noise-cancelling comfort",
    image: "https://via.placeholder.com/200",
    fullDesc: "Experience deep bass and clear sound with these wireless headphones."
  }
];

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="App">
      <h2>KL University Store</h2>
      <div className="product-list">
        {products.map((p) => (
          <div
            key={p.id}
            className="product-card"
            onClick={() => setSelectedProduct(p)}
          >
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <p>{p.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup">
            <button className="close-btn" onClick={() => setSelectedProduct(null)}>
              ✕
            </button>
            <h2>{selectedProduct.name}</h2>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <p>{selectedProduct.fullDesc}</p>
            <p><b>Price:</b> {selectedProduct.price}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
