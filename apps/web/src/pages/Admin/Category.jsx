import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

export default function Category() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [categories, setCategories] = useState([]);
  const token = useSelector((state) => state.auth.token);

  // Get All Categories
  const getAllCategories = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_CATEGORY_API}/all-category`,
      );

      if (res.data.success) {
        setCategories(res.data.categories);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllCategories();
  }, []);
  // Create Category
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_CATEGORY_API}/create-category`,
        { name, slug },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        alert("Category Added Successfully");
        setName("");
        setSlug("");
        getAllCategories();
      }
    } catch (error) {
      console.log("Category Error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Category Not Added");
    }
  };

  // Delete Category
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `${import.meta.env.VITE_CATEGORY_API}/delete-category/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        alert("Category Deleted Successfully");
        getAllCategories();
      }
    } catch (error) {
      console.log(error);
      alert("Category Not Deleted");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Manage Categories</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Category Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSlug(e.target.value.toLowerCase().trim().replace(/\s+/g, "-"));
            }}
            placeholder="Enter Category Name"
            required
          />
        </div>

        <div className="mb-3">
          <label>Slug</label>
          <input
            type="text"
            className="form-control"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="Enter Slug"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Add Category
        </button>
      </form>

      <hr />

      <h3>All Categories</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Slug</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr key={category._id}>
              <td>{category.name}</td>
              <td>{category.slug}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    if (
                      window.confirm(
                        "Are you sure you want to delete this category?",
                      )
                    ) {
                      handleDelete(category._id);
                    }
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
