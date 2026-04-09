import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Order() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    API.get("/orders")
      .then(res => {
        if (res.data.length > 0) {
          const lastOrder = res.data[res.data.length - 1];
          setOrder(lastOrder);
        }
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container py-5">

      <div className="card shadow-lg border-0 text-center p-4">

        {/* ✅ Success Icon */}
        <div className="mb-3">
          <i className="bi bi-check-circle-fill text-success display-3"></i>
        </div>

        {/* Title */}
        <h2 className="text-success fw-bold">Order Placed Successfully!</h2>
        <p className="text-muted">Thank you for shopping with us 🎉</p>

        {order ? (
          <div className="mt-4">

            <div className="row justify-content-center">
              <div className="col-md-6">

                <div className="card border-0 shadow-sm p-3">

                  <h5 className="fw-bold mb-3">🧾 Order Details</h5>

                  <p className="mb-2">
                    <strong>Order ID:</strong> {order.id}
                  </p>

                  <p className="mb-2">
                    <strong>Total Amount:</strong> ₹{order.totalAmount}
                  </p>

                  <p className="mb-2">
                    <strong>Status:</strong>{" "}
                    <span className="badge bg-success">Paid</span>
                  </p>

                </div>

              </div>
            </div>

            {/* Buttons */}
            <div className="mt-4 d-flex justify-content-center gap-3">

              <Link to="/products" className="btn btn-warning">
                🛍 Continue Shopping
              </Link>

              <Link to="/orders" className="btn btn-outline-dark">
                📦 View Orders
              </Link>

            </div>

          </div>
        ) : (
          <div className="mt-4">
            <div className="spinner-border text-primary"></div>
            <p className="mt-2">Loading order...</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Order;