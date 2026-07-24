import React, { useState } from 'react';
import { Card, Form, Button, Spinner, Badge, Row, Col, Alert } from 'react-bootstrap';
import { Sparkles, Check, X, RefreshCw, Copy, Edit3, TrendingUp } from 'lucide-react';
import { useAI } from '../../hooks/useAI';

const BulletOptimizer = ({ bulletPoints, onReplace, onAppend }) => {
  const [inputBullets, setInputBullets] = useState(
    bulletPoints?.join('\n') || ''
  );
  const [optimizedBullets, setOptimizedBullets] = useState([]);
  const [selectedBullet, setSelectedBullet] = useState(null);
  const [loading, setLoading] = useState(false);
  const [jobDescription, setJobDescription] = useState('');
  const [showJD, setShowJD] = useState(false);
  const { optimizeBulletPoints } = useAI();

  const handleOptimize = async () => {
    if (!inputBullets.trim()) return;
    setLoading(true);
    try {
      const result = await optimizeBulletPoints(inputBullets, jobDescription);
      setOptimizedBullets(result?.optimized || []);
    } catch (error) {
      console.error('Optimization error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getScore = (bullet) => {
    // Simple scoring based on length, action verbs, and numbers
    let score = 0;
    const actionVerbs = ['led', 'managed', 'developed', 'implemented', 'created', 'designed', 'built', 'improved', 'increased', 'reduced', 'delivered', 'achieved'];
    const hasAction = actionVerbs.some(v => bullet.toLowerCase().includes(v));
    const hasNumber = /\d/.test(bullet);
    const hasResult = bullet.includes('%') || bullet.includes('$') || bullet.includes('increase') || bullet.includes('reduced');
    
    if (hasAction) score += 33;
    if (hasNumber) score += 33;
    if (hasResult) score += 34;
    
    return score;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 50) return 'warning';
    return 'danger';
  };

  const handleReplaceAll = () => {
    if (onReplace && optimizedBullets.length) {
      onReplace(optimizedBullets);
    }
  };

  const handleAppend = (bullet) => {
    if (onAppend) {
      onAppend(bullet);
    }
  };

  return (
    <Card className="shadow-sm border-0">
      <Card.Body>
        <div className="d-flex align-items-center gap-2 mb-3">
          <Sparkles size={24} className="text-primary" />
          <h5 className="fw-bold mb-0">Bullet Point Optimizer</h5>
          <Badge bg="primary" className="ms-2">AI-Powered</Badge>
        </div>

        <Row className="g-3">
          <Col md={6}>
            {/* Input Section */}
            <Form.Group>
              <Form.Label className="fw-medium">Your Bullet Points</Form.Label>
              <Form.Control
                as="textarea"
                rows={8}
                value={inputBullets}
                onChange={(e) => setInputBullets(e.target.value)}
                placeholder="Paste your bullet points here, one per line..."
              />
            </Form.Group>

            <Button
              variant="link"
              size="sm"
              className="p-0 mt-1"
              onClick={() => setShowJD(!showJD)}
            >
              {showJD ? 'Hide Job Description' : '+ Add Job Description for better optimization'}
            </Button>

            {showJD && (
              <Form.Group className="mt-2">
                <Form.Label className="fw-medium">Job Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description to tailor your bullet points..."
                />
              </Form.Group>
            )}

            <Button
              onClick={handleOptimize}
              disabled={loading || !inputBullets.trim()}
              className="w-100 mt-3 gap-2 d-flex align-items-center justify-content-center"
            >
              {loading ? <Spinner size="sm" /> : <Sparkles size={18} />}
              {loading ? 'Optimizing...' : 'Optimize Bullet Points'}
            </Button>
          </Col>

          <Col md={6}>
            {/* Results Section */}
            <div className="d-flex justify-content-between align-items-center mb-2">
              <Form.Label className="fw-medium">Optimized Bullets</Form.Label>
              {optimizedBullets.length > 0 && (
                <div className="d-flex gap-1">
                  <Button size="sm" variant="outline-success" onClick={handleReplaceAll}>
                    Replace All
                  </Button>
                  <Button size="sm" variant="outline-secondary">
                    <Copy size={14} />
                  </Button>
                </div>
              )}
            </div>

            {optimizedBullets.length > 0 ? (
              <div style={{ maxHeight: '340px', overflowY: 'auto' }}>
                {optimizedBullets.map((bullet, idx) => {
                  const score = getScore(bullet);
                  return (
                    <div
                      key={idx}
                      className={`border rounded p-2 mb-2 ${selectedBullet === idx ? 'border-primary bg-primary bg-opacity-10' : 'border-light'}`}
                      onClick={() => setSelectedBullet(idx)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex justify-content-between align-items-start">
                        <div className="flex-grow-1 me-2">
                          <span className="text-sm">{bullet}</span>
                        </div>
                        <div className="d-flex align-items-center gap-1 flex-shrink-0">
                          <Badge bg={getScoreColor(score)}>{score}%</Badge>
                          <Button
                            size="sm"
                            variant="outline-success"
                            className="p-0 px-1"
                            onClick={(e) => { e.stopPropagation(); handleAppend(bullet); }}
                          >
                            <Check size={14} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="d-flex flex-column align-items-center justify-content-center text-muted border rounded p-4" style={{ height: '300px' }}>
                <Edit3 size={32} className="mb-2 opacity-25" />
                <p className="text-center">
                  {loading ? 'Analyzing...' : 'Optimized bullet points will appear here'}
                </p>
                {!loading && (
                  <small className="text-center text-muted">
                    Add your bullet points and click "Optimize"
                  </small>
                )}
              </div>
            )}

            {optimizedBullets.length > 0 && (
              <Alert variant="info" className="mt-2 mb-0 py-1 px-2 small">
                <TrendingUp size={14} className="me-1" />
                Higher percentage = stronger bullet point (use action verbs, numbers, and results)
              </Alert>
            )}
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default BulletOptimizer;