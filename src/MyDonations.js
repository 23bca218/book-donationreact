  import React from "react";
  import "./App.css";

  function MyDonations() {
    const donations = [
      { id: 1, title: "Clean Code", author: "Robert C. Martin", status: "Approved" },
      { id: 2, title: "JavaScript: The Good Parts", author: "Douglas Crockford", status: "Pending" }
    ];

    return (
      <div style={{ textAlign: "center", margin: "50px" }}>
        <h2>📖 My Donations</h2>
        <table border="1" cellPadding="10" style={{ margin: "auto" }}>
          <thead>
            <tr>
              <th>Book</th><th>Author</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((book) => (
              <tr key={book.id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  export default MyDonations;