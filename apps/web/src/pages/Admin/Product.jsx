import React, { useState, useEffect } from "react";
import "./Product.css";
import axios from "axios";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { useSelector } from "react-redux";
import { API, API_URL } from "../../lib/api.js";

export default function Product() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [image, setImage] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);

  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get(
          `${API}/product/all-products`,
        );
        setProducts(res.data.products);
      } catch (error) {
        console.log(error);
      }
    };

    getProducts();
  }, []);

  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await axios.get(
          `${API}/category/all-category`,
        );

        console.log(res.data);
        setCategories(res.data.categories);
      } catch (error) {
        console.log("Category Error:", error);
      }
    };

    getCategories();
  }, []);

  //addproduct
  const handleAddProduct = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", Number(price));
      formData.append("category", category);
      formData.append("quantity", Number(quantity));
      formData.append("image", image);

      const res = await axios.post(
        `${API}/product/create-product`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        alert("Product added successfully");

        const updatedProducts = await axios.get(
          `${API}/product/all-products`,
        );

        setProducts(updatedProducts.data.products);

        setName("");
        setDescription("");
        setPrice("");
        setCategory("");
        setQuantity("");
        setImage(null);
        setShowForm(false);
      }
    } catch (error) {
      console.log(error);
      alert("Product add failed");
    }
  };

  //deleteproduct
  const handleDeleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      const res = await axios.delete(
        `${API}/product/delete-product/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        alert("Product deleted successfully");

        setProducts(products.filter((item) => item._id !== id));
      }
    } catch (error) {
      console.log(error);
      alert("Product delete failed");
    }
  };

  //updateproduct
  const handleEditProduct = (item) => {
    setEditId(item._id);
    setName(item.name);
    setDescription(item.description);
    setPrice(item.price);
    setCategory(item.category);
    setQuantity(item.quantity);
    setImage(null);
    setShowForm(true);
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", Number(price));
      formData.append("category", category);
      formData.append("quantity", Number(quantity));

      if (image) {
        formData.append("image", image);
      }

      const res = await axios.put(
        `${API}/product/update-product/${editId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        alert("Product updated successfully");

        const updatedProducts = await axios.get(
          `${API}/product/all-products`,
        );

        setProducts(updatedProducts.data.products);

        setName("");
        setDescription("");
        setPrice("");
        setCategory("");
        setQuantity("");
        setImage(null);
        setEditId(null);
        setShowForm(false);
      }
    } catch (error) {
      console.log(error);
      alert("Product update failed");
    }
  };

  return (
    <div className="admin-products">
      <div className="products-header">
        <div>
          <h2>Products</h2>
          <p>Manage your store products</p>
        </div>

        <button
          className="add-product-btn"
          onClick={() => {
            setEditId(null);
            setName("");
            setDescription("");
            setPrice("");
            setCategory("");
            setQuantity("");
            setImage(null);
            setShowForm(true);
          }}
        >
          + Add Product
        </button>
      </div>
      <div className="products-list">
        {products.map((item) => (
          <div className="product-card" key={item._id}>
            <div className="product-image">
              <img src={`${API_URL}${item.image}`} alt={item.name} />

              <div className="product-actions">
                <button
                  className="edit-product-btn"
                  title="Edit Product"
                  onClick={() => handleEditProduct(item)}
                >
                  <FiEdit />
                </button>

                <button
                  className="delete-product-btn"
                  title="Delete Product"
                  onClick={() => handleDeleteProduct(item._id)}
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <div className="product-info">
              <h4>{item.name}</h4>

              <h3>₹{item.price}</h3>

              <p>Category: {item.category?.name}</p>

              <p>
                Stock: <strong>{item.quantity}</strong>
              </p>

              {item.quantity === 0 ? (
                <span className="stock-out">Out of Stock</span>
              ) : (
                <span className="stock-available">In Stock</span>
              )}
            </div>
          </div>
        ))}
      </div>
      {showForm && (
        <div className="modal-overlay">
          <div className="add-product-form">
            <div className="modal-header">
              <h3>{editId ? "Update Product" : "Add New Product"}</h3>

              <button
                type="button"
                className="close-modal-btn"
                onClick={() => {
                  setShowForm(false);
                  setName("");
                  setDescription("");
                  setPrice("");
                  setCategory("");
                  setQuantity("");
                  setImage(null);
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={editId ? handleUpdateProduct : handleAddProduct}>
              <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="number"
                placeholder="Product Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />

              <input
                type="number"
                placeholder="Available Stock"
                min="0"
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select Category</option>

                {categories.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Product Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />

              <button type="submit">
                {editId ? "Update Product" : "Save Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
