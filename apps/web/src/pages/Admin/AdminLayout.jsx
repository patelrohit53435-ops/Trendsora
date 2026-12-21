import React from "react";
import "./AdminLayout.css";
import { Outlet, useNavigate, NavLink } from "react-router-dom";
import AdminMenu from "./AdminMenu";

import { FiSearch, FiBell, FiMenu, FiLogOut, FiUser } from "react-icons/fi";

import { useSelector, useDispatch } from "react-redux";
import { logOut } from "../../Redux/authSlice";
import { setUserCart } from "../../Redux/cartSlice";

export default function AdminLayout() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(setUserCart(null));
    dispatch(logOut());
    navigate("/Login");
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          Trend<span>ora</span>
        </div>

        <AdminMenu />

        <div className="admin-brand-card">
          <div className="brand-bag">🛍️</div>
          <h3>Trendora</h3>
          <p>Style That Defines You.</p>
        </div>

        <div className="admin-version">Version 1.0.0</div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div className="admin-search">
            <FiSearch />
            <input type="text" placeholder="Search anything..." />
          </div>

          <div className="admin-profile">
            {/* Profile Dropdown */}
            <div className="dropdown">
              <button
                className="admin-profile-btn dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div className="admin-avatar">
                  {user?.name?.charAt(0)?.toUpperCase() || "A"}
                </div>

                <span>{user?.name || "Admin"}</span>
              </button>

              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <NavLink className="dropdown-item" to="/dashboard/admin">
                    <FiUser className="me-2" />
                    Admin Dashboard
                  </NavLink>
                </li>

                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li>
                  <button
                    className="dropdown-item text-danger"
                    type="button"
                    onClick={handleLogout}
                  >
                    <FiLogOut className="me-2" />
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </header>

        {/* Admin Pages */}
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
