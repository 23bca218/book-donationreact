import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    condition: "Used",
    donatedBy: "",
  });

  const [editingBook, setEditingBook] = useState(null); // For editing
  const [editData, setEditData] = useState({
    title: "",
    author: "",
    condition: "Used",
    donatedBy: "",
  });

  // Fetch users
  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5000/api/users");
    setUsers(await res.json());
  };

  // Fetch books
  const fetchBooks = async () => {
    const res = await fetch("http://localhost:5000/api/books");
    setBooks(await res.json());
  };

  // Add book
  const handleAddBook = async () => {
    if (!newBook.title || !newBook.author) {
      alert("Please enter Title and Author");
      return;
    }
    const res = await fetch("http://localhost:5000/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBook),
    });

    if (res.ok) {
      alert("✅ Book added successfully!");
      setNewBook({ title: "", author: "", condition: "Used", donatedBy: "" });
      fetchBooks();
    } else {
      alert("❌ Error adding book");
    }
  };

  // Delete book
  const handleDeleteBook = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    const res = await fetch(`http://localhost:5000/api/books/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("🗑️ Book deleted successfully!");
      setBooks(books.filter((book) => book._id !== id));
    } else {
      alert("❌ Error deleting book");
    }
  };

  // Open Edit Modal
  const handleEditBook = (book) => {
    setEditingBook(book._id);
    setEditData({
      title: book.title,
      author: book.author,
      condition: book.condition,
      donatedBy: book.donatedBy,
    });
  };

  // Save Edited Book
  const handleSaveEdit = async () => {
    if (!editData.title || !editData.author) {
      alert("Please enter Title and Author");
      return;
    }

    const res = await fetch(`http://localhost:5000/api/books/${editingBook}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    });

    if (res.ok) {
      alert("✏️ Book updated successfully!");
      setEditingBook(null);
      fetchBooks();
    } else {
      alert("❌ Error updating book");
    }
  };

  // Cancel Edit
  const handleCancelEdit = () => {
    setEditingBook(null);
  };

  useEffect(() => {
    fetchUsers();
    fetchBooks();
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>

      {/* USERS */}
      <h2>Users</h2>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.username}</td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* BOOKS */}
      <h2>Books</h2>

      {/* Add Book Form */}
      <div className="add-book-form">
        <input
          placeholder="Book Title"
          value={newBook.title}
          onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
        />
        <input
          placeholder="Author"
          value={newBook.author}
          onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
        />
        <select
          value={newBook.condition}
          onChange={(e) => setNewBook({ ...newBook, condition: e.target.value })}
        >
          <option value="New">New</option>
          <option value="Used">Used</option>
        </select>
        <input
          placeholder="Donor Name"
          value={newBook.donatedBy}
          onChange={(e) => setNewBook({ ...newBook, donatedBy: e.target.value })}
        />
        <button className="add-btn" onClick={handleAddBook}>
          Add Book
        </button>
      </div>

      {/* Books Table */}
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Condition</th>
            <th>Donated By</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>
                {editingBook === b._id ? (
                  <input
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  />
                ) : (
                  b.title
                )}
              </td>
              <td>
                {editingBook === b._id ? (
                  <input
                    value={editData.author}
                    onChange={(e) => setEditData({ ...editData, author: e.target.value })}
                  />
                ) : (
                  b.author
                )}
              </td>
              <td>
                {editingBook === b._id ? (
                  <select
                    value={editData.condition}
                    onChange={(e) => setEditData({ ...editData, condition: e.target.value })}
                  >
                    <option value="New">New</option>
                    <option value="Used">Used</option>
                  </select>
                ) : (
                  b.condition
                )}
              </td>
              <td>
                {editingBook === b._id ? (
                  <input
                    value={editData.donatedBy}
                    onChange={(e) => setEditData({ ...editData, donatedBy: e.target.value })}
                  />
                ) : (
                  b.donatedBy
                )}
              </td>
              <td>
                {editingBook === b._id ? (
                  <>
                    <button className="edit-btn" onClick={handleSaveEdit}>
                      💾 Save
                    </button>
                    <button className="delete-btn" onClick={handleCancelEdit}>
                      ❌ Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button className="edit-btn" onClick={() => handleEditBook(b)}>
                      ✏️ Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDeleteBook(b._id)}>
                      🗑️ Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
