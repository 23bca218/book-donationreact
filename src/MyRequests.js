import React from "react";
import "./App.css";

function MyRequests() {
  const requests = [
    { id: 1, title: "Python Crash Course", author: "Eric Matthes", status: "Pending" },
    { id: 2, title: "Data Structures in C", author: "Reema Thareja", status: "Approved" }
  ];

  return (
    <div style={{ textAlign: "center", margin: "50px" }}>
      <h2>📘 My Requests</h2>
      <table border="1" cellPadding="10" style={{ margin: "auto" }}>
        <thead>
          <tr>
            <th>Book</th><th>Author</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((book) => (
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

export default MyRequests;

