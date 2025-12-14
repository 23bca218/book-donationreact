import React from "react";

const Footer = () => {
  const footerStyle = {
    padding: "15px",
    background: "rgba(0, 0, 0, 0.3)", // same as navbar
    color: "#fff",
    textAlign: "center",
  };

  return (
    <footer style={footerStyle}>
      © 2025 Book Donation Platform. All rights reserved.
    </footer>
  );
};

export default Footer;
