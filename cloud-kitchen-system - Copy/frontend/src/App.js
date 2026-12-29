import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Kitchens from './pages/Kitchens';
import KitchenDetail from './pages/KitchenDetail';
import CartPage from './pages/CartPage';
import Orders from './pages/Orders';
import OwnerDashboard from './pages/OwnerDashboard';
import CreateKitchen from './pages/CreateKitchen';

// Auth check function
const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

// Protected Route component
const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" />;
};

// Role-based Protected Route
const OwnerRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" />;
  
  // You might want to check the role from token or user context
  // For now, we'll just check if token exists
  return children;
};

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/kitchens" element={<Kitchens />} />
              <Route path="/kitchen/:id" element={<KitchenDetail />} />
              <Route 
                path="/cart" 
                element={
                  <ProtectedRoute>
                    <CartPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/orders" 
                element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/owner-dashboard" 
                element={
                  <OwnerRoute>
                    <OwnerDashboard />
                  </OwnerRoute>
                } 
              />
              <Route 
                path="/create-kitchen" 
                element={
                  <OwnerRoute>
                    <CreateKitchen />
                  </OwnerRoute>
                } 
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;