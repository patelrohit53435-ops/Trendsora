import React, { useState } from "react";
import "./Checkout.css";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../Redux/cartSlice.js";
import { API } from "../lib/api.js";

export default function Checkout() {
  const cartItems = useSelector((state) => state.cart.items);
  const token = useSelector((state) => state.auth.token);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = subtotal >= 500 || subtotal === 0 ? 0 : 100;
  const total = subtotal + shipping;

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login first!");
      navigate("/Login");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      const orderData = {
        products: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price,
        })),
        totalAmount: total,
        shippingAddress: `${name}, ${phone}, ${email}, ${address}`,
        pincode: pincode,
      };

      const res = await axios.post(
        `${API}/order/create`,
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        alert("Order placed successfully!");
        dispatch(clearCart());
        navigate("/");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Order failed!");
    }
  };

  return (
    <div className="container checkout-container">
      <h2>Checkout</h2>

      <div className="row">
        <div className="col-lg-7">
          <div className="checkout-form">
            <h4>Delivery Details</h4>

            <form onSubmit={handleOrder}>
              <label>Full Name</label>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                className="form-control mb-3"
                placeholder="Enter phone number"
                value={phone}
                maxLength={10}
                onChange={(e) => setPhone(e.target.value)}
                required
              />

              <label>Email</label>
              <input
                type="email"
                className="form-control mb-3"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Delivery Address</label>
              <textarea
                className="form-control mb-3"
                rows="4"
                placeholder="Enter your full address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              ></textarea>

              <label>Pincode</label>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Enter Pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                maxLength={6}
                required
              />

              <button type="submit" className="btn btn-dark">
                Place Order
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="checkout-summary">
            <h4>Order Summary</h4>

            {cartItems.map((item) => (
              <div
                key={item._id}
                className="d-flex justify-content-between mt-3"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <b>₹{item.price * item.quantity}</b>
              </div>
            ))}

            <hr />
            <p>Subtotal: ₹{subtotal}</p>
            <p>Shipping: ₹{shipping}</p>
            <h5>Total: ₹{total}</h5>
          </div>
        </div>
      </div>
    </div>
  );
}
