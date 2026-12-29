import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [featuredKitchens, setFeaturedKitchens] = useState([]);

  useEffect(() => {
    fetchFeaturedKitchens();
  }, []);

  const fetchFeaturedKitchens = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/kitchens');
      // Get first 3 kitchens as featured
      setFeaturedKitchens(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching kitchens:', error);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold">Cloud Kitchen Aggregator</h1>
              <p className="lead">
                Discover the authentic taste of India with our kitchens.<br></br> 
                From traditional Tamil dishes to North Indian delicacies, all made with love.
              </p>
              <div className="mt-4">
                <Button as={Link} to="/kitchens" variant="light" size="lg" className="me-3">
                  <i className="fas fa-utensils me-2"></i>
                  Explore Our Kitchens
                </Button>
              </div>
              <div className="mt-4">
                <span className="badge bg-warning text-dark me-2 p-2">Traditional Recipes</span>
              </div>
            </Col>
            <Col md={6}>
              <img 
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600" 
                alt="Indian Meals" 
                className="img-fluid rounded-3 shadow"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <Container className="my-5">
        <h2 className="text-center mb-4">Why Choose Cloud Kitchen Aggregator?</h2>
        <Row>
          <Col md={4}>
            <Card className="text-center border-0 shadow-sm h-100">
              <Card.Body>
                <i className="fas fa-leaf fa-3x text-success mb-3"></i>
                <Card.Title>100% Vegetarian</Card.Title>
                <Card.Text>
                  All our partner kitchens serve pure vegetarian food. No eggs, no meat, guaranteed.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center border-0 shadow-sm h-100">
              <Card.Body>
                <i className="fas fa-utensils fa-3x text-warning mb-3"></i>
                <Card.Title>Traditional Recipes</Card.Title>
                <Card.Text>
                  Authentic recipes passed down through generations, prepared with traditional methods.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center border-0 shadow-sm h-100">
              <Card.Body>
                <i className="fas fa-truck fa-3x text-primary mb-3"></i>
                <Card.Title>Hygienic Delivery</Card.Title>
                <Card.Text>
                  Freshly prepared food delivered hot to your doorstep with utmost hygiene.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Featured Kitchens */}
      <Container className="my-5">
        <h2 className="text-center mb-4">Our Featured Kitchens</h2>
        <Row>
          {featuredKitchens.map((kitchen) => (
            <Col key={kitchen.id} md={4}>
              <Card className="kitchen-card mb-4 shadow">
                <Card.Body>
                  <Card.Title>{kitchen.name}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    {kitchen.cuisine_type}
                  </Card.Subtitle>
                  <Card.Text>
                    <i className="fas fa-map-marker-alt me-2 text-danger"></i>
                    {kitchen.address}
                  </Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <Button 
                      as={Link} 
                      to={`/kitchen/${kitchen.id}`} 
                      variant="outline-warning"
                    >
                      View Menu <i className="fas fa-arrow-right ms-2"></i>
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Special Offers */}
      <Container className="my-5">
        <Card className="bg-warning text-dark">
          <Card.Body className="p-5">
            <Row className="align-items-center">
              <Col md={8}>
                <h2 className="mb-3">Special Meal Offers!</h2>
                <p className="lead mb-0">
                  Order any meal and get free dessert. Use code: MEAL50
                </p>
              </Col>
              <Col md={4} className="text-end">
                <Button as={Link} to="/kitchens" variant="dark" size="lg">
                  Order Now
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
};

export default Home;