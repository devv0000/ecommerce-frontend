import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ ADD THIS
import API from "../services/api";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate(); // ✅ INIT

  const loadCart = () => {
    API.get("/cart")
      .then(res => setCartItems(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    loadCart();
  }, []);

  const increaseQty = (id) => {
    API.put(`/cart/increase/${id}`).then(loadCart);
  };

  const decreaseQty = (id) => {
    API.put(`/cart/decrease/${id}`).then(loadCart);
  };

  const removeItem = (id) => {
    API.delete(`/cart/${id}`).then(loadCart);
  };

  const getTotal = () => {
    return cartItems.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Login first");
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded) {
        alert("Razorpay load failed");
        return;
      }

      const res = await API.post(`/payment/create-order?amount=${getTotal()}`);
      const data = res.data;

      const options = {
        key: "rzp_test_SaVW0dBOeGihJG",
        amount: data.amount,
        currency: data.currency,
        order_id: data.id,

        name: "My Shop",
        description: "Test Payment",

        handler: async function (response) {
          try {
            const verifyRes = await API.post("/payment/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              amount: data.amount,
              userId: user.id
            });

            if (verifyRes.data === true) {
              await API.post(`/orders/place/${user.id}`);

              alert("✅ Payment Success");

              setCartItems([]);

              // ✅ 🔥 REDIRECT HERE
              navigate("/order");

            } else {
              alert("❌ Verification failed");
            }

          } catch (err) {
            console.error(err);
            alert("❌ Verify error");
          }
        },

        prefill: {
          name: user.name,
          email: user.email,
          contact: "9999999999"
        },

        theme: {
          color: "#0d6efd",
        },

        method: {
          card: true,
          netbanking: true,
          wallet: true,
          upi: true
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error(err);
      alert("❌ Payment Failed");
    }
  };

  return (
    <div className="container py-4">

      <h2 className="mb-4 fw-bold">
        <i className="bi bi-cart-fill me-2"></i>
        Your Cart
      </h2>

      {cartItems.length === 0 ? (
        <div className="text-center mt-5">
          <h5 className="text-muted">🛒 Cart is empty</h5>
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map(item => (
                  <tr key={item.id}>
                    <td className="fw-semibold">
                      {item.product.name}
                    </td>

                    <td className="text-success fw-bold">
                      ₹{item.product.price}
                    </td>

                    <td>
                      <div className="d-flex justify-content-center align-items-center">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => decreaseQty(item.id)}
                        >
                          <i className="bi bi-dash"></i>
                        </button>

                        <span className="mx-3 fw-bold">
                          {item.quantity}
                        </span>

                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => increaseQty(item.id)}
                        >
                          <i className="bi bi-plus"></i>
                        </button>
                      </div>
                    </td>

                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeItem(item.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4">

            <h4 className="fw-bold">
              Total: <span className="text-success">₹{getTotal()}</span>
            </h4>

            <button
              className="btn btn-primary btn-lg rounded-pill px-4"
              onClick={handlePayment}
            >
              <i className="bi bi-credit-card me-2"></i>
              Pay Now
            </button>

          </div>
        </>
      )}
    </div>
  );
}

export default Cart;