import React from "react";
import { Link } from "react-router-dom";
import "./App.css"; // use styles from App.css

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/view-books" className="nav-link">View Books</Link>
        <Link to="/admin" className="nav-link">Admin</Link>
        <Link to="/faq" className="nav-link">FAQ</Link>
      </div>

      <div className="nav-right">
        {isLoggedIn ? (
          <>
            <Link to="/profile" className="nav-link">Profile</Link>
            <button className="logout-btn" onClick={() => setIsLoggedIn(false)}>
              Logout
            </button>
          </>
        ) : (
          <>
            
           
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

