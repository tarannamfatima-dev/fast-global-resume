import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, Modal } from 'react-bootstrap';
import { useJobTracker } from '../contexts/JobTrackerContext';
import { Briefcase, Plus, Trash2, Building, MapPin } from 'lucide-react';

const JobTracker = () => {
  const { 
    applications, 
    STATUSES, 
    addApplication, 
    updateStatus, 
    deleteApplication,
    getStatusColor,
    loading 
  } = useJobTracker();
  
  const [showModal, setShowModal] = useState(false);
  const [newApp, setNewApp] = useState({
    company: '',
    position: '',
    location: '',
    status: 'saved',
    link: '',
    notes: ''
  });

  const handleAdd = async () => {
    if (!newApp.company || !newApp.position) return;
    try {
      await addApplication(newApp);
      setShowModal(false);
      setNewApp({ company: '', position: '', location: '', status: 'saved', link: '', notes: '' });
    } catch (error) {
      console.error('Error adding application:', error);
    }
  };

  // Get status label
  const getStatusLabel = (status) => {
    const found = STATUSES.find(s => s.value === status);
    return found?.label || status;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh', paddingTop: '80px' }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Loading your applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4" style={{ paddingTop: '80px' }}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div className="d-flex align-items-center gap-3">
            <Briefcase size={32} className="text-primary" />
            <h1 className="display-6 fw-bold">Job Tracker</h1>
          </div>
          <Button onClick={() => setShowModal(true)} className="d-flex align-items-center gap-2">
            <Plus size={18} /> Add Application
          </Button>
        </div>

        {/* Statistics */}
        <Row className="g-3 mb-4">
          {STATUSES.map(({ value, label, color }) => (
            <Col key={value} xs={6} md="auto">
              <div className="border rounded p-2 px-3 text-center bg-light">
                <div className="fw-bold">{applications.filter(a => a.status === value).length}</div>
                <small className={`text-${color}`}>{label}</small>
              </div>
            </Col>
          ))}
        </Row>

        {/* Applications List */}
        <Row className="g-3">
          {applications.length === 0 ? (
            <Col>
              <div className="text-center py-5 bg-light rounded-3">
                <Briefcase size={48} className="text-muted opacity-25 mb-3" />
                <p className="text-muted">No applications yet. Start tracking your job search!</p>
                <Button variant="primary" onClick={() => setShowModal(true)}>
                  Add Your First Application
                </Button>
              </div>
            </Col>
          ) : (
            applications.map(app => (
              <Col md={6} lg={4} key={app.id}>
                <Card className="shadow-sm border-0 h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h6 className="fw-bold">{app.position}</h6>
                        <div className="d-flex align-items-center gap-1 text-muted small">
                          <Building size={14} /> {app.company}
                        </div>
                        {app.location && (
                          <div className="d-flex align-items-center gap-1 text-muted small">
                            <MapPin size={14} /> {app.location}
                          </div>
                        )}
                      </div>
                      <Badge bg={getStatusColor(app.status)} className="text-uppercase" style={{ fontSize: '10px' }}>
                        {getStatusLabel(app.status)}
                      </Badge>
                    </div>

                    {app.link && (
                      <a href={app.link} target="_blank" rel="noopener noreferrer" className="text-primary small">
                        View Job →
                      </a>
                    )}

                    {app.notes && (
                      <p className="text-muted small mt-2 mb-0">{app.notes}</p>
                    )}

                    <div className="mt-3 d-flex gap-1 flex-wrap">
                      {STATUSES.map(({ value, label }) => (
                        <Button
                          key={value}
                          size="sm"
                          variant={app.status === value ? 'primary' : 'outline-secondary'}
                          onClick={() => updateStatus(app.id, value)}
                          className="btn-sm"
                        >
                          {label}
                        </Button>
                      ))}
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => deleteApplication(app.id)}
                        className="ms-auto"
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
        </Row>

        {/* Add Modal */}
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Add Application</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Company *</Form.Label>
              <Form.Control
                value={newApp.company}
                onChange={(e) => setNewApp({ ...newApp, company: e.target.value })}
                placeholder="Company name"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Position *</Form.Label>
              <Form.Control
                value={newApp.position}
                onChange={(e) => setNewApp({ ...newApp, position: e.target.value })}
                placeholder="Job title"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                value={newApp.location}
                onChange={(e) => setNewApp({ ...newApp, location: e.target.value })}
                placeholder="Remote, City, etc."
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={newApp.status}
                onChange={(e) => setNewApp({ ...newApp, status: e.target.value })}
              >
                {STATUSES.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Job Link</Form.Label>
              <Form.Control
                value={newApp.link}
                onChange={(e) => setNewApp({ ...newApp, link: e.target.value })}
                placeholder="https://..."
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={newApp.notes}
                onChange={(e) => setNewApp({ ...newApp, notes: e.target.value })}
                placeholder="Add notes..."
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Add Application</Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </div>
  );
};

export default JobTracker;