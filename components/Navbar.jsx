const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>ShopEase</h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/cart">Cart</a>
        <a href="/login">Login</a>
      </div>
    </nav>
  );
};

export default Navbar;
