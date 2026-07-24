import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, ProgressBar, Badge } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../utils/supabaseClient';
import { analyzeATS } from '../utils/atsAnalyzer';
import { FileText, Target, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';

const JDMatching = () => {
  const { user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) fetchResumes();
  }, [user]);

  const fetchResumes = async () => {
    const { data } = await supabase
      .from('resumes')
      .select('id, full_name, industry, experience, skills')
      .eq('user_id', user.id);
    if (data) setResumes(data);
  };

  const handleAnalyze = () => {
    if (!selectedResume || !jobDescription.trim()) return;
    setLoading(true);
    const result = analyzeATS(selectedResume, jobDescription);
    setAnalysis(result);
    setLoading(false);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  };

  return (
    <div className="py-4" style={{ paddingTop: '80px' }}>
      <Container>
        <div className="d-flex align-items-center gap-3 mb-4">
          <Target size={32} className="text-primary" />
          <h1 className="display-6 fw-bold">ATS Job Matching</h1>
        </div>

        <Row className="g-4">
          <Col lg={5}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <Form.Group className="mb-3">
                  <Form.Label>Select Resume</Form.Label>
                  <Form.Select 
                    value={selectedResume?.id || ''}
                    onChange={(e) => {
                      const resume = resumes.find(r => r.id === e.target.value);
                      setSelectedResume(resume);
                    }}
                  >
                    <option value="">Choose a resume...</option>
                    {resumes.map(r => (
                      <option key={r.id} value={r.id}>{r.full_name || 'Untitled'}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Paste Job Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={8}
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the full job description here..."
                  />
                </Form.Group>

                <Button 
                  onClick={handleAnalyze}
                  disabled={loading || !selectedResume || !jobDescription.trim()}
                  className="w-100"
                >
                  {loading ? 'Analyzing...' : 'Analyze Match'}
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={7}>
            {analysis ? (
              <Card className="shadow-sm border-0">
                <Card.Body>
                  <div className="text-center mb-4">
                    <div className="display-4 fw-bold" style={{ color: analysis.score >= 80 ? '#198754' : analysis.score >= 60 ? '#ffc107' : '#dc3545' }}>
                      {analysis.score}%
                    </div>
                    <ProgressBar 
                      now={analysis.score} 
                      variant={getScoreColor(analysis.score)} 
                      style={{ height: '12px' }}
                    />
                    <p className="mt-2 text-muted">ATS Match Score</p>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="border rounded p-3 bg-light">
                        <h6 className="d-flex align-items-center gap-2">
                          <CheckCircle size={18} className="text-success" /> Matched Keywords
                        </h6>
                        <div className="d-flex flex-wrap gap-1">
                          {analysis.matchedKeywords?.map((k, i) => (
                            <Badge key={i} bg="success">{k}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="border rounded p-3 bg-light">
                        <h6 className="d-flex align-items-center gap-2">
                          <AlertCircle size={18} className="text-danger" /> Missing Keywords
                        </h6>
                        <div className="d-flex flex-wrap gap-1">
                          {analysis.missingKeywords?.slice(0, 10).map((k, i) => (
                            <Badge key={i} bg="danger">{k}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {analysis.suggestions?.length > 0 && (
                    <div className="mt-3 border rounded p-3">
                      <h6 className="d-flex align-items-center gap-2">
                        <TrendingUp size={18} className="text-primary" /> Improvement Suggestions
                      </h6>
                      <ul className="list-unstyled mb-0">
                        {analysis.suggestions.slice(0, 5).map((s, i) => (
                          <li key={i} className="text-sm py-1">• {s.suggestion}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card.Body>
              </Card>
            ) : (
              <Card className="shadow-sm border-0">
                <Card.Body className="d-flex flex-column align-items-center justify-content-center text-muted" style={{ height: '400px' }}>
                  <FileText size={48} className="mb-3 opacity-25" />
                  <p>Enter a resume and job description to analyze ATS match</p>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default JDMatching;