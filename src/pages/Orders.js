import React, { useEffect, useState } from 'react';
import { orderService } from '../services/api';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderService.getUserOrders();
      setOrders(response.data);
    } catch (err) {
      setError('Failed to load orders');
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toUpperCase()) {
      case 'PENDING':
        return 'status-pending';
      case 'PROCESSING':
        return 'status-processing';
      case 'SHIPPED':
        return 'status-shipped';
      case 'DELIVERED':
        return 'status-delivered';
      case 'CANCELLED':
        return 'status-cancelled';
      default:
        return 'status-default';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return <div className="loading-container">Loading orders...</div>;
  }

  if (error) {
    return <div className="error-container">{error}</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="no-orders">
        <div className="no-orders-icon">📦</div>
        <h2>No orders yet</h2>
        <p>Start shopping to see your orders here!</p>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div className="order-info">
                <h3>Order #{order.id}</h3>
                <p className="order-date">{formatDate(order.orderDate)}</p>
              </div>
              <span className={`order-status ${getStatusClass(order.status)}`}>
                {order.status}
              </span>
            </div>

            <div className="order-items">
              {order.items?.map((item, index) => (
                <div key={index} className="order-item">
                  <div className="item-icon">📚</div>
                  <div className="item-details">
                    <p className="item-title">{item.book?.title}</p>
                    <p className="item-author">{item.book?.author}</p>
                  </div>
                  <div className="item-quantity">Qty: {item.quantity}</div>
                  <div className="item-price">
                    ${((item.price || 0) * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <div className="order-address">
                <strong>Shipping Address:</strong>
                <p>{order.shippingAddress || 'N/A'}</p>
              </div>
              <div className="order-total">
                <strong>Total:</strong> ${order.totalAmount?.toFixed(2) || '0.00'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
