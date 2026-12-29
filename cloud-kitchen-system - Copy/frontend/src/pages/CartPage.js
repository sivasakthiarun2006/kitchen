import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Form, Alert } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CartPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!deliveryAddress) {
      setError('Please enter delivery address');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const token = localStorage.getItem('token');
      
      // Group items by kitchen
      const ordersByKitchen = cartItems.reduce((acc, item) => {
        const kitchenId = item.kitchenId;
        if (!acc[kitchenId]) {
          acc[kitchenId] = {
            kitchenId,
            items: [],
            total: 0
          };
        }
        acc[kitchenId].items.push({
          menu_item_id: item.id,
          quantity: item.quantity,
          price: item.price
        });
        acc[kitchenId].total += item.price * item.quantity;
        return acc;
      }, {});

      // Create separate order for each kitchen
      for (const kitchenId in ordersByKitchen) {
        const orderData = {
          kitchen_id: parseInt(kitchenId),
          items: ordersByKitchen[kitchenId].items,
          total_amount: ordersByKitchen[kitchenId].total,
          delivery_address: deliveryAddress,
          payment_method: paymentMethod
        };

        await axios.post('http://localhost:5000/api/orders', orderData, {
          headers: { 'x-auth-token': token }
        });
      }

      setSuccess('Order placed successfully! Thank you for ordering with Cloud Kitchen Aggregator.');
      clearCart();
      
      // Redirect to orders page after 2 seconds
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <Container className="my-5 text-center">
        <i className="fas fa-shopping-basket fa-5x text-muted mb-4"></i>
        <h2>Your Cart is Empty</h2>
        <p className="lead mb-4">Looks like you haven't added any items to your cart.</p>
        <Button variant="primary" size="lg" onClick={() => navigate('/kitchens')}>
          <i className="fas fa-utensils me-2"></i>
          Browse Kitchens
        </Button>
      </Container>
    );
  }

  // Calculate delivery fee (₹30 for orders under ₹300, free above)
  const deliveryFee = cartTotal < 300 ? 30 : 0;
  const grandTotal = cartTotal + deliveryFee;

  return (
    <Container className="my-4">
      <h1 className="mb-4">
        <i className="fas fa-shopping-cart me-3 text-success"></i>
        Checkout
      </h1>
      
      <Row>
        <Col md={8}>
          <Card className="mb-4 shadow">
            <Card.Body>
              <Card.Title>
                <i className="fas fa-list me-2 text-warning"></i>
                Order Items
              </Card.Title>
              <ListGroup variant="flush">
                {cartItems.map((item) => (
                  <ListGroup.Item key={item.id}>
                    <Row>
                      <Col>
                        <h6>{item.name}</h6>
                        <small className="text-muted">
                          <i className="fas fa-store me-1"></i>
                          Kitchen: {item.kitchenName}
                        </small>
                      </Col>
                      <Col xs={2}>
                        <span className="badge bg-secondary">
                          x{item.quantity}
                        </span>
                      </Col>
                      <Col xs={3} className="text-end">
                        <span className="price-tag">{(item.price * item.quantity).toFixed(2)}</span>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>

          <Card className="mb-4 shadow">
            <Card.Body>
              <Card.Title>
                <i className="fas fa-map-marker-alt me-2 text-danger"></i>
                Delivery Details
              </Card.Title>
              <Form.Group className="mb-3">
                <Form.Label>Delivery Address</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Enter your complete address with pincode"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Payment Method</Form.Label>
                <Form.Select 
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="cash">Cash on Delivery</option>
                  <option value="card">Credit/Debit Card</option>
                  <option value="online">UPI / Net Banking</option>
                </Form.Select>
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow sticky-top" style={{ top: '20px' }}>
            <Card.Body>
              <Card.Title>
                <i className="fas fa-file-invoice me-2 text-success"></i>
                Order Summary
              </Card.Title>
              <hr />
              
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span className="price-tag">{cartTotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Delivery Fee:</span>
                <span className="price-tag">
                  {deliveryFee === 0 ? (
                    <span className="text-success">FREE</span>
                  ) : (
                    `${deliveryFee}.00`
                  )}
                </span>
              </div>
              {cartTotal < 300 && (
                <div className="alert alert-info py-2 small">
                  <i className="fas fa-info-circle me-2"></i>
                  Add {(300 - cartTotal).toFixed(2)} more for free delivery
                </div>
              )}
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong className="price-tag fs-4">{grandTotal.toFixed(2)}</strong>
              </div>

              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}

              <Button
                variant="success"
                className="w-100 py-3"
                onClick={handlePlaceOrder}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Placing Order...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check-circle me-2"></i>
                    Place Order • ₹{grandTotal.toFixed(2)}
                  </>
                )}
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CartPage;