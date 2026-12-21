import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import "./User.css";

export default function User() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState(0);

  const token = useSelector((state) => state.auth.token);

  const getUsers = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API}/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        setUsers(res.data.users);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // edit user function
  const handleEdit = (user) => {
    setId(user._id);
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setRole(user.role);
  };

  //update user
  const updateUser = async () => {
    try {
      const res = await axios.put(
        `${import.meta.env.VITE_API}/users/${id}`,
        {
          name,
          email,
          phone,
          role,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        await getUsers();
        alert("User updated successfully");
      }
    } catch (error) {
      console.log(error);
      alert("Error updating user");
    }
  };

  // delete user function
  const deleteUser = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this user?",
      );

      if (!confirmDelete) return;

      const res = await axios.delete(
        `${import.meta.env.VITE_API}/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        setUsers(users.filter((user) => user._id !== id));
        alert("User deleted successfully");
      }
    } catch (error) {
      console.log(error);
      alert("Error deleting user");
    }
  };

  useEffect(() => {
    if (token) {
      getUsers();
    }
  }, [token]);

  return (
    <div className="admin-users container-fluid">
      <h3>Users Management</h3>
      <p>Manage all registered users</p>

      <div className="users-table">
        <h5>All Users</h5>

        <table className="table table-hover">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center">
                  Loading users...
                </td>
              </tr>
            ) : users.length > 0 ? (
              users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.role === 1 ? "Admin" : "User"}</td>

                  <td>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      data-bs-toggle="modal"
                      data-bs-target="#editModal"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteUser(user._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div
        className="modal fade"
        id="editModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit User</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <label>Name</label>
              <input
                type="text"
                className="form-control mb-3"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label>Email</label>
              <input
                type="email"
                className="form-control mb-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <label>Phone</label>
              <input
                type="text"
                className="form-control mb-3"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <label>Role</label>
              <select
                className="form-select"
                value={role}
                onChange={(e) => setRole(Number(e.target.value))}
              >
                <option value={0}>User</option>
                <option value={1}>Admin</option>
              </select>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>

              <button
                className="btn btn-success"
                onClick={updateUser}
                data-bs-dismiss="modal"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="user-stats">
        <div className="user-stat-card">
          <h5>Total Users</h5>
          <h2>{users.length}</h2>
        </div>
      </div>
    </div>
  );
}
