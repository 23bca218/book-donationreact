import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const latestBooks = [
    { title: "Atomic Habits", author: "James Clear" },
    { title: "Ikigai", author: "Héctor García & Francesc Miralles" },
    { title: "Wings of Fire", author: "A.P.J. Abdul Kalam" },
  ];

  const testimonials = [
    {
      name: "Anjali",
      quote: "This platform helped me get books for my children. Thank you!",
    },
    {
      name: "Rahul",
      quote: "I donated old books and felt great contributing to education.",
    },
    {
      name: "Sneha",
      quote: "So easy to use. Found books I needed within minutes!",
    },
  ];

  return (
    <div className="home-container">
      {/* Admin Button fixed right corner */}
      <div className="admin-button">
        <Link to="/admin" className="btn btn-admin">
          👤 Admin
        </Link>
      </div>

      <section className="hero-section">
        <div className="hero-content">
          <h1>📚 Book Donation Platform</h1>
          <p>
            Connecting book donors and readers to spread knowledge and promote literacy.
          </p>
          <div className="hero-buttons">
            <Link to="/donate" className="btn btn-primary">
              📘 Donate a Book
            </Link>
            <Link to="/request" className="btn btn-secondary">
              📗 Request a Book
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-item">
            <span role="img" aria-label="free">
              💸
            </span>
            <h3>Free to Use</h3>
            <p>Our platform is completely free for everyone.</p>
          </div>
          <div className="feature-item">
            <span role="img" aria-label="easy">
              ⚡
            </span>
            <h3>Easy to Use</h3>
            <p>Donate and request books in just a few clicks.</p>
          </div>
          <div className="feature-item">
            <span role="img" aria-label="reading">
              📖
            </span>
            <h3>Promote Literacy</h3>
            <p>Help spread the joy of reading to those who need it most.</p>
          </div>
          <div className="feature-item">
            <span role="img" aria-label="secure">
              🔒
            </span>
            <h3>Secure & Trusted</h3>
            <p>Your privacy and safety are our priority.</p>
          </div>
        </div>
      </section>

      <section className="latest-books-section">
        <h2>Latest Books Donated</h2>
        <div className="books-grid">
          {latestBooks.map((book, index) => (
            <div key={index} className="book-card">
              <div className="book-cover">📚</div>
              <div className="book-info">
                <h4>{book.title}</h4>
                <p>by {book.author}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials-section">
        <h2>What Our Users Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <p>"{t.quote}"</p>
              <small>- {t.name}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Make a Difference?</h2>
        <p>Join thousands of users donating and receiving books today.</p>
        <Link to="/register" className="btn btn-primary cta-button">
          📝 Register Now
        </Link>
      </section>
    </div>
  );
}

export default Home;
