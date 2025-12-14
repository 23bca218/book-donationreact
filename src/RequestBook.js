import React from "react";
import "./App.css";

function RequestBook() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Book request submitted!");
  };

  return (
    <div style={{ textAlign: "center", margin: "50px" }}>
      <h2>📘 Request a Book</h2>
      <p>Fill the details of the book you want to request.</p>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Book Title" required /><br /><br />
        <input type="text" placeholder="Author" /><br /><br />
        <input type="text" placeholder="Preferred Edition (optional)" /><br /><br />
        <textarea placeholder="Reason for Request (optional)" rows="3" cols="40"></textarea><br /><br />
        <button type="submit">Request</button>
      </form>
    </div>
  );
}

export default RequestBook;
