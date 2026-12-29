import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <Container>
        <Row>
          <Col md={4}>
            <h5>
              <i className="fas fa-cloud me-2" style={{color: '#ffc107'}}></i>
              Cloud Kitchen Aggregator
            </h5>
            <p>Order food from the best cloud kitchens in town. Fresh, fast, and delicious!</p>
          </Col>
          <Col md={4}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/kitchens" className="text-light text-decoration-none">Kitchens</a></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Contact Info</h5>
            <p><i className="fas fa-phone me-2"></i> +91 98765 43210</p>
            <p><i className="fas fa-envelope me-2"></i> info@cloudkitchen.com</p>
            <p><i className="fas fa-map-marker-alt me-2"></i> 123 Kinathukadavu, Coimbatore</p>
            <p><i className="far fa-clock me-2"></i> Open: 24/7</p>
          </Col>
        </Row>
        <hr />
        <p className="text-center mb-0">
          &copy; {new Date().getFullYear()} Cloud Kitchen Aggregator System. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;