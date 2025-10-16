// App.jsx - React component for KL University Store (CDN + Babel setup)

const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: "$20",
    shortDesc: "Smooth and fast response",
    image: "https://via.placeholder.com/600x350?text=Wireless+Mouse",
    fullDesc:
      "A high-precision wireless mouse with ergonomic design and long battery life.",
  },
  {
    id: 2,
    name: "Bluetooth Headphones",
    price: "$50",
    shortDesc: "Noise-cancelling comfort",
    image: "https://via.placeholder.com/600x350?text=Bluetooth+Headphones",
    fullDesc:
      "Experience deep bass and clear sound with these wireless headphones.",
  },
];

function App() {
  const [selectedProduct, setSelectedProduct] = React.useState(null);

  return (
    <div className="App">
      <h2>KL University Store</h2>
      <div className="product-list">
        {products.map((p) => (
          <div
            key={p.id}
            className="product-card"
            onClick={() => setSelectedProduct(p)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setSelectedProduct(p);
            }}
          >
            <h3>{p.name}</h3>
            <p className="price">{p.price}</p>
            <p className="muted">{p.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay" onClick={() => setSelectedProduct(null)}>
          <div
            className="popup"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-title"
          >
            <button
              className="close-btn"
              aria-label="Close"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>
            <h2 id="popup-title">{selectedProduct.name}</h2>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <p>{selectedProduct.fullDesc}</p>
            <p>
              <b>Price:</b> {selectedProduct.price}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
