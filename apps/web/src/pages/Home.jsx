import React, { useState, useEffect } from "react";
import "./Home.css";
import axios from "axios";
import { API } from "../lib/api.js";
import { useNavigate } from "react-router-dom";
import { FiUserCheck } from "react-icons/fi";

import home1 from "../assets/home1.avif";
import home2 from "../assets/home2.avif";
import home3 from "../assets/home3.avif";
import home4 from "../assets/home4.avif";

import { useSelector } from "react-redux";

export default function Home() {
  const { user, token } = useSelector((state) => state.auth);

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  // Get Products
  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get(
          `${API}/product/all-products`,
        );

        setProducts(res.data.products || []);
      } catch (error) {
        console.log("Product Error:", error);
      }
    };

    getProducts();
  }, []);

  // Category Click Function
  const handleCategoryClick = (e, categoryName) => {
    e.preventDefault();

    const categoryAliases = {
      women: ["women", "women's", "womens"],
      men: ["men", "men's", "mens"],
      accessories: ["accessories"],
    };

    const allowedNames = categoryAliases[categoryName.toLowerCase()];

    const selectedProduct = products.find((item) => {
      const name = item.category?.name?.toLowerCase().trim();

      return allowedNames?.includes(name);
    });

    const categoryId = selectedProduct?.category?._id;

    if (categoryId) {
      navigate(`/shop?category=${categoryId}`);
    } else {
      alert("No products found in this category");
    }
  };

  return (
    <div>
      <div className="container">
        {token ? (
          <>
            <div className="welcome-card">
              <div className="welcome-info">
                <span className="welcome-tag">TRENDORA MEMBER</span>

                <h2>
                  Welcome Back, <span>{user?.name}!</span>
                </h2>

                <p>{user?.email}</p>
              </div>

              <div className="welcome-icon">
                <FiUserCheck />
              </div>
            </div>

            <div className="trendora-home">
              {/* Hero Section */}
              <section className="hero-section">
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-lg-6 hero-content">
                      <p className="hero-tag">NEW COLLECTION 2026</p>

                      <h1>
                        Style That <br />
                        <span>Defines You.</span>
                      </h1>

                      <p className="hero-description">
                        Discover the latest trends and elevate your everyday
                        style with Trendora.
                      </p>

                      <a href="/shop" className="shop-btn">
                        Shop Now <span>→</span>
                      </a>
                    </div>

                    <div className="col-lg-6">
                      <div className="hero-image">
                        <img src={home1} alt="Latest fashion collection" />

                        <div className="imagelabel">
                          <span>NEW ARRIVALS</span>
                          <h5>Find Your Style</h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Categories */}
              <section className="category-section container">
                <div className="section-heading">
                  <p>EXPLORE YOUR STYLE</p>
                  <h2>Shop By Category</h2>
                </div>

                <div className="row g-4">
                  {/* Women */}
                  <div className="col-md-4">
                    <a
                      href="/shop"
                      className="category-card"
                      onClick={(e) => handleCategoryClick(e, "Women")}
                    >
                      <img src={home2} alt="Women's fashion" />

                      <div className="category-overlay">
                        <h3>Women</h3>
                        <span>Explore Collection →</span>
                      </div>
                    </a>
                  </div>

                  {/* Men */}
                  <div className="col-md-4">
                    <a
                      href="/shop"
                      className="category-card"
                      onClick={(e) => handleCategoryClick(e, "Men")}
                    >
                      <img src={home3} alt="Men's fashion" />

                      <div className="category-overlay">
                        <h3>Men</h3>
                        <span>Explore Collection →</span>
                      </div>
                    </a>
                  </div>

                  {/* Accessories */}
                  <div className="col-md-4">
                    <a
                      href="/shop"
                      className="category-card"
                      onClick={(e) => handleCategoryClick(e, "Accessories")}
                    >
                      <img src={home4} alt="Fashion accessories" />

                      <div className="category-overlay">
                        <h3>Accessories</h3>
                        <span>Explore Collection →</span>
                      </div>
                    </a>
                  </div>
                </div>
              </section>

              {/* Offer Banner */}
              <section className="offer-section">
                <div className="container">
                  <div className="offer-content">
                    <p>YOUR STYLE, YOUR RULES</p>

                    <h2>
                      Fashion Finds.
                      <br />
                      Unbeatable Style.
                    </h2>

                    <p>Discover something new for every occasion.</p>

                    <a href="/shop" className="offer-btn">
                      Explore Collection →
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </>
        ) : (
          <>
            <h1 className="login-welcome">Your Style Journey Awaits!</h1>

            <p className="login-message">
              Login to discover the latest trends and find your perfect style.
            </p>

            <div className="trendora-home">
              {/* Hero Section */}
              <section className="hero-section">
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-lg-6 hero-content">
                      <p className="hero-tag">NEW COLLECTION 2026</p>

                      <h1>
                        Style That <br />
                        <span>Defines You.</span>
                      </h1>

                      <p className="hero-description">
                        Discover the latest trends and elevate your everyday
                        style with Trendora.
                      </p>

                      <a href="/shop" className="shop-btn">
                        Shop Now <span>→</span>
                      </a>
                    </div>

                    <div className="col-lg-6">
                      <div className="hero-image">
                        <img src={home1} alt="Latest fashion collection" />

                        <div className="imagelabel">
                          <span>NEW ARRIVALS</span>
                          <h5>Find Your Style</h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Categories */}
              <section className="category-section container">
                <div className="section-heading">
                  <p>EXPLORE YOUR STYLE</p>
                  <h2>Shop By Category</h2>
                </div>

                <div className="row g-4">
                  {/* Women */}
                  <div className="col-md-4">
                    <a
                      href="/shop"
                      className="category-card"
                      onClick={(e) => handleCategoryClick(e, "Women")}
                    >
                      <img src={home2} alt="Women's fashion" />

                      <div className="category-overlay">
                        <h3>Women</h3>
                        <span>Explore Collection →</span>
                      </div>
                    </a>
                  </div>

                  {/* Men */}
                  <div className="col-md-4">
                    <a
                      href="/shop"
                      className="category-card"
                      onClick={(e) => handleCategoryClick(e, "Men")}
                    >
                      <img src={home3} alt="Men's fashion" />

                      <div className="category-overlay">
                        <h3>Men</h3>
                        <span>Explore Collection →</span>
                      </div>
                    </a>
                  </div>

                  {/* Accessories */}
                  <div className="col-md-4">
                    <a
                      href="/shop"
                      className="category-card"
                      onClick={(e) => handleCategoryClick(e, "Accessories")}
                    >
                      <img src={home4} alt="Fashion accessories" />

                      <div className="category-overlay">
                        <h3>Accessories</h3>
                        <span>Explore Collection →</span>
                      </div>
                    </a>
                  </div>
                </div>
              </section>

              {/* Offer Banner */}
              <section className="offer-section">
                <div className="container">
                  <div className="offer-content">
                    <p>YOUR STYLE, YOUR RULES</p>

                    <h2>
                      Fashion Finds.
                      <br />
                      Unbeatable Style.
                    </h2>

                    <p>Discover something new for every occasion.</p>

                    <a href="/shop" className="offer-btn">
                      Explore Collection →
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
