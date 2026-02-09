import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const { login, error, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Auto redirect if logged in
  useEffect(() => {
    if(user){
      navigate("/account");
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    const success = login(email, password);

    if (success) {
      navigate("/account");
    } else {
      setLoading(false);
    }
  };

 return (
  <div className="container d-flex justify-content-center align-items-center vh-100 px-3">
    
    <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "400px" }}>
      
      <h3 className="text-center mb-3">Login</h3>

      {error && <p className="text-danger">{error}</p>}

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>

      <p className="text-center mt-3">
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>

    </div>

  </div>
);
}

export default Login;
