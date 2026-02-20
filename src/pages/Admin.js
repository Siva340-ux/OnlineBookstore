import React, { useEffect, useState } from 'react';
import { bookService, orderService, userService } from '../services/api';
import './Admin.css';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('books');
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showBookForm, setShowBookForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [notification, setNotification] = useState('');

  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    isbn: '',
    price: '',
    stock: '',
    description: '',
    publisher: '',
    publicationYear: '',
    category: '',
  });

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'books') {
        const response = await bookService.getAllBooks();
        setBooks(response.data);
      } else if (activeTab === 'orders') {
        const response = await orderService.getAllOrders();
        setOrders(response.data);
      } else if (activeTab === 'users') {
        const response = await userService.getAllUsers();
        setUsers(response.data);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookFormChange = (e) => {
    setBookForm({
      ...bookForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddBook = () => {
    setEditingBook(null);
    setBookForm({
      title: '',
      author: '',
      isbn: '',
      price: '',
      stock: '',
      description: '',
      publisher: '',
      publicationYear: '',
      category: '',
    });
    setShowBookForm(true);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setBookForm({
      title: book.title || '',
      author: book.author || '',
      isbn: book.isbn || '',
      price: book.price || '',
      stock: book.stock || '',
      description: book.description || '',
      publisher: book.publisher || '',
      publicationYear: book.publicationYear || '',
      category: book.category || '',
    });
    setShowBookForm(true);
  };

  const handleBookSubmit = async (e) => {
    e.preventDefault();
    try {
      const bookData = {
        ...bookForm,
        price: parseFloat(bookForm.price),
        stock: parseInt(bookForm.stock),
        publicationYear: bookForm.publicationYear ? parseInt(bookForm.publicationYear) : null,
      };

      if (editingBook) {
        await bookService.updateBook(editingBook.id, bookData);
        setNotification('Book updated successfully!');
      } else {
        await bookService.createBook(bookData);
        setNotification('Book added successfully!');
      }

      setShowBookForm(false);
      loadData();
      setTimeout(() => setNotification(''), 3000);
    } catch (error) {
      setNotification('Error saving book: ' + (error.response?.data?.message || error.message));
      setTimeout(() => setNotification(''), 3000);
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookService.deleteBook(bookId);
        setNotification('Book deleted successfully!');
        loadData();
        setTimeout(() => setNotification(''), 3000);
      } catch (error) {
        setNotification('Error deleting book: ' + (error.response?.data?.message || error.message));
        setTimeout(() => setNotification(''), 3000);
      }
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      setNotification('Order status updated!');
      loadData();
      setTimeout(() => setNotification(''), 3000);
    } catch (error) {
      setNotification('Error updating status: ' + (error.response?.data?.message || error.message));
      setTimeout(() => setNotification(''), 3000);
    }
  };

  return (
    <div className="admin-page">
      {notification && <div className="notification">{notification}</div>}

      <h1>Admin Dashboard</h1>

      <div className="admin-tabs">
        <button
          className={activeTab === 'books' ? 'tab-active' : ''}
          onClick={() => setActiveTab('books')}
        >
          📚 Books
        </button>
        <button
          className={activeTab === 'orders' ? 'tab-active' : ''}
          onClick={() => setActiveTab('orders')}
        >
          📦 Orders
        </button>
        <button
          className={activeTab === 'users' ? 'tab-active' : ''}
          onClick={() => setActiveTab('users')}
        >
          👥 Users
        </button>
      </div>

      <div className="admin-content">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            {activeTab === 'books' && (
              <div className="books-section">
                <div className="section-header">
                  <h2>Manage Books</h2>
                  <button onClick={handleAddBook} className="add-btn">
                    + Add New Book
                  </button>
                </div>

                {showBookForm && (
                  <div className="modal-overlay">
                    <div className="modal-content">
                      <h2>{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
                      <form onSubmit={handleBookSubmit} className="book-form">
                        <input
                          type="text"
                          name="title"
                          placeholder="Title *"
                          value={bookForm.title}
                          onChange={handleBookFormChange}
                          required
                        />
                        <input
                          type="text"
                          name="author"
                          placeholder="Author *"
                          value={bookForm.author}
                          onChange={handleBookFormChange}
                          required
                        />
                        <input
                          type="text"
                          name="isbn"
                          placeholder="ISBN"
                          value={bookForm.isbn}
                          onChange={handleBookFormChange}
                        />
                        <input
                          type="number"
                          step="0.01"
                          name="price"
                          placeholder="Price *"
                          value={bookForm.price}
                          onChange={handleBookFormChange}
                          required
                        />
                        <input
                          type="number"
                          name="stock"
                          placeholder="Stock *"
                          value={bookForm.stock}
                          onChange={handleBookFormChange}
                          required
                        />
                        <input
                          type="text"
                          name="publisher"
                          placeholder="Publisher"
                          value={bookForm.publisher}
                          onChange={handleBookFormChange}
                        />
                        <input
                          type="number"
                          name="publicationYear"
                          placeholder="Publication Year"
                          value={bookForm.publicationYear}
                          onChange={handleBookFormChange}
                        />
                        <input
                          type="text"
                          name="category"
                          placeholder="Category"
                          value={bookForm.category}
                          onChange={handleBookFormChange}
                        />
                        <textarea
                          name="description"
                          placeholder="Description"
                          value={bookForm.description}
                          onChange={handleBookFormChange}
                          rows="4"
                        />
                        <div className="form-buttons">
                          <button type="submit" className="submit-btn">
                            {editingBook ? 'Update' : 'Add'} Book
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowBookForm(false)}
                            className="cancel-btn"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}

                <div className="data-table">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {books.map((book) => (
                        <tr key={book.id}>
                          <td>{book.id}</td>
                          <td>{book.title}</td>
                          <td>{book.author}</td>
                          <td>${book.price?.toFixed(2)}</td>
                          <td>{book.stock}</td>
                          <td>
                            <button
                              onClick={() => handleEditBook(book)}
                              className="edit-btn-small"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteBook(book.id)}
                              className="delete-btn-small"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="orders-section">
                <h2>Manage Orders</h2>
                <div className="data-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td>#{order.id}</td>
                          <td>{order.user?.name || order.user?.username}</td>
                          <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                          <td>${order.totalAmount?.toFixed(2)}</td>
                          <td>
                            <select
                              value={order.status}
                              onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                              className="status-select"
                            >
                              <option value="PENDING">Pending</option>
                              <option value="PROCESSING">Processing</option>
                              <option value="SHIPPED">Shipped</option>
                              <option value="DELIVERED">Delivered</option>
                              <option value="CANCELLED">Cancelled</option>
                            </select>
                          </td>
                          <td>
                            <button className="view-btn-small">View Details</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="users-section">
                <h2>Manage Users</h2>
                <div className="data-table">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.id}</td>
                          <td>{user.name}</td>
                          <td>{user.username}</td>
                          <td>{user.email}</td>
                          <td>
                            <span className={`role-badge role-${user.role?.toLowerCase()}`}>
                              {user.role}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Admin;
