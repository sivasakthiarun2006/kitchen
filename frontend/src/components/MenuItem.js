import React, { useState } from 'react';
import { Card, Button, Form, Row, Col } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

const MenuItem = ({ item, kitchenId, kitchenName }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(item, kitchenId, kitchenName);
    }
    setQuantity(1);
  };

  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Row>
          <Col md={8}>
            <Card.Title>{item.name}</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">
              <i className="fas fa-tag me-2"></i>
              {item.category}
            </Card.Subtitle>
            <Card.Text>{item.description}</Card.Text>
            <h5 className="price-tag">{item.price}</h5>
          </Col>
          <Col md={4} className="d-flex align-items-center justify-content-end">
            <Form.Control
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              style={{ width: '80px' }}
              className="me-2"
            />
            <Button variant="primary" onClick={handleAddToCart}>
              <i className="fas fa-cart-plus me-2"></i>
              Add
            </Button>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default MenuItem;