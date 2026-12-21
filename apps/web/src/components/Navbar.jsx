import React from "react";
import "./Navbar.css";
import { FiLogOut, FiUser, FiPackage, FiHeart } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../Redux/authSlice";
import { setUserCart } from "../Redux/cartSlice.js";
import { setUserWishlist } from "../Redux/wishlistSlice.js";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(setUserCart(null));
    dispatch(setUserWishlist(null));
    dispatch(logOut());
    navigate("/Login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">
          Trend<span className="ora">ora</span>
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <NavLink className="nav-link font" to="/" end>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link font" to="/Shop" end>
                Shop
              </NavLink>
            </li>

            {/* <li className="nav-item">
              <NavLink className="nav-link" to="/Categories" end>
                Categories
              </NavLink>
            </li> */}

            <li className="nav-item">
              <NavLink className="nav-link" to="/Cart" end>
                Cart
              </NavLink>
            </li>

            {!user && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/register">
                    Register
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/Login">
                    Login
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          {user && (
            <div className="dropdown">
              <button
                className="profile-btn dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <span className="profile-avatar">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </span>

                <span className="profile-name">{user?.name}</span>
              </button>

              <ul className="dropdown-menu dropdown-menu-end">
                {user.role === 1 ? (
                  <li>
                    <NavLink className="dropdown-item" to="/dashboard/admin">
                      <FiUser className="me-2" />
                      Admin Dashboard
                    </NavLink>
                  </li>
                ) : (
                  <>
                    <li>
                      <NavLink className="dropdown-item" to="/profile">
                        <FiUser className="me-2" />
                        My Profile
                      </NavLink>
                    </li>

                    <li>
                      <NavLink className="dropdown-item" to="/Userorders">
                        <FiPackage className="me-2" />
                        My Orders
                      </NavLink>
                    </li>

                    <li>
                      <NavLink className="dropdown-item" to="/Wishlist">
                        <FiHeart className="me-2" />
                        My Wishlist
                      </NavLink>
                    </li>
                  </>
                )}

                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li>
                  <button
                    className="dropdown-item text-danger"
                    onClick={handleLogout}
                  >
                    <FiLogOut className="me-2" />
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
