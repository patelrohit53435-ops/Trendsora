import React, { useState, useEffect } from "react";
import axios from "axios";
import { API, API_URL } from "../lib/api.js";
import "./Shop.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../Redux/cartSlice.js";
import { addToWishlist } from "../Redux/wishlistSlice.js";
import { NavLink, useSearchParams } from "react-router-dom";
import { FiSearch, FiHeart } from "react-icons/fi";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "";

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  // Get Products
  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get(
          `${API}/product/all-products`,
        );

        setProducts(res.data.products || []);
      } catch (error) {
        console.log(error);
      }
    };

    getProducts();
  }, []);

  // Get Unique Categories
  const categories = [
    ...new Map(
      products
        .filter((item) => item.category?._id)
        .map((item) => [item.category._id, item.category]),
    ).values(),
  ];

  // Category Dropdown Function
  const handleCategoryChange = (e) => {
    const categoryId = e.target.value;

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      if (categoryId) {
        params.set("category", categoryId);
      } else {
        params.delete("category");
      }

      return params;
    });
  };

  // Search Function
  const handleSearch = (e) => {
    e.preventDefault();
    setSearchTerm(searchInput.trim().toLowerCase());
  };

  // Add To Cart
  const handleAddToCart = (product) => {
    const alreadyInCart = cartItems.some((item) => item._id === product._id);

    if (alreadyInCart) {
      alert("Already in cart");
      return;
    }

    dispatch(addToCart(product));
    alert("Added to Cart");
  };

  //addto wishlist
  const handleAddToWishlist = (product) => {
    const alreadyInWishlist = wishlistItems.some(
      (item) => item._id === product._id,
    );

    if (alreadyInWishlist) {
      alert("Already in Wishlist");
      return;
    }

    dispatch(addToWishlist(product));
    alert("Added to Wishlist");
  };

  // Category Filter
  const categoryProducts = selectedCategory
    ? products.filter((item) => item.category?._id === selectedCategory)
    : products;

  // Search Filter
  const filteredProducts = categoryProducts.filter((item) => {
    const categoryName =
      typeof item.category === "object" ? item.category?.name : item.category;

    const productDetails = [
      item.name,
      item.description,
      categoryName,
      item.brand,
      item.color,
      item.size,
      item.material,
      item.type,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return productDetails.includes(searchTerm);
  });

  return (
    <div className="container mt-5 mb-5">
      {/* Search and Category */}
      <div className="shop-top">
        {/* Search Bar */}
        <form className="shop-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products, shirts, jeans, color..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />

          <button type="submit">
            <FiSearch />
            Search
          </button>
        </form>

        {/* Category Dropdown */}
        <div className="shop-category">
          <select value={selectedCategory} onChange={handleCategoryChange}>
            <option value="">All Categories</option>

            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product List */}
      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((v) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={v._id}>
              <div className="box mt-4">
                <div className="product-image-box">
                  <NavLink to={`/details/${v._id}`}>
                    <img
                      src={`${API_URL}${v.image}`}
                      className="imgh"
                      alt={v.name}
                    />
                  </NavLink>

                  <button
                    className="wishlist-heart"
                    onClick={() => handleAddToWishlist(v)}
                  >
                    <FiHeart />
                  </button>
                </div>

                <h6 className="title mt-1">{v.name}</h6>

                <h5 className="price">₹{v.price}</h5>

                <div>
                  <button
                    className="add-cart-btn"
                    onClick={() => handleAddToCart(v)}
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-products">
            <h4>No Products Found</h4>
            <p>Try searching with another product name.</p>
          </div>
        )}
      </div>
    </div>
  );
}
