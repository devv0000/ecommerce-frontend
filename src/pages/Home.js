import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  const categories = [
    {
      name: "Electronics",
      img: "/images/electronics.jpg",
      link: "electronics",
    },
    {
      name: "Men",
      img: "/images/men.jpg",
      link: "men",
    },
    {
      name: "Women",
      img: "/images/women.jpg",
      link: "women",
    },
  ];

  return (
    <div className="container-fluid p-0">

      {/* 🔥 HERO SECTION */}
      <div
        className="position-relative text-white d-flex align-items-center justify-content-center"
        style={{
          height: "90vh",
          backgroundImage: "url('/images/electronics.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.6)",
          }}
        ></div>

        {/* content */}
        <div className="text-center position-relative">
          <h1 className="display-3 fw-bold mb-3">
            Welcome to Your Store 🛍️
          </h1>
          <p className="lead mb-4">
            Best Deals | Trending Products | Fast Delivery
          </p>
          <button
            className="btn btn-warning btn-lg px-5 rounded-pill"
            onClick={() => navigate("/products")}
          >
            Shop Now 🚀
          </button>
        </div>
      </div>

      {/* 🔥 CATEGORY SECTION */}
      <div className="container py-5">
        <h2 className="text-center fw-bold mb-5">
          Shop by Category
        </h2>

        <div className="row g-4">
          {categories.map((cat) => (
            <div key={cat.name} className="col-lg-4 col-md-6">
              <div
                className="card border-0 shadow-lg overflow-hidden"
                style={{
                  cursor: "pointer",
                  borderRadius: "20px",
                }}
                onClick={() =>
                  navigate(`/products?category=${cat.link}`)
                }
              >
                <div className="position-relative">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-100"
                    style={{
                      height: "300px",
                      objectFit: "cover",
                      transition: "0.5s",
                    }}
                  />

                  {/* overlay text */}
                  <div
                    className="position-absolute top-50 start-50 translate-middle text-white text-center"
                    style={{
                      background: "rgba(0,0,0,0.5)",
                      padding: "15px 30px",
                      borderRadius: "30px",
                    }}
                  >
                    <h4 className="fw-bold m-0">{cat.name}</h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 FOOTER STYLE BANNER */}
      <div
        className="text-center text-white py-5"
        style={{
          background: "linear-gradient(135deg, #000, #434343)",
        }}
      >
        <h2 className="fw-bold mb-3">
          Upgrade Your Style Today 🔥
        </h2>
        <button
          className="btn btn-outline-light btn-lg rounded-pill px-5"
          onClick={() => navigate("/products")}
        >
          Explore Now
        </button>
      </div>

    </div>
  );
};

export default Home;