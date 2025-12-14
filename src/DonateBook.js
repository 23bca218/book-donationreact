import React from "react";
import "./App.css";

function DonateBook() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Book donated successfully!");
  };
  

  return (
    <div style={{ textAlign: "center", margin: "50px" }}>
      <h2>📖 Donate a Book</h2>
      <p>Fill the details below to donate your book and help others learn.</p>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Book Title" required /><br /><br />
        <input type="text" placeholder="Author" required /><br /><br />
        <input type="text" placeholder="Publisher" /><br /><br />
        <input type="text" placeholder="Condition (New/Used)" required /><br /><br />
        <textarea placeholder="Description (optional)" rows="3" cols="40"></textarea><br /><br />
        <button type="submit">Donate</button>
      </form>
    </div>
  );
}

export default DonateBook;

