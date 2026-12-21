import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiPackage,
  FiLayers,
  FiShoppingBag,
  FiUsers,
  FiHome,
} from "react-icons/fi";

import "./AdminMenu.css";

export default function AdminMenu() {
  return (
    <nav className="admin-menu">
      <NavLink to="/dashboard/admin" end>
        <FiGrid />
        <span>Dashboard</span>
      </NavLink>

      <NavLink to="/dashboard/admin/products">
        <FiPackage />
        <span>Products</span>
      </NavLink>

      <NavLink to="/dashboard/admin/categories">
        <FiLayers />
        <span>Categories</span>
      </NavLink>

      <NavLink to="/dashboard/admin/orders">
        <FiShoppingBag />
        <span>Orders</span>
      </NavLink>

      <NavLink to="/dashboard/admin/users">
        <FiUsers />
        <span>Users</span>
      </NavLink>

      <NavLink to="/" end>
        <FiHome />
        <span>View Website</span>
      </NavLink>
    </nav>
  );
}
