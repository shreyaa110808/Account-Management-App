import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

function Register() {

  const { register, error } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState("");

  // Handle input
  const handleChange = (e) => {
    setLocalError("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = formData;

    // Empty fields
    if (!name || !email || !password || !confirmPassword) {
      return setLocalError("All fields are required");
    }

    // Name validation
    if (name.length < 3) {
      return setLocalError("Name must be at least 3 characters");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!emailRegex.test(email)) {
      return setLocalError("Enter a valid email address");
    }

    // Password validation
    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!strongPassword.test(password)) {
      return setLocalError(
        "Password must be 8+ chars with uppercase, lowercase, number & symbol"
      );
    }

    // Confirm password
    if (password !== confirmPassword) {
      return setLocalError("Passwords do not match");
    }

    setLoading(true);

    const success = register(name, email, password);

    if (!success) {
      setLoading(false);
      return;
    }

    // Auto redirect after register
    navigate("/account");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 px-3">

      <div className="card p-4 shadow-lg" style={{ width: "100%", maxWidth: "420px", borderRadius: "12px" }}>
        
        <h3 className="text-center mb-4">Create Account</h3>

        {(localError || error) && (
          <p className="text-danger text-center">
            {localError || error}
          </p>
        )}

        <form onSubmit={handleRegister}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="form-control mb-3"
            onChange={handleChange}
          />

          {/* Password */}
          <div className="mb-3">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="form-control"
              onChange={handleChange}
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-2">
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              className="form-control"
              onChange={handleChange}
            />
          </div>

          {/* Show password */}
          <div className="form-check mb-3">
            <input
              type="checkbox"
              className="form-check-input"
              onChange={() => setShowPassword(!showPassword)}
            />
            <label className="form-check-label">
              Show Password
            </label>
          </div>

          <button
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        {/* Login redirect */}
        <p className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
