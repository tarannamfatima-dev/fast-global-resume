import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { ArrowRight, Sparkles, FileText, Star } from 'lucide-react';

const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="min-vh-100 d-flex align-items-center bg-light">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              {/* Badge */}
              <div className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-4">
                <Sparkles className="me-2" size={16} />
                Trusted by 100,000+ job seekers
              </div>

              {/* Heading */}
              <h1 className="display-2 fw-bold mb-4">
                <span className="text-primary">Launch</span> your career
                <br />
                <span className="text-dark">Build your professional story in minutes</span>
              </h1>

              {/* Subtitle */}
              <p className="lead text-muted mb-4 fs-4">
                Create a stunning resume that stands out. Get hired faster with our modern,
                ATS-friendly templates.
              </p>

              {/* ONLY TWO BUTTONS - Create Resume & View Templates */}
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link to="/signup">
                  <Button variant="primary" size="lg" className="px-5 py-3">
                    Create Resume Free <ArrowRight className="ms-2" size={20} />
                  </Button>
                </Link>
                <Link to="/templates">
                  <Button variant="outline-secondary" size="lg" className="px-5 py-3">
                    View Templates
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="d-flex justify-content-center gap-5 mt-5">
                <div>
                  <div className="h2 fw-bold text-primary">39%</div>
                  <div className="text-muted small">More interviews</div>
                </div>
                <div>
                  <div className="h2 fw-bold text-primary">70+</div>
                  <div className="text-muted small">Templates</div>
                </div>
                <div>
                  <div className="h2 fw-bold text-primary">4.9/5</div>
                  <div className="text-muted small">User rating</div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FEATURES SECTION */}
      <Container className="py-5">
        <h2 className="text-center display-5 fw-bold mb-5">
          Why <span className="text-primary">Fast Global Resume</span>?
        </h2>
        <Row className="g-4">
          {[
            { 
              icon: <FileText size={40} className="text-primary" />, 
              title: 'Professional Templates', 
              desc: 'Choose from 70+ recruiter-approved, ATS-friendly templates.' 
            },
            { 
              icon: <Sparkles size={40} className="text-primary" />, 
              title: 'AI-Powered Content', 
              desc: 'Get smart suggestions to highlight your skills and experience.' 
            },
            { 
              icon: <Star size={40} className="text-primary" />, 
              title: 'ATS-Friendly Format', 
              desc: 'Pass applicant tracking systems with optimized resume formats.' 
            },
          ].map((f, i) => (
            <Col md={4} key={i}>
              <Card className="h-100 text-center p-4 shadow-sm border-0">
                <div className="mb-3">{f.icon}</div>
                <Card.Title className="fw-bold">{f.title}</Card.Title>
                <Card.Text className="text-muted">{f.desc}</Card.Text>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* CTA SECTION */}
      <section className="bg-primary text-white py-5">
        <Container className="text-center py-5">
          <h2 className="display-4 fw-bold mb-3">Ready to Build Your Resume?</h2>
          <p className="lead mb-4 opacity-75">
            Join 100,000+ professionals who landed their dream jobs.
          </p>
          <Link to="/signup">
            <Button variant="light" size="lg" className="px-5 py-3 fw-bold">
              Create Resume Free <ArrowRight className="ms-2" size={20} />
            </Button>
          </Link>
        </Container>
      </section>
    </>
  );
};

export default Home;