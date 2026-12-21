import React from "react";
import "./Cart.css";
import { useDispatch, useSelector } from "react-redux";
import { API_URL } from "../lib/api.js";
import { NavLink } from "react-router-dom";
import {
  clearCart,
  clearItem,
  increaseQuantity,
  dicreaseQuantity,
} from "../Redux/cartSlice.js";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const subtotal = cartItems.reduce((total, items) => {
    return total + items.price * items.quantity;
  }, 0);

  const shipping = subtotal >= 300 || subtotal === 0 ? 0 : 100;
  const total = subtotal + shipping;

  return (
    <>
      <div className="container">
        <h3 className="titlecart">SHOPPING CART </h3>
        <div className="row">
          <div className="col-lg-7">
            {cartItems.length === 0 ? (
              <h5 className="mt-4">Your cart is empty!</h5>
            ) : (
              cartItems.map((v) => (
                <div className="cartbox mt-2" key={v._id}>
                  <div className="container">
                    <div className="row align-items-center mt-4 mb-4">
                      <div className="col-lg-3">
                        <NavLink to={`/details/${v._id}`}>
                          {" "}
                          <img
                            src={`${API_URL}${v.image}`}
                            className="cartheight mt-1 mb-1"
                            alt={v.name}
                          />
                        </NavLink>
                      </div>
                      <div className="col-lg-3">
                        <NavLink
                          to={`/details/${v._id}`}
                          className="cartdetils"
                        >
                          <b>{v.name?.slice(0, 50)}</b>
                        </NavLink>
                      </div>
                      <div className="col-lg-2 text-success mb-3">
                        <b>₹{v.price}</b>
                      </div>
                      <div className="col-lg-2">
                        <div className="">
                          <button
                            className="quantitybox"
                            onClick={() => dispatch(dicreaseQuantity(v._id))}
                          >
                            -
                          </button>

                          <p className="quantity ">
                            <b>{v.quantity}</b>
                          </p>
                          <button
                            className="quantitybox"
                            onClick={() => dispatch(increaseQuantity(v._id))}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="col-lg-2 mb-2">
                        <button
                          className="btn btn-outline-danger "
                          onClick={() => dispatch(clearItem(v._id))}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            <button
              className="btn btn-success mt-3 mb-3"
              onClick={() => dispatch(clearCart())}
            >
              clear cart
            </button>
          </div>
          <div className="col-lg-5">
            <div className="totalcard">
              <div className="d-flex justify-content-between mt-4 ms-3 me-3">
                <h6 className="mt-3">SUBTOTAL</h6>
                <b className="mt-3">{subtotal}</b>
              </div>
              <div className="d-flex justify-content-between mt-3 ms-3 me-3">
                <h6>SHIPPING CHARGES</h6>
                <b>{shipping}</b>
              </div>
              <hr />
              <div className="d-flex justify-content-between mt-3 ms-3 me-3">
                <h6>TOTAL</h6>
                <b>{total}</b>
              </div>
              <div>
                {" "}
                <button
                  className="checkbut d-flex mx-auto mt-3 mb-3"
                  onClick={() => navigate("/Checkout")}
                >
                  PROCEED TO CHECKOUT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
