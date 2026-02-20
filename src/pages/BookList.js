import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { bookService } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './BookList.css';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [notification, setNotification] = useState('');

  useEffect(() => {
    fetchBooks();
  }, [searchParams]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const searchQuery = searchParams.get('search');
      let response;
      if (searchQuery) {
        response = await bookService.searchBooks(searchQuery);
      } else {
        response = await bookService.getAllBooks();
      }
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (bookId) => {
    if (!isAuthenticated()) {
      setNotification('Please login to add items to cart');
      setTimeout(() => setNotification(''), 3000);
      return;
    }

    const result = await addToCart(bookId, 1);
    if (result.success) {
      setNotification('Book added to cart!');
    } else {
      setNotification(result.error || 'Failed to add to cart');
    }
    setTimeout(() => setNotification(''), 3000);
  };

  if (loading) {
    return <div className="loading-container">Loading books...</div>;
  }

  return (
    <div className="book-list">
      {notification && <div className="notification">{notification}</div>}
      <div className="book-list-header">
        <h1>Our Book Collection</h1>
        {searchParams.get('search') && (
          <p className="search-results">Search results for: "{searchParams.get('search')}"</p>
        )}
      </div>

      {books.length === 0 ? (
        <div className="no-books"><p>No books found</p></div>
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <div key={book.id} className="book-card">
              <div className="book-image">
                <img 
                  src={book.imageUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=320&h=280&fit=crop&auto=format'} 
                  alt={book.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/320x280/6366F1/FFFFFF?text=No+Image';
                  }}
                />
              </div>
              
              <div className="book-details">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                {book.isbn && <p className="book-isbn">ISBN: {book.isbn}</p>}
                {book.description && (
                  <p className="book-description">
                    {book.description.length > 100 ? `${book.description.substring(0, 100)}...` : book.description}
                  </p>
                )}
                <div className="book-footer">
                  <span className="book-price">${book.price?.toFixed(2)}</span>
                  {book.stock > 0 ? (
                    <span className="book-stock in-stock">{book.stock} in stock</span>
                  ) : (
                    <span className="book-stock out-of-stock">Out of stock</span>
                  )}
                </div>
                <div className="book-actions">
                  <Link to={`/books/${book.id}`} className="btn-details">
                    View Details
                  </Link>
                  {book.stock > 0 && (
                    <button onClick={() => handleAddToCart(book.id)} className="btn-add-cart">
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;
