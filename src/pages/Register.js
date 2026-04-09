import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = { name, email, password };

    try {
      await API.post("/users/register", user);

      alert("Registered Successfully ✅");

      setName("");
      setEmail("");
      setPassword("");

      navigate("/login");

    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data || "Register Failed ❌");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      
      <div className="card shadow-lg p-4" style={{ width: "400px", borderRadius: "15px" }}>
        
        <h3 className="text-center mb-4">
          <i className="bi bi-person-plus-fill me-2"></i>
          Create Account
        </h3>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-person-fill"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-envelope-fill"></i>
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-lock-fill"></i>
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Button */}
          <button className="btn btn-primary w-100 mb-3">
            <i className="bi bi-person-check-fill me-2"></i>
            Register
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-decoration-none fw-bold">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;