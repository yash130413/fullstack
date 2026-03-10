import ProductCard from "./ProductCard";

function ProductList({ products, viewMode }) {
  if (products.length === 0) {
    return <p className="no-results">No products found</p>;
  }

  return (
    <div className={`product-list ${viewMode}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} viewMode={viewMode} />
      ))}
    </div>
  );
}

export default ProductList;
