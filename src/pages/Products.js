import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../services/api";

function Products() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get("category");
  const searchQuery = queryParams.get("search");

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const categoryMap = { electronics: 1, men: 2, women: 3 };
  const categoryId = category ? categoryMap[category] : null;

  // 🔹 Fetch products
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = categoryId
          ? await API.get(`/products/category/${categoryId}`)
          : await API.get("/products");

        setProducts(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [categoryId]);

  // 🔹 Filter products
  useEffect(() => {
    let result = products;

    if (searchQuery) {
      result = products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [products, searchQuery]);

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">
        <i className="bi bi-bag-fill me-2"></i>Products
      </h2>

      <div className="row g-4">
        {filteredProducts.length === 0 ? (
          <div className="text-center mt-5">
            <h5 className="text-muted">No Products Found 😢</h5>
          </div>
        ) : (
          filteredProducts.map((p) => (
            <div key={p.id} className="col-lg-3 col-md-4 col-sm-6">
              <div
                className="card h-100 shadow-sm rounded-4 overflow-hidden"
                style={{ transition: "0.3s" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 20px rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 10px rgba(0,0,0,0.1)";
                }}
              >
                {/* ✅ IMAGE FIX */}
                <img
                  src={p.image}
                  alt={p.name}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                  onError={(e) => {
                    e.target.src = "/images/electronics.jpg"; // fallback
                  }}
                />

                <div className="card-body text-center">
                  <h5 className="card-title fw-semibold">{p.name}</h5>

                  <span className="badge bg-secondary mb-2">
                    {p.category?.name}
                  </span>

                  <p className="text-success fw-bold fs-5">
                    ₹{p.price}
                  </p>

                  <button
                    className="btn btn-dark w-100 rounded-pill"
                    onClick={() => {
                      const user = JSON.parse(localStorage.getItem("user"));

                      if (!user) {
                        alert("Please login first ❌");
                        window.location.href = "/login";
                        return;
                      }

                      API.post("/cart", {
                        productId: p.id,
                        quantity: 1,
                        userId: user.id,
                      })
                        .then(() => alert("Added to cart ✅"))
                        .catch(() => alert("Error ❌"));
                    }}
                  >
                    <i className="bi bi-cart-plus me-2"></i>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Products;