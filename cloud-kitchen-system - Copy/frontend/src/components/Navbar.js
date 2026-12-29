import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BNavbar, Nav, Container, Badge } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import axios from 'axios';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState('');
  const { cartCount } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const response = await axios.get('http://localhost:5000/api/auth/me', {
          headers: { 'x-auth-token': token }
        });
        setUser(response.data);
        setUserRole(response.data.role);
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('token');
        setIsLoggedIn(false);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUser(null);
    setUserRole('');
    navigate('/');
  };

  return (
    <BNavbar bg="dark" variant="dark" expand="lg">
      <Container>
        <BNavbar.Brand as={Link} to="/">
          <i className="fas fa-cloud me-2" style={{color: '#ffc107'}}></i>
          Cloud Kitchen Aggregator
        </BNavbar.Brand>
        <BNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/kitchens">Kitchens</Nav.Link>
            {isLoggedIn && (
              <>
                <Nav.Link as={Link} to="/orders">My Orders</Nav.Link>
                {userRole === 'kitchen_owner' && (
                  <Nav.Link as={Link} to="/owner-dashboard">
                    Dashboard
                  </Nav.Link>
                )}
              </>
            )}
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/cart" className="position-relative">
              <i className="fas fa-shopping-cart"></i>
              {cartCount > 0 && (
                <Badge 
                  bg="danger" 
                  className="position-absolute top-0 start-100 translate-middle rounded-pill"
                >
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>
            {isLoggedIn ? (
              <>
                <Nav.Link disabled>Welcome, {user?.name}</Nav.Link>
                <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </BNavbar.Collapse>
      </Container>
    </BNavbar>
  );
};

export default Navbar;