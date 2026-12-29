import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const KitchenCard = ({ kitchen }) => {
  const navigate = useNavigate();

  // Function to get random icon based on cuisine type
  const getCuisineIcon = (cuisine) => {
    if (cuisine?.toLowerCase().includes('south')) return '🥘';
    if (cuisine?.toLowerCase().includes('chinese')) return '🥡';
    if (cuisine?.toLowerCase().includes('italian')) return '🍕';
    if (cuisine?.toLowerCase().includes('north')) return '🍛';
    return '🍽️';
  };

  return (
    <Card 
      className="kitchen-card h-100 shadow-sm" 
      onClick={() => navigate(`/kitchen/${kitchen.id}`)}
    >
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <Card.Title>
            <span className="me-2">{getCuisineIcon(kitchen.cuisine_type)}</span>
            {kitchen.name}
          </Card.Title>
        </div>
        <Card.Subtitle className="mb-2 text-muted">
          <i className="fas fa-utensils me-2"></i>
          {kitchen.cuisine_type || 'Multi-Cuisine'}
        </Card.Subtitle>
        <Card.Text>
          <i className="fas fa-map-marker-alt me-2 text-danger"></i>
          {kitchen.address}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <Badge bg="warning" text="dark" className="px-3 py-2">
            <i className="fas fa-star me-1 text-warning"></i>
            {kitchen.rating || '4.5'} ★
          </Badge>
          <small className="text-muted">
            <i className="far fa-clock me-1"></i>
            {kitchen.opening_time?.substring(0,5)} - {kitchen.closing_time?.substring(0,5)}
          </small>
        </div>
      </Card.Body>
    </Card>
  );
};

export default KitchenCard;