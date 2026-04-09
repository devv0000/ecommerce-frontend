import API from "../services/api";

function ProductCard({ product }) {

  const addToCart = () => {

    // ✅ FIRST get user
    const user = JSON.parse(localStorage.getItem("user"));

    // ✅ safety check
    if (!user) {
      alert("Please login first ❌");
      window.location.href = "/login";
      return;
    }

    // ✅ THEN create data
    const data = {
      productId: product.id,
      quantity: 1,
      userId: user.id
    };

    API.post("/cart", data)
      .then(() => {
        alert("Added to cart ✅");
      })
      .catch(() => {
        alert("Error adding to cart ❌");
      });
  };

  return (
    <div style={styles.card}>
      <img
        src={product.image ||"https://picsum.photos/200" }
        alt={product.name}
        style={styles.image}
      />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button style={styles.button} onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    width: "200px",
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover"
  },
  button: {
    backgroundColor: "green",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default ProductCard;