import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMapPin, FiUsers, FiShield } from "react-icons/fi";
import "./Signup.css";
import logo from "../assets/logo.jpeg";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="signup-page">
      {/* LEFT INFO SECTION */}
      <div className="signup-info">
        <div className="logo-box">
          <img src={logo} alt="Urban Homey" className="signup-logo" />

          <h1>Urban Homey</h1>
        </div>

        <h2>Find Your Perfect Rental Home</h2>

        <p>
          Urban Homey makes renting simple and stress-free. Discover verified
          properties, connect with trusted owners, and manage listings
          effortlessly in one place.
        </p>

        <div className="feature-list">
          <div className="feature-item">
            <FiMapPin />
            <span>Explore Properties by Location</span>
          </div>

          <div className="feature-item">
            <FiUsers />
            <span>Connect with Owners & Tenants</span>
          </div>

          <div className="feature-item">
            <FiShield />
            <span>Secure & Trusted Platform</span>
          </div>
        </div>

        <div className="signup-stats">
          <div>
            <h3>500+</h3>
            <p>Properties</p>
          </div>

          <div>
            <h3>1K+</h3>
            <p>Users</p>
          </div>

          <div>
            <h3>24/7</h3>
            <p>Support</p>
          </div>
        </div>
      </div>

      {/* RIGHT FORM SECTION */}
      <div className="signup-container">
        <form className="signup-card" onSubmit={handleSubmit}>
          <h2>Create Account</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">Create Account</button>

          <p className="login-link">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;