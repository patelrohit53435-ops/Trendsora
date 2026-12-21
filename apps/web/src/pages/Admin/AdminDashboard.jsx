import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { API } from "../../lib/api.js";
import {
  FiPackage,
  FiShoppingBag,
  FiUsers,
  FiDollarSign,
} from "react-icons/fi";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const token = useSelector((state) => state.auth.token);
  const totalRevenue = orders
    .filter((order) => order.orderStatus === "Delivered")
    .reduce((total, order) => total + order.totalAmount, 0);

  // Get Products
  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get(
          `${API}/product/all-products`,
        );

        if (res.data.success) {
          setProducts(res.data.products);
        }
      } catch (error) {
        console.log("Product Error:", error);
      }
    };

    getProducts();
  }, []);

  // Get Users
  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API}/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.data.success) {
          setUsers(res.data.users);
        }
      } catch (error) {
        console.log("User Error:", error);
      }
    };

    if (token) {
      getUsers();
    }
  }, [token]);

  // Get Orders
  // Get Orders
  useEffect(() => {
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

        console.log("Orders API Response:", res.data);

        if (res.data.success) {
          setOrders(res.data.orders);
        }
      } catch (error) {
        console.log("Order Error:", error);
      }
    };

    if (token) {
      getOrders();
    }
  }, [token]);

  return (
    <div className="admin-dashboard">
      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <div>
          <h2>Welcome to Trendora Admin</h2>
          <p>Manage your store and keep track of your business.</p>
        </div>
        <span className="admin-label">Administrator</span>
      </div>

      {/* Dashboard Cards */}
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <div className="dashboard-card-icon products-icon">
            <FiPackage />
          </div>
          <div>
            <p>Total Products</p>
            <h2>{products.length}</h2>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon orders-icon">
            <FiShoppingBag />
          </div>
          <div>
            <p>Total Orders</p>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon users-icon">
            <FiUsers />
          </div>
          <div>
            <p>Total Users</p>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon revenue-icon">
            <FiDollarSign />
          </div>
          <div>
            <p>Total Revenue</p>
            <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="dashboard-activity">
        <h3>Store Overview</h3>
        <p>Here is a quick overview of your Trendora store.</p>

        <div className="activity-row">
          <span>Products available in store</span>
          <strong>{products.length}</strong>
        </div>

        <div className="activity-row">
          <span>Registered customers</span>
          <strong>{users.length}</strong>
        </div>

        <div className="activity-row">
          <span>Store status</span>
          <strong className="active-status">Active</strong>
        </div>
      </div>
    </div>
  );
}
