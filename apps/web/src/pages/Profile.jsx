import React from "react";
import { useSelector } from "react-redux";
import "./Profile.css";

export default function Profile() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-heading">
          <div className="profile-icon">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <h2>My Profile</h2>
          <p>Welcome to your Trendora account</p>
        </div>

        <div className="profile-details">
          <div className="profile-info">
            <label>Full Name</label>
            <p>{user?.name || "Not Available"}</p>
          </div>

          <div className="profile-info">
            <label>Email Address</label>
            <p>{user?.email || "Not Available"}</p>
          </div>

          <div className="profile-info">
            <label>Phone Number</label>
            <p>{user?.phone || "Not Available"}</p>
          </div>

          <div className="profile-info">
            <label>Address</label>
            <p>{user?.address || "Not Available"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
