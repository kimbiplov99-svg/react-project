import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart, onBuy, onDetails }) {
  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <div className="grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onBuy={onBuy}
          onDetails={onDetails}
        />
      ))}
    </div>
  );
}

export default ProductList;
