import React, { useState } from "react";
import "./Login.css";
import { setUserCart } from "../../Redux/cartSlice";
import { setUserWishlist } from "../../Redux/wishlistSlice.js";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { loginSuccess } from "../../Redux/authSlice";
import { useDispatch } from "react-redux";
import { AUTH_API } from "../../lib/api.js";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const Navigate = useNavigate();

  const handleupdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${AUTH_API}/login`, {
        email,
        password,
      });
      if (res.data.success) {
        dispatch(
          loginSuccess({
            user: res.data.user,
            token: res.data.token,
          }),
        );

        dispatch(setUserCart(res.data.user._id));
        dispatch(setUserWishlist(res.data.user._id));

        alert(res.data.message);
        Navigate("/");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back!</h2>
        <p className="subtitle">Login to your account</p>

        <form onSubmit={handleupdate}>
          <input
            type="email"
            placeholder="Enter Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login Now</button>
        </form>

        <p className="register-text">
          Don't have an account? <NavLink to="/Register">Register</NavLink>
        </p>
      </div>
    </div>
  );
}

export default Login;
