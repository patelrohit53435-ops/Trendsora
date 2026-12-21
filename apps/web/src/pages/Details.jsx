import React, { useEffect, useState } from "react";
import "./Details.css";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../Redux/cartSlice";
import { API, API_URL } from "../lib/api.js";

export default function Details() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  // details show
  const [data, setData] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await axios.get(
          `${API}/product/all-products`,
        );

        const product = res.data.products.find((item) => item._id === id);

        setData(product);
      } catch (error) {
        console.log(error);
      }
    };

    getProduct();
  }, [id]);

  if (!data) {
    return <h2>data not found</h2>;
  }

  // add to cart

  const handleAddToCart = async (card) => {
    const allReadyInCart = cartItems.some((item) => item._id === card._id);

    if (allReadyInCart) {
      alert("all ready in cart");
      return;
    }

    dispatch(addToCart(card));
    alert("Add in Cart");
  };

  // buy now

  const handleBuyNow = async () => {
    dispatch(addToCart(data));
    navigate("/Checkout");
  };
  return (
    <div className="container details-container">
      <div className="row align-items-center">
        {/* Product Image */}
        <div className="col-lg-6">
          <div className="details-image">
            <img
              src={`${API_URL}${data.image}`}
              alt={data.name}
              className="details-product-image"
            />
          </div>
        </div>

        {/* Product Information */}
        <div className="col-lg-6">
          <div className="details-info">
            <p className="details-brand">TRENDORA COLLECTION</p>

            <h2>{data.name}</h2>

            <div className="details-rating">{data.rating}</div>

            <h3 className="details-price">₹{data.price}</h3>

            <p className="details-description">{data.description}</p>

            {/* <div className="details-option">
              <h6>Available Sizes</h6>
              <div className="size-list">
                <button>S</button>
                <button>M</button>
                <button>L</button>
                <button>XL</button>
                <button>XXL</button>
              </div>
            </div> */}

            {/* <div className="details-option">
              <h6>Color</h6>
              <div className="color-list">
                <span className="color-blue"></span>
                <span className="color-black"></span>
                <span className="color-grey"></span>
              </div>
            </div> */}

            <div className="details-buttons">
              <button
                className="add-cart-btn"
                onClick={() => handleAddToCart(data)}
              >
                🛒 Add to Cart
              </button>

              <button
                className="buy-now-btn"
                onClick={() => handleBuyNow(data)}
              >
                Buy Now
              </button>
            </div>

            <div className="details-extra">
              <p>✓ Premium Quality</p>
              <p>✓ Easy Returns</p>
              <p>✓ Secure Shopping</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
