import React, { useEffect, useState } from "react";
import API from "../services/api";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) return;

      const res = await API.get(`/orders/user/${user.id}`);

      const formatted = res.data.map((order) => ({
        ...order,
        items: order.items || [],
      }));

      setOrders(formatted);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  return (
    <div className="container py-4">

      {/* Header */}
      <h2 className="fw-bold mb-4">
        <i className="bi bi-receipt-cutoff me-2"></i>
        Order History
      </h2>

      {orders.length === 0 ? (
        <div className="text-center mt-5">
          <h5 className="text-muted">No orders found 😔</h5>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.orderId} className="card shadow-sm mb-4 border-0 rounded-4">

            {/* Card Header */}
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center rounded-top-4">
              <div>
                <strong>Order No:</strong> {order.userOrderNumber}
              </div>

              <span className="badge bg-success">
                SUCCESS
              </span>
            </div>

            {/* Card Body */}
            <div className="card-body">

              <div className="row mb-3">
                <div className="col-md-6">
                  <p className="mb-1">
                    <i className="bi bi-calendar-event me-2"></i>
                    <strong>Date:</strong>{" "}
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleString("en-IN")
                      : "No Date"}
                  </p>
                </div>

                <div className="col-md-6 text-md-end">
                  <p className="mb-1 fw-bold text-success fs-5">
                    ₹{order.totalAmount}
                  </p>
                </div>
              </div>

              {/* Table */}
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Product</th>
                      <th>Qty</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {order.items.map((item, index) => (
                      <tr key={item.productId + "-" + index}>
                        <td className="fw-semibold">
                          {item.productName}
                        </td>

                        <td>
                          <span className="badge bg-secondary">
                            {item.quantity}
                          </span>
                        </td>

                        <td>₹{item.price}</td>

                        <td className="fw-bold text-success">
                          ₹{item.quantity * item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default OrderHistory;