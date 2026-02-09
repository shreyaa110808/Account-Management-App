import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

import profileImg from "./1.png";
function Account() {
  const { user, logout } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [message, setMessage] = useState("");

  const handleUpdate = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.email === user.email ? { ...u, name } : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({ ...user, name })
    );

    setMessage("Profile updated successfully!");
    setIsEditing(false);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="container-fluid py-4 px-3 px-md-5">

      {/* HEADER */}
      <div className="mb-4">
        <h2 className="fw-bold">
          Welcome, <span className="text-primary">{user?.name}</span> 👋
        </h2>
        <p className="text-muted mb-0">
          Manage your recruiter dashboard easily.
        </p>
      </div>

      {/* Success Message */}
      {message && (
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          {message}
        </div>
      )}


      {/* PROFILE CARD */}
      <div className="card shadow border-0 mb-4">
        <div className="card-body">

          <div className="row align-items-center text-center text-md-start">

            {/* Profile pic */}
            <div className="col-12 col-md-2 mb-3 mb-md-0">
              <img
                src={profileImg} 
                alt="avatar"
                className="rounded-circle img-fluid"
                style={{ maxWidth: "90px" }}
              />
            </div>

            {/* User Info */}
            <div className="col-12 col-md-7">
              {isEditing ? (
                <input
                  type="text"
                  className="form-control mb-2"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              ) : (
                <h4 className="mb-1">{user?.name}</h4>
              )}
              <p className="text-muted mb-2">{user?.email}</p>

              <span className="badge bg-primary px-3 py-2">
                {user?.role || "Recruiter"}
              </span>
            </div>

            {/* Button */}
            <div className="col-12 col-md-3 mt-3 mt-md-0">
              {isEditing ? (
                <div className="d-flex flex-column gap-2">
                  <button className="btn btn-success w-100" onClick={handleUpdate}>
                    Save
                  </button>
                  <button className="btn btn-secondary w-100" onClick={() => setIsEditing(false)}>
                    Cancel
                  </button>
                </div>
              ) : (
                <button className="btn btn-outline-primary w-100" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </button>
              )}
            </div>

          </div>
        </div>
      </div>


      {/* STATS */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card shadow border-0 text-center p-4 h-100">
            <h2 className="fw-bold text-primary">12</h2>
            <p className="text-muted mb-0">Jobs Posted</p>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card shadow border-0 text-center p-4 h-100">
            <h2 className="fw-bold text-success">48</h2>
            <p className="text-muted mb-0">Applications</p>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card shadow border-0 text-center p-4 h-100">
            <h2 className="fw-bold text-warning">5</h2>
            <p className="text-muted mb-0">Active Jobs</p>
          </div>
        </div>

      </div>


      {/* QUICK ACTIONS */}
      <div className="card shadow border-0 mb-4">
        <div className="card-body">

          <h5 className="fw-bold mb-3">Quick Actions</h5>

          <div className="row g-2">
            <div className="col-12 col-md-4">
              <button className="btn btn-primary w-100">
                Post New Job
              </button>
            </div>

            <div className="col-12 col-md-4">
              <button className="btn btn-outline-primary w-100">
                View My Jobs
              </button>
            </div>

            <div className="col-12 col-md-4">
              <button className="btn btn-outline-secondary w-100">
                Manage Applications
              </button>
            </div>
          </div>

        </div>
      </div>


      {/* RECENT ACTIVITY */}
      <div className="card shadow border-0">
        <div className="card-body">

          <h5 className="fw-bold mb-3">Recent Activity</h5>

          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              ✅ You posted a new job — <strong>Frontend Developer</strong>
            </li>

            <li className="list-group-item">
              📩 5 new applications received today
            </li>

            <li className="list-group-item">
              ⭐ Your profile was viewed by 12 candidates
            </li>
          </ul>

        </div>
      </div>

    </div>
  );
}

export default Account;
