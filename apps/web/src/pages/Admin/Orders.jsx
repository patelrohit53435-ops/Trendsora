import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Orders.css";
import { useSelector } from "react-redux";
import { API, API_URL } from "../../lib/api.js";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const token = useSelector((state) => state.auth.token);

  const getOrders = async () => {
    try {
      const res = await axios.get(
        `${API}/order/all-orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setOrders(res.data.orders);
    } catch (error) {
      console.log(error);
      alert("Orders load nahi hue");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `${API}/order/update-status/${id}`,
        { orderStatus: status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Order status updated!");
      getOrders();
    } catch (error) {
      alert("Status update failed!");
    }
  };

  useEffect(() => {
    if (token) {
      getOrders();
    }
  }, [token]);

  if (loading) {
    return <h4>Loading Orders...</h4>;
  }

  return (
    <div className="orders-container">
      <h3 className="orders-heading">Manage Orders</h3>
      <p className="orders-subtitle">View and manage all customer orders</p>

      {orders.length === 0 ? (
        <h5 className="mt-4">No Orders Found</h5>
      ) : (
        <div className="orders-table-box">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Products</th>
                <th>Total Amount</th>
                <th>Payment</th>
                <th>Order Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order._id.slice(-6)}</td>
                  <td>{order.user?.name}</td>
                  <td>
                    {order.products.map((item, index) => (
                      <div key={index}>
                        {item.product?.name} × {item.quantity}
                      </div>
                    ))}
                  </td>
                  <td>₹{order.totalAmount}</td>
                  <td>
                    <span className="status-badge">{order.paymentStatus}</span>
                  </td>
                  <td>
                    <select
                      className={`form-select order-status-select ${order.orderStatus.toLowerCase()}`}
                      value={order.orderStatus}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                    >
                      <option value="Placed">Placed</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className="view-btn"
                      onClick={() => setSelectedOrder(order)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {selectedOrder && (
            <div className="order-modal">
              <div className="order-modal-content">
                <button
                  className="close-btn"
                  onClick={() => setSelectedOrder(null)}
                >
                  ×
                </button>

                <h3>Order Details</h3>

                <hr />

                <p>
                  <strong>Order ID:</strong> {selectedOrder._id}
                </p>
                <p>
                  <strong>Customer:</strong> {selectedOrder.user?.name}
                </p>
                <p>
                  <strong>Email:</strong> {selectedOrder.user?.email}
                </p>
                <p className="order-address">
                  <strong>Address:</strong> {selectedOrder.shippingAddress}
                </p>

                <h5>Products</h5>

                {selectedOrder.products.map((item, index) => (
                  <div key={index} className="modal-product">
                    <img
                      src={`${API_URL}${item.product?.image}`}
                      alt={item.product?.name}
                      className="order-product-img"
                    />

                    <div>
                      <p>
                        <strong>{item.product?.name}</strong>
                      </p>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ₹{item.price} each</p>
                    </div>
                  </div>
                ))}

                <hr />

                <h5>Total: ₹{selectedOrder.totalAmount}</h5>
                <p>
                  <strong>Payment:</strong> {selectedOrder.paymentStatus}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`status-badge ${selectedOrder.orderStatus.toLowerCase()}`}
                  >
                    {selectedOrder.orderStatus}
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
