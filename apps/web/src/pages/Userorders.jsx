import React, { useEffect, useState } from "react";
import axios from "axios";
import { API, API_URL } from "../lib/api.js";
import { useSelector } from "react-redux";
import "./Userorder.css";
import { NavLink } from "react-router-dom";

export default function UserOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const { token } = useSelector((state) => state.auth);

  const getUserOrders = async () => {
    try {
      const res = await axios.get(`${API}/order/my-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data.orders || []);
    } catch (error) {
      console.log("Orders fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      getUserOrders();
    } else {
      setLoading(false);
    }
  }, [token]);

  if (loading) {
    return <h4 className="text-center mt-5">Loading Orders...</h4>;
  }

  return (
    <div className="user-orders">
      <h2>My Orders</h2>
      <p className="orders-subtitle">Track and manage your orders</p>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h4>No Orders Found</h4>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-header">
              <span>Order ID: {order._id}</span>
              <span
                className={`order-status ${(
                  order.orderStatus || "Pending"
                ).toLowerCase()}`}
              >
                {order.orderStatus || "Pending"}
              </span>
            </div>

            <div className="order-products">
              {order.products.map((item, index) => (
                <div className="order-product" key={index}>
                  <NavLink to={`/details/${item.product?._id}`}>
                    <img
                      src={`${API_URL}${item.product?.image}`}
                      alt={item.product?.name || "Product"}
                    />
                  </NavLink>

                  <div>
                    <h5>{item.product?.name || "Product unavailable"}</h5>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{item.price}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <span>Total Amount: ₹{order.totalAmount}</span>
              <span>
                {new Date(order.createdAt).toLocaleDateString("en-IN")}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
