import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { industries, templateStyles } from '../utils/industries';
import { Search, Sparkles, ArrowRight, Eye } from 'lucide-react';
import { Container, Row, Col, Card, Button, Form, Badge, Modal } from 'react-bootstrap';

const Templates = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search);
  const industryParam = query.get('industry');

  const [selectedIndustry, setSelectedIndustry] = useState(industryParam || '');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredTemplate, setHoveredTemplate] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Fix: Set loading to false after component mounts
  useEffect(() => {
    setLoading(false);
  }, []);

  // Filter industries
  const filteredIndustries = industries.filter(industry =>
    industry.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedIndustry ? industry.id === selectedIndustry : true)
  );

  const handleUseTemplate = (industryId) => {
    navigate(`/builder?industry=${industryId}`);
  };

  const handlePreview = (industry) => {
    setSelectedTemplate(industry);
    setShowPreview(true);
  };

  // ✅ If still loading, show spinner (but should be false)
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh', paddingTop: '80px' }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Loading templates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4" style={{ paddingTop: '80px' }}>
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
            Choose from {industries.length}+ professionally designed, ATS-friendly templates.
          </p>
        </div>

        {/* Search & Filter */}
        <Row className="mb-4">
          <Col md={8} className="mx-auto">
            <div className="d-flex flex-wrap gap-3">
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
                  {industries.slice(0, 20).map(ind => (
                    <option key={ind.id} value={ind.id}>
                      {ind.icon} {ind.name}
                    </option>
                  ))}
                </Form.Select>
              </div>
              <div className="d-flex gap-1">
                <Button 
                  variant={viewMode === 'grid' ? 'primary' : 'outline-secondary'} 
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  ⊞
                </Button>
                <Button 
                  variant={viewMode === 'list' ? 'primary' : 'outline-secondary'} 
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  ☰
                </Button>
              </div>
            </div>
            <div className="mt-2 text-muted small">
              Showing {filteredIndustries.length} of {industries.length} industries
            </div>
          </Col>
        </Row>

        {/* Template Grid */}
        {filteredIndustries.length > 0 ? (
          <Row className="g-4">
            {filteredIndustries.map((industry) => (
              <Col md={6} lg={4} key={industry.id}>
                <Card 
                  className={`h-100 shadow-sm hover-shadow transition border-0 ${hoveredTemplate === industry.id ? 'border-primary' : ''}`}
                  onMouseEnter={() => setHoveredTemplate(industry.id)}
                  onMouseLeave={() => setHoveredTemplate(null)}
                >
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="display-4">{industry.icon}</div>
                    </div>

                    <h5 className="fw-bold mb-1">{industry.name}</h5>
                    <p className="text-muted small mb-2">
                      {industry.templates.length} template{industry.templates.length > 1 ? 's' : ''} available
                    </p>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {industry.templates.slice(0, 4).map(style => (
                        <span key={style} className="badge bg-light text-dark">
                          {templateStyles[style]?.name || style}
                        </span>
                      ))}
                      {industry.templates.length > 4 && (
                        <span className="badge bg-light text-dark">+{industry.templates.length - 4}</span>
                      )}
                    </div>

                    <div className="d-flex gap-2">
                      <Button 
                        variant="primary" 
                        className="flex-grow-1 d-flex align-items-center justify-content-center gap-1"
                        onClick={() => handleUseTemplate(industry.id)}
                      >
                        Use Template <ArrowRight size={16} />
                      </Button>
                      <Button 
                        variant="outline-secondary"
                        onClick={() => handlePreview(industry)}
                      >
                        <Eye size={16} />
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <div className="text-center py-5">
            <p className="text-muted">No templates found for your criteria.</p>
            <Button variant="outline-primary" onClick={() => { setSearchTerm(''); setSelectedIndustry(''); }}>
              Clear Filters
            </Button>
          </div>
        )}

        {/* Preview Modal */}
        <Modal show={showPreview} onHide={() => setShowPreview(false)} size="lg" centered>
          <Modal.Header closeButton>
            <Modal.Title>
              {selectedTemplate?.icon} {selectedTemplate?.name}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="text-center p-4 bg-light rounded">
              <div className="display-1 mb-3">{selectedTemplate?.icon}</div>
              <h4>{selectedTemplate?.name}</h4>
              <p className="text-muted">
                {selectedTemplate?.templates?.length || 0} templates available
              </p>
              <Button 
                variant="primary" 
                className="mt-3"
                onClick={() => {
                  if (selectedTemplate) {
                    handleUseTemplate(selectedTemplate.id);
                    setShowPreview(false);
                  }}
                }
              >
                Use This Template <ArrowRight size={16} className="ms-1" />
              </Button>
            </div>
          </Modal.Body>
        </Modal>
      </Container>
    </div>
  );
};

export default Templates;