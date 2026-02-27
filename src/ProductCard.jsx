function ProductCard({ product, onAddToCart, onBuy, onDetails }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>Rs. {product.price}</p>
      <div className="card-actions">
        <button type="button" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
        <button className="buy-btn" type="button" onClick={() => onBuy(product)}>
          Buy
        </button>
        <button className="outline-btn" type="button" onClick={() => onDetails(product)}>
          Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
