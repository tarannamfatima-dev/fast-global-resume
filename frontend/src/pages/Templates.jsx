import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { industries, templateStyles, getIndustryById } from '../utils/industries';
import { Search, Sparkles, ArrowRight, Eye } from 'lucide-react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';

const Templates = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search);
  const industryParam = query.get('industry');

  const [selectedIndustry, setSelectedIndustry] = useState(industryParam || '');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredTemplate, setHoveredTemplate] = useState(null);

  // Filter industries
  const filteredIndustries = industries.filter(industry =>
    industry.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedIndustry ? industry.id === selectedIndustry : true)
  );

  useEffect(() => {
    if (industryParam) {
      setSelectedIndustry(industryParam);
    }
  }, [industryParam]);

  // Handle "Use Template" - navigates to builder with industry
  const handleUseTemplate = (industryId) => {
    console.log('Navigating to builder with industry:', industryId);
    navigate(`/builder?industry=${industryId}`);
  };

  return (
    <div className="py-5" style={{ paddingTop: '80px' }}>
      <Container>
        {/* Header */}
        <div className="text-center mb-5">
          <div className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
            <Sparkles className="me-2" size={16} />
            Professional Templates
          </div>
          <h1 className="display-4 fw-bold mb-3">
            Resume templates that get you <span className="text-primary">noticed</span>
          </h1>
          <p className="lead text-muted max-w-2xl mx-auto">
            Choose from 70+ professionally designed, ATS-friendly templates tailored to your industry.
          </p>
        </div>

        {/* Search and Filter */}
        <Row className="mb-4">
          <Col md={8} className="mx-auto">
            <div className="d-flex gap-3">
              <div className="flex-grow-1 position-relative">
                <Search className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" size={20} />
                <Form.Control
                  type="text"
                  placeholder="Search industries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="ps-5 py-2"
                />
              </div>
              <div>
                <Form.Select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="py-2"
                  style={{ minWidth: '150px' }}
                >
                  <option value="">All Industries</option>
                  {industries.map(ind => (
                    <option key={ind.id} value={ind.id}>
                      {ind.icon} {ind.name}
                    </option>
                  ))}
                </Form.Select>
              </div>
            </div>
          </Col>
        </Row>

        {/* Template Grid */}
        <Row className="g-4">
          {filteredIndustries.length > 0 ? (
            filteredIndustries.map((industry) => (
              <Col md={6} lg={4} key={industry.id}>
                <Card 
                  className="h-100 shadow-sm hover-shadow transition border-0"
                  onMouseEnter={() => setHoveredTemplate(industry.id)}
                  onMouseLeave={() => setHoveredTemplate(null)}
                >
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-start gap-3">
                      <div className="display-4">{industry.icon}</div>
                      <div className="flex-grow-1">
                        <h5 className="fw-bold mb-1">{industry.name}</h5>
                        <p className="text-muted small mb-2">
                          {industry.templates.length} template{industry.templates.length > 1 ? 's' : ''} available
                        </p>
                        <div className="d-flex flex-wrap gap-1 mb-3">
                          {industry.templates.slice(0, 3).map(style => (
                            <span key={style} className="badge bg-light text-dark">
                              {templateStyles[style]?.name || style}
                            </span>
                          ))}
                          {industry.templates.length > 3 && (
                            <span className="badge bg-light text-dark">+{industry.templates.length - 3}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card.Body>
                  <Card.Footer className="bg-transparent border-0 pb-3 px-4">
                    <Button 
                      variant="primary" 
                      className="w-100"
                      onClick={() => handleUseTemplate(industry.id)}
                    >
                      Use Template <ArrowRight size={16} className="ms-1" />
                    </Button>
                  </Card.Footer>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <div className="text-center py-5">
                <p className="text-muted">No templates found for your criteria.</p>
                <Button variant="outline-primary" onClick={() => { setSearchTerm(''); setSelectedIndustry(''); }}>
                  Clear Filters
                </Button>
              </div>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  );
};

export default Templates;