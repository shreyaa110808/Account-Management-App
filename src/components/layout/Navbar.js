import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <nav
      className="navbar navbar-expand-lg bg-white shadow-sm px-4"
      style={{ borderBottom: "1px solid #e5e7eb" }}
    >
      
      {/* Logo */}
      <span
        className="navbar-brand"
        style={{
          fontWeight: "700",
          fontSize: "22px",
          color: "#4f46e5",
          cursor: "pointer"
        }}
      >
        Account Manager
      </span>

      {/* Right Side */}
      <div className="ms-auto d-flex align-items-center gap-3">

        {/* Welcome Text */}
        <span style={{ fontWeight: "500" }}>
          👋 Hi, {user?.name || "User"}
        </span>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="btn btn-outline-primary"
          style={{
            borderRadius: "8px",
            fontWeight: "500",
            padding: "6px 14px"
          }}
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
