import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { wishlistItem, clearWishlist } from "../Redux/wishlistSlice.js";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { API_URL } from "../lib/api.js";
import "./Wishlist.css";

function Wishlist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlistItems = useSelector((state) => state.wishlist.items);

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <div>
          <h2>My Wishlist</h2>
          <p>Your favourite products, all in one place.</p>
        </div>

        <div className="wishlist-count">
          <FiHeart />
          {wishlistItems.length} Items
        </div>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <FiHeart className="empty-heart" />
          <h3>Your Wishlist is Empty</h3>
          <p>You haven't added any products yet.</p>
          <button onClick={() => navigate("/Shop")}>
            <FiShoppingBag /> Explore Products
          </button>
        </div>
      ) : (
        <>
          <div className="wishlist-products">
            {wishlistItems.map((v) => (
              <div className="wishlist-card" key={v._id}>
                <div className="wishlist-image">
                  <img src={`${API_URL}${v.image}`} alt={v.name} />

                  <button
                    className="remove-heart"
                    onClick={() => dispatch(wishlistItem(v._id))}
                  >
                    <FiHeart />
                  </button>
                </div>

                <div className="wishlist-info">
                  <h5>{v.name}</h5>
                  <h4>₹{v.price}</h4>

                  <div className="wishlist-actions">
                    <button
                      className="view-product"
                      onClick={() => navigate(`/details/${v._id}`)}
                    >
                      View Product
                    </button>

                    <button
                      className="delete-product"
                      onClick={() => dispatch(wishlistItem(v._id))}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="clear-wishlist">
            <button onClick={() => dispatch(clearWishlist())}>
              <FiTrash2 /> Clear Wishlist
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Wishlist;
