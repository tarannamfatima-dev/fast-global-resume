import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { FileText, LogOut, User, Crown, Briefcase } from 'lucide-react';

const AppNavbar = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const isPremium = profile?.subscription_tier === 'premium' && 
                    new Date(profile?.subscription_expires_at) > new Date();

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm border-bottom" fixed="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <FileText className="text-primary" size={28} />
          <span className="fw-bold text-dark">Fast Global Resume</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />

        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-2">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/templates">Templates</Nav.Link>
            <Nav.Link as={Link} to="/pricing">Pricing</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>

            {/* ✅ Jobs Link */}
            <Nav.Link as={Link} to="/jobs" className="d-flex align-items-center gap-1">
              <Briefcase size={16} /> Jobs
            </Nav.Link>

            {user ? (
              <>
                {isPremium && (
                  <Badge bg="warning" className="d-flex align-items-center gap-1 ms-2">
                    <Crown size={12} /> Premium
                  </Badge>
                )}
                <Nav.Link as={Link} to="/dashboard" className="d-flex align-items-center gap-1">
                  <User size={16} /> Dashboard
                </Nav.Link>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={signOut}
                  className="d-flex align-items-center gap-1"
                >
                  <LogOut size={16} /> Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Sign In</Nav.Link>
                <Button
                  as={Link}
                  to="/signup"
                  variant="primary"
                  size="sm"
                >
                  Sign Up
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;