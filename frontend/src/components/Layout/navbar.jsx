import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { FileText, LogOut, User, Crown } from 'lucide-react';

const AppNavbar = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const isPremium = profile?.subscription_tier === 'premium' && 
                    new Date(profile?.subscription_expires_at) > new Date();

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm border-bottom" fixed="top">
      <Container fluid>
        {/* Brand/Logo - Left */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <FileText className="text-primary" size={28} />
          <span className="fw-bold text-dark fs-5">Fast Global Resume</span>
        </Navbar.Brand>

        {/* Mobile Toggle Button */}
        <Navbar.Toggle aria-controls="main-navbar" />

        {/* Navbar Links - Centered */}
        <Navbar.Collapse id="main-navbar" className="justify-content-center">
          <Nav className="align-items-center gap-3">
            <Nav.Link as={Link} to="/" className="fw-medium">Home</Nav.Link>
            <Nav.Link as={Link} to="/templates" className="fw-medium">Templates</Nav.Link>
            <Nav.Link as={Link} to="/pricing" className="fw-medium">Pricing</Nav.Link>
            <Nav.Link as={Link} to="/about" className="fw-medium">About</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="fw-medium">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>

        {/* Auth Buttons - Right */}
        <div className="d-flex align-items-center gap-2">
          {user ? (
            <>
              {isPremium && (
                <Badge bg="warning" text="dark" className="d-flex align-items-center gap-1">
                  <Crown size={14} /> Premium
                </Badge>
              )}
              <Nav.Link as={Link} to="/dashboard" className="d-flex align-items-center gap-1">
                <User size={18} /> Dashboard
              </Nav.Link>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => {
                  signOut();
                  navigate('/');
                }}
              >
                <LogOut size={16} /> Logout
              </Button>
            </>
          ) : (
            <>
              <Nav.Link as={Link} to="/login" className="fw-medium">Sign In</Nav.Link>
              <Button as={Link} to="/signup" variant="primary" size="sm" className="px-4 fw-medium">
                Sign Up
              </Button>
            </>
          )}
        </div>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;