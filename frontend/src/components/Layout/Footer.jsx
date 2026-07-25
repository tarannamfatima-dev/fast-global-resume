import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { FileText, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <Container>
        <Row className="align-items-center">
          <Col md={4} className="text-center text-md-start mb-3 mb-md-0">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-2">
              <FileText size={24} className="text-primary" />
              <span className="fw-bold fs-5">Fast Global Resume</span>
            </div>
          </Col>

          <Col md={4} className="text-center mb-3 mb-md-0">
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Link to="/" className="text-white-50 text-decoration-none small">Home</Link>
              <Link to="/templates" className="text-white-50 text-decoration-none small">Templates</Link>
              <Link to="/pricing" className="text-white-50 text-decoration-none small">Pricing</Link>
              <Link to="/about" className="text-white-50 text-decoration-none small">About</Link>
              <Link to="/privacy" className="text-white-50 text-decoration-none small">Privacy</Link>
              <Link to="/terms" className="text-white-50 text-decoration-none small">Terms</Link>
            </div>
          </Col>

          <Col md={4} className="text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              {/* GitHub - Your Profile */}
              <a 
                href="https://github.com/tarannamfatima-dev" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white-50 hover:text-white transition"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              {/* LinkedIn - Your ACTUAL Profile */}
              <a 
                href="https://www.linkedin.com/in/tarannamfatima"  // ← YOUR ACTUAL URL
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white-50 hover:text-white transition"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="border-secondary my-3" />

        <div className="text-center text-white-50 small">
          &copy; {year} Fast Global Resume. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;