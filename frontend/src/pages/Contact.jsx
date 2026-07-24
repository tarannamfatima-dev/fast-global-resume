import React from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="py-4" style={{ paddingTop: '80px' }}>
      <Container>
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold">Contact Us</h1>
          <p className="text-muted">We'd love to hear from you. Reach out and we'll respond shortly.</p>
        </div>

        <Row className="g-4">
          {/* Left: Contact Info & Map */}
          <Col lg={5}>
            <div className="d-flex flex-column gap-4">
              <h2 className="h4 fw-bold">Get in touch</h2>
              <p className="text-muted">Have a question about your resume? Our team is here to help.</p>

              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-2 text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="fw-semibold">Email</div>
                    <div className="text-muted small">support@fastglobalresume.com</div>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-2 text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="fw-semibold">Phone</div>
                    <div className="text-muted small">+91 9935921436</div>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-2 text-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="fw-semibold">Office</div>
                    <div className="text-muted small">165/126, Opp, Mahila College, Aminabad, Lucknow 226018, U.P. India</div>
                  </div>
                </div>
              </div>

              {/* ✅ MAP IFRAME - Replace src with your location */}
              <div className="rounded-xl overflow-hidden border border-secondary-subtle">

                <iframe width="425" height="350" 
                src="https://www.openstreetmap.org/export/embed.html?bbox=80.91486454010011%2C26.846463027347852%2C80.92591524124147%2C26.851210878330466&amp;layer=mapnik" 
                width="425" height="350" 
                style="border: 1px solid black"></iframe><br/>
                <small><a href="https://www.openstreetmap.org/?#map=17/26.848837/80.920390&amp;layers=N">View Larger Map</a>
                </small>
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                />
              </div>
            </div>
          </Col>

          {/* Right: Contact Form */}
          <Col lg={7}>
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4">
                <h3 className="fw-bold mb-3">Send us a message</h3>
                <p className="text-muted small">Fill out the form and we'll get back to you.</p>

                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control type="text" placeholder="John Doe" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control type="email" placeholder="john@example.com" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control type="text" placeholder="How can we help?" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Message</Form.Label>
                    <Form.Control as="textarea" rows={4} placeholder="Write your message here..." />
                  </Form.Group>

                  <Button variant="primary" className="w-100 d-flex align-items-center justify-content-center gap-2">
                    <Send size={18} /> Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;