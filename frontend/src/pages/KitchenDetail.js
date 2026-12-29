import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Alert, Button } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import MenuItem from '../components/MenuItem';
import axios from 'axios';

const KitchenDetail = () => {
  const [kitchen, setKitchen] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { id } = useParams();

  useEffect(() => {
    fetchKitchenDetails();
  }, [id]);

  const fetchKitchenDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/kitchens/${id}`);
      setKitchen(response.data);
      setMenuItems(response.data.menuItems || []);
    } catch (error) {
      setError('Failed to load kitchen details');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Group menu items by category
  const groupedItems = menuItems.reduce((groups, item) => {
    const category = item.category || 'Other';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {});

  // Category icons mapping
  const categoryIcons = {
    'Thali': '🍛',
    'Breakfast': '🍳',
    'Main Course': '🍲',
    'Rice': '🍚',
    'Snacks': '🥟',
    'Dessert': '🍨',
    'Beverages': '🥤',
    'Other': '🍽️'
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
      <Alert variant="danger">
        <i className="fas fa-exclamation-triangle me-2"></i>
        {error}
      </Alert>
    </Container>
  );
  
  if (!kitchen) return (
    <Container className="my-5">
      <Alert variant="warning">
        <i className="fas fa-info-circle me-2"></i>
        Kitchen not found
      </Alert>
    </Container>
  );

  return (
    <Container className="my-4">
      {/* Kitchen Header */}
      <Card className="mb-4 shadow">
        <Card.Body>
          <Row>
            <Col>
              <h1 className="mb-3">{kitchen.name}</h1>
              <p className="lead">{kitchen.description}</p>
              
              <div className="mb-3">
                <Badge bg="warning" text="dark" className="me-2 px-3 py-2">
                  <i className="fas fa-star me-1"></i>
                  {kitchen.rating || '4.5'} ★
                </Badge>
                <Badge bg="info" className="me-2 px-3 py-2">
                  <i className="fas fa-utensils me-1"></i>
                  {kitchen.cuisine_type}
                </Badge>
                <Badge bg="secondary" className="px-3 py-2">
                  <i className="far fa-clock me-1"></i>
                  {kitchen.opening_time?.substring(0,5)} - {kitchen.closing_time?.substring(0,5)}
                </Badge>
              </div>

              <p>
                <i className="fas fa-map-marker-alt me-2 text-danger"></i>
                {kitchen.address}
              </p>
              <p>
                <i className="fas fa-phone me-2 text-success"></i>
                {kitchen.phone}
              </p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Menu */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="fas fa-book-open me-2 text-warning"></i>
          Menu
        </h2>
        <Button as={Link} to="/cart" variant="success">
          <i className="fas fa-shopping-cart me-2"></i>
          View Cart
        </Button>
      </div>
      
      {Object.keys(groupedItems).length === 0 ? (
        <Alert variant="info">
          <i className="fas fa-info-circle me-2"></i>
          No menu items available at the moment.
        </Alert>
      ) : (
        Object.entries(groupedItems).map(([category, items]) => (
          <div key={category} className="mb-4">
            <h3 className="mb-3">
              <span className="me-2">{categoryIcons[category] || '🍽️'}</span>
              {category}
            </h3>
            {items.map((item) => (
              <MenuItem 
                key={item.id} 
                item={item} 
                kitchenId={kitchen.id}
                kitchenName={kitchen.name}
              />
            ))}
          </div>
        ))
      )}
    </Container>
  );
};

export default KitchenDetail;