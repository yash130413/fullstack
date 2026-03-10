import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 60000, image: "💻", rating: 4.5 },
    { id: 2, name: "Headphones", category: "Electronics", price: 2000, image: "🎧", rating: 4.0 },
    { id: 3, name: "T-shirt", category: "Clothing", price: 800, image: "👕", rating: 4.8 },
    { id: 4, name: "Shoes", category: "Clothing", price: 2500, image: "👟", rating: 4.3 },
    { id: 5, name: "Coffee Mug", category: "Home", price: 300, image: "☕", rating: 4.7 },
  ];

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <header className="header">
        <h1>Product Search</h1>
        <p>Find products quickly</p>
      </header>
      <div className="container">
        <div className="controls">
          <SearchBar searchText={searchText} setSearchText={setSearchText} />
          <div className="filter-row">
            <CategoryFilter category={category} setCategory={setCategory} />
            <div className="view-toggle">
              <button
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "active" : ""}
                title="Grid View"
              >
                ▦
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={viewMode === "list" ? "active" : ""}
                title="List View"
              >
                ☰
              </button>
            </div>
          </div>
        </div>
        {loading ? (
          <div className={`product-list ${viewMode}`}>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-image"></div>
                <div className="skeleton-title"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-price"></div>
              </div>
            ))}
          </div>
        ) : (
          <ProductList products={filteredProducts} viewMode={viewMode} />
        )}
      </div>
    </div>
  );
}

export default App;
