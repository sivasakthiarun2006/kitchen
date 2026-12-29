import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Badge } from 'react-bootstrap';
import KitchenCard from '../components/KitchenCard';
import axios from 'axios';

const Kitchens = () => {
  const [kitchens, setKitchens] = useState([]);
  const [filteredKitchens, setFilteredKitchens] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [cuisineFilter, setCuisineFilter] = useState('all');

  useEffect(() => {
    fetchKitchens();
  }, []);

  useEffect(() => {
    // Filter kitchens based on search term and cuisine
    let filtered = kitchens.filter(kitchen =>
      kitchen.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      kitchen.cuisine_type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      kitchen.address?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (cuisineFilter !== 'all') {
      filtered = filtered.filter(kitchen => 
        kitchen.cuisine_type?.toLowerCase().includes(cuisineFilter.toLowerCase())
      );
    }

    setFilteredKitchens(filtered);
  }, [searchTerm, cuisineFilter, kitchens]);

  const fetchKitchens = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/kitchens');
      setKitchens(response.data);
      setFilteredKitchens(response.data);
    } catch (error) {
      console.error('Error fetching kitchens:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get unique cuisine types
  const cuisineTypes = ['all', ...new Set(kitchens.map(k => k.cuisine_type).filter(Boolean))];

  return (
    <Container className="my-4">
      <h1 className="text-center mb-4">
        <i className="fas fa-utensils me-3 text-warning"></i>
        Our Kitchens
      </h1>
      
      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text className="bg-warning text-dark">
              <i className="fas fa-search"></i>
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search by kitchen name, cuisine, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={4}>
          <Form.Select 
            value={cuisineFilter} 
            onChange={(e) => setCuisineFilter(e.target.value)}
          >
            <option value="all">All Cuisines</option>
            {cuisineTypes.filter(c => c !== 'all').map((cuisine, index) => (
              <option key={index} value={cuisine}>{cuisine}</option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : filteredKitchens.length === 0 ? (
        <div className="text-center">
          <i className="fas fa-sad-tear fa-4x text-muted mb-3"></i>
          <p className="lead">No kitchens found. Try adjusting your search.</p>
        </div>
      ) : (
        <Row>
          {filteredKitchens.map((kitchen) => (
            <Col key={kitchen.id} md={4} className="mb-4">
              <KitchenCard kitchen={kitchen} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Kitchens;