import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export function Navbar() {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [productSuggestions, setProductSuggestions] = useState([]);
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    // Cart count
    API.get("/cart").then(res => setCartCount(res.data.length)).catch(() => setCartCount(0));

    // Fetch all products for suggestions
    API.get("/products").then(res => setAllProducts(res.data)).catch(err => console.log(err));
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);

    if (value.length === 0) {
      setProductSuggestions([]);
      return;
    }

    // Only filter by product name
    const filtered = allProducts.filter(p =>
      p.name.toLowerCase().includes(value.toLowerCase())
    );
    setProductSuggestions(filtered.slice(0, 5));
  };

  // Click suggestion → navigate to Products page with query
  const handleSuggestionClick = (product) => {
    setSearchText(product.name);
    setProductSuggestions([]);
    navigate(`/products?search=${encodeURIComponent(product.name)}`);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 shadow-sm">
      <Link className="navbar-brand fw-bold fs-4" to="/">🛍 DAILY LIFE .COM</Link>

      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarContent">
        <div className="d-flex mx-auto w-50 position-relative">
          <input
            className="form-control me-2 rounded-pill"
            placeholder="Search products..."
            value={searchText}
            onChange={handleSearch}
          />
          <button className="btn btn-warning rounded-pill px-3"><i className="bi bi-search"></i></button>

          {productSuggestions.length > 0 && (
            <ul className="list-group position-absolute top-100 start-0 w-100 z-3">
              {productSuggestions.map(p => (
                <li key={p.id} className="list-group-item list-group-item-action"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleSuggestionClick(p)}
                >
                  {p.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <ul className="navbar-nav ms-auto align-items-center">
          <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/products">Products</Link></li>

          <li className="nav-item">
            <Link className="nav-link position-relative" to="/cart">
              <i className="bi bi-cart-fill fs-5"></i>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{cartCount}</span>
              )}
            </Link>
          </li>

          <li className="nav-item"><Link className="nav-link" to="/orders">Orders</Link></li>

          {!localStorage.getItem("token") ? (
            <>
              <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
            </>
          ) : (
            <li className="nav-item"><button className="btn btn-outline-light ms-2" onClick={logout}>Logout</button></li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;