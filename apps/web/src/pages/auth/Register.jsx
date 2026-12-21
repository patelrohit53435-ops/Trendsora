import React, { useState } from "react";
import "./Register.css";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { AUTH_API } from "../../lib/api.js";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const Navigate = useNavigate();

  const handleupdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${AUTH_API}/register`, {
        name,
        email,
        password,
        phone,
        address,
      });
      if (res.data.success) {
        alert(res.data.message);
        Navigate("/Login");
      }
    } catch (error) {
      console.log("Error:", error.message);
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Registration Form</h2>
        <p className="subtitle">Create your account</p>

        <form onSubmit={handleupdate}>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Enter Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <button type="submit">Register Now</button>
        </form>

        <p className="login-text">
          Already have an account? <NavLink to="/Login">Login</NavLink>
        </p>
      </div>
    </div>
  );
}

export default Register;
