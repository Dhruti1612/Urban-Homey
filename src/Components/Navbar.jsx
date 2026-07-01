import { useState } from "react";
import "./Navbar.css";
import {
  FiMenu,
  FiX,
  FiLogIn,
  FiUserPlus,
   FiUser
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import logo from "../../src/assets/logo.jpeg"

function Navbar() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <button className="menu-btn" onClick={() => setOpen(true)}>
          <FiMenu />
        </button>

        <div className="logo-container">
  <img src={logo} alt="Urban Homey" className="navbar-logo" />

  <h1 className="logo">
    Urban Homey
  </h1>
</div>
 <button
    className="profile-btn"
    onClick={() => navigate("/profile")}
  >
    <FiUser />
  </button>
      </header>

      <div className={`sidebar ${open ? "show" : ""}`}>
        <div className="sidebar-header">
          <h2>Urban Homey</h2>

          <button className="close-btn" onClick={() => setOpen(false)}>
            <FiX />
          </button>
        </div>



        <ul>
          <li onClick={() => navigate("/")}>Dashboard</li>
          <li onClick={() => navigate("/users")}>Residents</li>
          <li onClick={() => navigate("/flatmates")}>Flatmates</li>
          <li>Properties</li>
          <li onClick={() => navigate("/listing")}>My Listing</li>
          <li>Profile</li>
          <li onClick={() => navigate("/userverification")}>Verification</li>
          <li>Settings</li>
          <li onClick={() => navigate("/support")}>Support</li>
        </ul>
        <div className="sidebar-auth">
  <button
    className="auth-icon-btn"
    onClick={() => navigate("/login")}
    title="Login"
  >
    <FiLogIn />
  </button>

  <button
    className="auth-icon-btn signup"
    onClick={() => navigate("/signup")}
    title="Sign Up"
  >
    <FiUserPlus />
  </button>
</div>
      </div>

      {open && <div className="overlay" onClick={() => setOpen(false)} />}
    </>
  );
}

export default Navbar;