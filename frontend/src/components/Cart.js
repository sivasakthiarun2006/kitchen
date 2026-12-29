import React from 'react';
import { Offcanvas, ListGroup, Button, Row, Col, Form } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = ({ show, handleClose }) => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    handleClose();
    navigate('/cart');
  };

  return (
    <Offcanvas show={show} onHide={handleClose} placement="end">
      <Offcanvas.Header closeButton className="bg-primary text-white">
        <Offcanvas.Title>
          <i className="fas fa-shopping-cart me-2"></i>
          Your Cart ({cartItems.length} items)
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        {cartItems.length === 0 ? (
          <div className="text-center mt-5">
            <i className="fas fa-shopping-basket fa-4x text-muted mb-3"></i>
            <p className="text-muted">Your cart is empty</p>
            <Button variant="primary" onClick={handleClose}>
              Browse Kitchens
            </Button>
          </div>
        ) : (
          <>
            <ListGroup variant="flush">
              {cartItems.map((item) => (
                <ListGroup.Item key={item.id}>
                  <Row>
                    <Col xs={8}>
                      <h6>{item.name}</h6>
                      <small className="text-muted">₹{item.price} each</small>
                      <div className="mt-2">
                        <Form.Control
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                          style={{ width: '70px', display: 'inline-block' }}
                          size="sm"
                        />
                      </div>
                    </Col>
                    <Col xs={4} className="text-end">
                      <p className="mb-1 price-tag">₹{(item.price * item.quantity).toFixed(2)}</p>
                      <Button 
                        variant="link" 
                        className="text-danger p-0"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <i className="fas fa-trash"></i>
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
            <hr />
            <h5 className="text-end price-tag">Total: ₹{cartTotal.toFixed(2)}</h5>
            <Button 
              variant="success" 
              className="w-100 mt-3"
              onClick={handleCheckout}
            >
              <i className="fas fa-check-circle me-2"></i>
              Proceed to Checkout
            </Button>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default Cart;