
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import DonateBook from "./DonateBook";
import RequestBook from "./RequestBook";
import Login from "./Login";
import Register from "./Register";
import ViewBooks from "./ViewBooks";
import UserProfile from "./UserProfile";
import MyDonations from "./MyDonations";
import MyRequests from "./MyRequests";
import AdminDashboard from "./AdminDashboard";
import FAQ from "./FAQ";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/donate"
          element={isLoggedIn ? <DonateBook /> : <Navigate to="/Register" />}
        />
        <Route
          path="/request"
          element={isLoggedIn ? <RequestBook /> : <Navigate to="/Register" />}
        />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/view-books" element={<ViewBooks />} />
        <Route path="/profile" element={<UserProfile />} />
        
        <Route
          path="/my-donations"
          element={isLoggedIn ? <MyDonations /> : <Navigate to="/Register" />}
        />
        <Route
          path="/my-requests"
          element={isLoggedIn ? <MyRequests /> : <Navigate to="/Register" />}
        />
        <Route path="/admin" element={<AdminDashboard />} /> {/* fixed path */}
        <Route path="/faq" element={<FAQ />} />
      </Routes>

      <Footer />
    </div>
  );
}


export default App;
