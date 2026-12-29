import React, { useState, useEffect } from 'react';
import { Container, Card, Badge, Row, Col, Alert, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/orders/myorders', {
        headers: { 'x-auth-token': token }
      });
      setOrders(response.data);
    } catch (err) {
      setError('Failed to load orders');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      'pending': 'warning',
      'confirmed': 'info',
      'preparing': 'primary',
      'ready': 'success',
      'delivered': 'success',
      'cancelled': 'danger'
    };
    const statusIcons = {
      'pending': '⏳',
      'confirmed': '✅',
      'preparing': '👨‍🍳',
      'ready': '🍛',
      'delivered': '🚚',
      'cancelled': '❌'
    };
    return (
      <Badge bg={statusColors[status] || 'secondary'} className="px-3 py-2">
        <span className="me-1">{statusIcons[status]}</span>
        {status.toUpperCase()}
      </Badge>
    );
  };

  const getPaymentBadge = (status) => {
    const colors = {
      'pending': 'warning',
      'completed': 'success',
      'failed': 'danger'
    };
    const icons = {
      'pending': '⏳',
      'completed': '💰',
      'failed': '❌'
    };
    return (
      <Badge bg={colors[status] || 'secondary'} className="px-3 py-2">
        <span className="me-1">{icons[status]}</span>
        {status.toUpperCase()}
      </Badge>
    );
  };

  if (loading) return (
    <Container className="my-5 text-center">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </Container>
  );
  
  if (error) return (
    <Container className="my-5">
      <Alert variant="danger">{error}</Alert>
    </Container>
  );

  return (
    <Container className="my-4">
      <h1 className="mb-4">
        <i className="fas fa-clipboard-list me-3 text-success"></i>
        My Orders
      </h1>

      {orders.length === 0 ? (
        <Card className="text-center p-5 shadow">
          <i className="fas fa-shopping-bag fa-5x text-muted mb-4"></i>
          <h3>No Orders Yet</h3>
          <p className="lead mb-4">You haven't placed any orders with us yet.</p>
          <Button as={Link} to="/kitchens" variant="primary" size="lg">
            <i className="fas fa-utensils me-2"></i>
            Browse Kitchens
          </Button>
        </Card>
      ) : (
        orders.map((order) => (
          <Card key={order.id} className="mb-3 shadow">
            <Card.Body>
              <Row>
                <Col md={3}>
                  <strong>Order #{order.id}</strong>
                  <p className="text-muted mb-0">
                    <i className="far fa-calendar me-1"></i>
                    {new Date(order.order_date).toLocaleDateString('en-IN')}
                  </p>
                  <small>
                    <i className="far fa-clock me-1"></i>
                    {new Date(order.order_date).toLocaleTimeString('en-IN')}
                  </small>
                </Col>
                <Col md={3}>
                  <strong>
                    <i className="fas fa-store me-2 text-warning"></i>
                    Kitchen:
                  </strong>
                  <p className="mb-0">{order.kitchen_name}</p>
                </Col>
                <Col md={2}>
                  <strong>Status:</strong>
                  <p>{getStatusBadge(order.status)}</p>
                </Col>
                <Col md={2}>
                  <strong>Payment:</strong>
                  <p>{getPaymentBadge(order.payment_status)}</p>
                </Col>
                <Col md={2}>
                  <strong>Total:</strong>
                  <p className="h5 price-tag">₹{order.total_amount}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        ))
      )}
    </Container>
  );
};

export default Orders;