import { useEffect, useState } from "react";
import ProductList from "./Product.List";
import AddProduct from "./AddProduct";

function App() {
  const [authView, setAuthView] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // API CALL
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const addProduct = (product) => {
    setProducts([...products, product]);
    setShowAdd(false);
  };

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const buyNow = (product) => {
    alert(`Order placed for: ${product.title}`);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  if (!isLoggedIn) {
    return (
      <div className="auth-page">
        <div className="auth-shell">
          <section className="brand-panel">
            <p className="brand-tag">Welcome to</p>
            <h1>PrismCart App</h1>
            <p className="brand-copy">
              Smart product browsing with a bright, modern experience.
            </p>
          </section>

          <section className="auth-panel">
            <div className="auth-switch">
              <button
                className={authView === "login" ? "active" : ""}
                onClick={() => setAuthView("login")}
                type="button"
              >
                Login
              </button>
              <button
                className={authView === "signup" ? "active" : ""}
                onClick={() => setAuthView("signup")}
                type="button"
              >
                Signup
              </button>
            </div>

            {authView === "signup" ? (
              <form className="auth-form" onSubmit={handleSignup}>
                <h2>Create your account</h2>
                <input
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button type="submit">Create Account</button>
              </form>
            ) : (
              <form className="auth-form" onSubmit={handleLogin}>
                <h2>Login to continue</h2>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button type="submit">Login</button>
              </form>
            )}
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="dashboard-head">
        <h1>PrismCart App</h1>
        <div className="head-actions">
          <button
            className="cart-btn"
            type="button"
            onClick={() => setShowCart(!showCart)}
          >
            Cart ({cartCount})
          </button>
          <button
            className="secondary-btn"
            type="button"
            onClick={() => setIsLoggedIn(false)}
          >
            Logout
          </button>
        </div>
      </div>
      <p className="subtitle">Product catalog dashboard</p>

      <div className="top-bar">
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button onClick={() => setShowAdd(true)}>+ Add Product</button>
      </div>

      {showAdd && <AddProduct addProduct={addProduct} />}

      {showCart && (
        <section className="cart-section">
          <div className="cart-title-row">
            <h2>Your Cart</h2>
            {cartItems.length > 0 && (
              <button className="outline-btn" type="button" onClick={clearCart}>
                Clear Cart
              </button>
            )}
          </div>

          {cartItems.length === 0 ? (
            <p className="cart-empty">No items in cart yet.</p>
          ) : (
            <>
              <div className="cart-list">
                {cartItems.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.title} />
                    <div className="cart-item-info">
                      <h3>{item.title}</h3>
                      <p>
                        Rs. {item.price} x {item.quantity}
                      </p>
                    </div>
                    <button
                      className="danger-btn"
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-footer">
                <strong>Total: Rs. {cartTotal.toFixed(2)}</strong>
                <button
                  className="buy-btn"
                  type="button"
                  onClick={() => alert("Checkout complete")}
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </section>
      )}

      <ProductList
        products={filteredProducts}
        onAddToCart={addToCart}
        onBuy={buyNow}
        onDetails={setSelectedProduct}
      />

      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="details-modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedProduct.title}</h2>
            <img src={selectedProduct.image} alt={selectedProduct.title} />
            <p className="price">Rs. {selectedProduct.price}</p>
            <p>{selectedProduct.description || "No description available."}</p>
            <button type="button" onClick={() => setSelectedProduct(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
