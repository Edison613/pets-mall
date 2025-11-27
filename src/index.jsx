import React from 'react';
import ReactDOM from 'react-dom/client';

const products = [
  { id: 1, name: "Premium Dog Food", desc: "Nutritious and delicious", img: "https://via.placeholder.com/150" },
  { id: 2, name: "Organic Cat Food", desc: "Healthy and natural", img: "https://via.placeholder.com/150" }
];

function ProductCard({ product }) {
  const [bought, setBought] = React.useState(false);

  return (
    <div className="card">
      <div className="card-content">
        <img src={product.img} alt={product.name} className="rounded mb-2" />
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-sm text-gray-600">{product.desc}</p>
        <button className="button mt-2 w-full" onClick={() => setBought(true)}>
          {bought ? "✔ 已购买" : "Buy Now"}
        </button>
      </div>
    </div>
  );
}

function ProductList() {
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

function PetLifestyleApp() {
  const [activeTab, setActiveTab] = React.useState("food");

  return (
    <div className="min-h-screen p-4 pb-20">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-lg font-semibold">PetLife Mall</h1>
        <span>🛒</span>
      </header>

      <input type="text" placeholder="Search..." className="input mb-4" />

      <div className="tabs-list">
        {["food", "toys", "health", "travel"].map((tab) => (
          <button
            key={tab}
            className={`tabs-trigger ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "food" && <ProductList />}
      {activeTab === "toys" && <p className="text-center text-gray-500">Toys coming soon...</p>}
      {activeTab === "health" && <p className="text-center text-gray-500">Health services coming soon...</p>}
      {activeTab === "travel" && <p className="text-center text-gray-500">Travel options coming soon...</p>}

      <footer>
        <span>🐾</span>
        <span>❤️</span>
        <span>👤</span>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<PetLifestyleApp />);
