function CategoryFilter({ category, setCategory }) {
  const categories = [
    { name: "All", icon: "🏪" },
    { name: "Electronics", icon: "⚡" },
    { name: "Clothing", icon: "👕" },
    { name: "Home", icon: "🏠" }
  ];

  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button
          key={cat.name}
          onClick={() => setCategory(cat.name)}
          className={category === cat.name ? "active" : ""}
        >
          <span className="category-icon">{cat.icon}</span>
          {cat.name}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
