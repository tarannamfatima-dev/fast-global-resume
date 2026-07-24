import React, { useState } from 'react';
import { Container, Card, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { useAI } from '../hooks/useAI';
import { useAuth } from '../contexts/AuthContext';
import { Sparkles } from 'lucide-react';

const AIResumeGenerator = () => {
  const { user } = useAuth();
  const { generateResume, loading, error } = useAI();
  const [prompt, setPrompt] = useState('');
  const [generatedResume, setGeneratedResume] = useState(null);

  const handleGenerate = async () => {
    if (!user) {
      alert('Please login first.');
      return;
    }
    if (!prompt.trim()) {
      alert('Please describe your experience.');
      return;
    }
    try {
      const result = await generateResume(prompt, { userId: user.id });
      setGeneratedResume(result);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div className="py-4" style={{ paddingTop: '80px' }}>
      <Container>
        <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Sparkles className="text-blue-600" /> AI Resume Generator
        </h1>

        {error && <Alert variant="danger">{error}</Alert>}

        <div className="row g-4">
          <div className="col-lg-6">
            <Card>
              <Card.Body>
                <Form.Group className="mb-3">
                  <Form.Label>Describe your experience</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Example: I'm a software engineer with 5 years of experience..."
                  />
                </Form.Group>
                <Button 
                  onClick={handleGenerate}
                  disabled={loading || !prompt.trim() || !user}
                  className="w-100"
                >
                  {loading ? 'Generating...' : 'Generate Resume'}
                </Button>
              </Card.Body>
            </Card>
          </div>

          <div className="col-lg-6">
            <Card className="h-100">
              <Card.Body>
                <h5 className="fw-bold">Generated Resume</h5>
                {generatedResume ? (
                  <div className="bg-light p-3 rounded mt-3">
                    <h4>{generatedResume.full_name || 'Your Name'}</h4>
                    <p>{generatedResume.title || 'Professional'}</p>
                    {generatedResume.experience?.map((exp, i) => (
                      <div key={i} className="mb-2">
                        <strong>{exp.company}</strong> - {exp.title}
                      </div>
                    ))}
                    <small>Skills: {generatedResume.skills?.join(', ')}</small>
                  </div>
                ) : (
                  <div className="text-center text-muted py-5">
                    <p>Generated resume will appear here</p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AIResumeGenerator;