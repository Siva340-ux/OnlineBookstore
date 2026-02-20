import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { bookService } from '../services/api';
import './Home.css';

const Home = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedBooks();
  }, []);

  const fetchFeaturedBooks = async () => {
    try {
      const response = await bookService.getAllBooks();
      setFeaturedBooks(response.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Online Bookstore</h1>
          <p>Discover your next favorite book from our vast collection</p>
          <Link to="/books" className="cta-button">
            Browse Books
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <h2>Featured Books</h2>
        {loading ? (
          <div className="loading">Loading books...</div>
        ) : (
          <div className="books-grid">
            {featuredBooks.map((book) => (
              <div key={book.id} className="book-card">
                <div className="book-image-placeholder">
                  📖
                </div>
                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="book-author">{book.author}</p>
                  <p className="book-price">${book.price?.toFixed(2)}</p>
                  <Link to={`/books/${book.id}`} className="view-button">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="features">
        <div className="feature">
          <div className="feature-icon">🚚</div>
          <h3>Fast Delivery</h3>
          <p>Quick and reliable shipping to your doorstep</p>
        </div>
        <div className="feature">
          <div className="feature-icon">💯</div>
          <h3>Quality Guarantee</h3>
          <p>Only the best books for our customers</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🔒</div>
          <h3>Secure Payment</h3>
          <p>Your transactions are safe with us</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
