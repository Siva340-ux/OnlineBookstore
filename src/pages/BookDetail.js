import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { bookService } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './BookDetail.css';

const BookDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const response = await bookService.getBookById(id);
      setBook(response.data);
    } catch (error) {
      console.error('Error fetching book:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated()) {
      setNotification('Please login to add items to cart');
      setTimeout(() => setNotification(''), 3000);
      return;
    }

    const result = await addToCart(book._id || book.id, 1);

    if (result?.success) {
      setNotification('Book added to cart!');
    } else {
      setNotification('Failed to add to cart');
    }

    setTimeout(() => setNotification(''), 3000);
  };

  const handleBuyNow = () => {
    const sellerNumber = "94770000000"; // 🔥 CHANGE THIS

    const message = `Hello, I would like to buy this book:

📖 Title: ${book.title}
✍ Author: ${book.author}
💵 Price: $${book.price?.toFixed(2)}

Please confirm availability.`;

    const whatsappUrl = `https://wa.me/${sellerNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  };

  if (loading) return <div className="loading-container">Loading...</div>;
  if (!book) return <div className="error-container">Book not found</div>;

  return (
    <div className="book-detail-container">
      {notification && <div className="notification">{notification}</div>}

      <div className="book-detail-card">
        <div className="book-detail-image">
          <img
            src={book.imageUrl || 'https://via.placeholder.com/500x600?text=No+Image'}
            alt={book.title}
          />
        </div>

        <div className="book-detail-info">
          <h1>{book.title}</h1>
          <h3>by {book.author}</h3>

          {book.isbn && <p><strong>ISBN:</strong> {book.isbn}</p>}

          <p className="book-price">${book.price?.toFixed(2)}</p>

          {book.description && (
            <p className="book-description">{book.description}</p>
          )}

          <div className="detail-buttons">
            {book.stock > 0 && (
              <>
                <button className="btn-add-cart" onClick={handleAddToCart}>
                  Add to Cart
                </button>

                <button className="btn-buy-now" onClick={handleBuyNow}>
                  Buy Now
                </button>
              </>
            )}

            <Link to="/books" className="btn-back">
              ← Back to Books
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
