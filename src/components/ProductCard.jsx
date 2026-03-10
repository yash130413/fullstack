function ProductCard({ product, viewMode }) {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? "star filled" : "star"}>
          ⭐
        </span>
      );
    }
    return stars;
  };

  return (
    <div className={`product-card ${viewMode}`}>
      <div className="product-image">{product.image}</div>
      <div className="product-details">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <div className="rating">
          {renderStars(Math.floor(product.rating))}
          <span className="rating-value">({product.rating})</span>
        </div>
        <p className="price">₹{product.price}</p>
      </div>
    </div>
  );
}

export default ProductCard;
