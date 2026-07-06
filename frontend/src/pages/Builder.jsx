import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../utils/supabaseClient';
import { industries, templateStyles, getIndustryById } from '../utils/industries';
import ResumePreview from '../components/Resume/ResumePreview';
import ResumeDownload from '../components/Resume/ResumeDownload';
import TXTDownload from '../components/Resume/TXTDownload';
import { 
  Save, ArrowLeft, Plus, Trash2, Upload, X, ArrowRight,
  User, Mail, Phone, MapPin, Briefcase, GraduationCap, 
  Award, Languages, FileText, Sparkles, Check, Eye
} from 'lucide-react';
import { Container, Row, Col, Card, Form, Button, Badge, Alert, Spinner } from 'react-bootstrap';
import toast from 'react-hot-toast';

const Builder = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [activeStep, setActiveStep] = useState(1);
  const [activeTab, setActiveTab] = useState('resume');
  const [industryData, setIndustryData] = useState(null);
  const [availableTemplates, setAvailableTemplates] = useState(['modern', 'professional', 'clean']);
  const [isNewResume, setIsNewResume] = useState(true);

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    photo_url: '',
    title: '',
    summary: '',
    education: [],
    experience: [],
    skills: [],
    certifications: [],
    languages: []
  });

  const [coverLetterData, setCoverLetterData] = useState({
    recipient_name: '',
    company_name: '',
    position: '',
    body: '',
    closing: 'Sincerely',
  });

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const industryParam = query.get('industry');
    
    if (industryParam) {
      setSelectedIndustry(industryParam);
      const found = getIndustryById(industryParam);
      if (found) {
        setIndustryData(found);
        const templates = found.templates || ['modern', 'professional', 'clean'];
        setAvailableTemplates(templates);
        setSelectedTemplate(templates[0] || 'modern');
      }
    }

    if (id) {
      setIsNewResume(false);
      fetchResume();
    } else {
      setIsNewResume(true);
      setLoading(false);
    }
  }, [id, location]);

  const fetchResume = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) {
        toast.error('Failed to load resume');
        navigate('/dashboard');
        return;
      }
      
      if (data) {
        setFormData({
          full_name: data.full_name || '',
          email: data.email || '',
          phone: data.phone || '',
          address: data.address || '',
          photo_url: data.photo_url || '',
          title: data.title || '',
          summary: data.summary || '',
          education: data.education || [],
          experience: data.experience || [],
          skills: data.skills || [],
          certifications: data.certifications || [],
          languages: data.languages || []
        });
        setCoverLetterData({
          recipient_name: data.cover_letter_recipient || '',
          company_name: data.cover_letter_company || '',
          position: data.cover_letter_position || '',
          body: data.cover_letter_body || '',
          closing: data.cover_letter_closing || 'Sincerely',
        });
        setSelectedIndustry(data.industry || '');
        setSelectedTemplate(data.template_style || 'modern');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to load resume');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCoverLetterChange = (e) => {
    setCoverLetterData({ ...coverLetterData, [e.target.name]: e.target.value });
  };

  const handleArrayAdd = (field) => {
    const newItem = field === 'education' ? { degree: '', institution: '', year: '' } :
                    field === 'experience' ? { title: '', company: '', startDate: '', endDate: '', description: '' } :
                    field === 'skills' ? '' :
                    field === 'certifications' ? { name: '', issuer: '', year: '' } :
                    field === 'languages' ? { name: '', proficiency: '' } :
                    '';
    setFormData(prev => ({ ...prev, [field]: [...prev[field], newItem] }));
  };

  const handleArrayRemove = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleArrayUpdate = (field, index, key, value) => {
    const updated = [...formData[field]];
    if (typeof updated[index] === 'string') {
      updated[index] = value;
    } else {
      updated[index][key] = value;
    }
    setFormData(prev => ({ ...prev, [field]: updated }));
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Photo must be less than 5MB');
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      const filePath = `photos/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('resume-photos')
        .upload(filePath, file);

      if (uploadError) {
        toast.error('Failed to upload photo: ' + uploadError.message);
        setUploading(false);
        return;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('resume-photos')
        .getPublicUrl(filePath);

      setFormData(prev => ({ ...prev, photo_url: publicUrl }));
      toast.success('Photo uploaded successfully!');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload photo');
    }
    setUploading(false);
  };

  const handleRemovePhoto = () => {
    setFormData(prev => ({ ...prev, photo_url: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const saveResume = async () => {
    if (!user) return;
    
    if (!formData.full_name) {
      toast.error('Please enter your full name');
      return;
    }
    if (!formData.email) {
      toast.error('Please enter your email');
      return;
    }

    setSaving(true);
    try {
      const resumeData = {
        ...formData,
        user_id: user.id,
        industry: selectedIndustry || 'general',
        template_style: selectedTemplate,
        cover_letter_recipient: coverLetterData.recipient_name,
        cover_letter_company: coverLetterData.company_name,
        cover_letter_position: coverLetterData.position,
        cover_letter_body: coverLetterData.body,
        cover_letter_closing: coverLetterData.closing,
        updated_at: new Date()
      };

      let error;
      if (id && !isNewResume) {
        const { error: updateError } = await supabase
          .from('resumes')
          .update(resumeData)
          .eq('id', id);
        error = updateError;
      } else {
        const { error: insertError } = await supabase
          .from('resumes')
          .insert([resumeData]);
        error = insertError;
      }

      if (error) {
        toast.error('Failed to save resume: ' + error.message);
      } else {
        toast.success('Resume saved successfully!');
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save resume');
    }
    setSaving(false);
  };

  const steps = [
    { id: 1, label: 'Personal', icon: User },
    { id: 2, label: 'Experience', icon: Briefcase },
    { id: 3, label: 'Education', icon: GraduationCap },
    { id: 4, label: 'Skills', icon: Award },
    { id: 5, label: 'Cover Letter', icon: FileText },
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh', paddingTop: '80px' }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3 text-muted">Loading your resume...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4" style={{ paddingTop: '80px' }}>
      <Container fluid>
        {/* Header */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
          <div className="d-flex gap-2">
            <Button 
              variant="outline-secondary" 
              onClick={() => navigate('/templates')}
              className="d-flex align-items-center gap-2"
            >
              <ArrowLeft size={18} /> Back to Templates
            </Button>
          </div>
          
          <div className="d-flex gap-2">
            <Button 
              variant={activeTab === 'resume' ? 'primary' : 'outline-secondary'} 
              size="sm"
              onClick={() => setActiveTab('resume')}
            >
              Resume
            </Button>
            <Button 
              variant={activeTab === 'cover-letter' ? 'primary' : 'outline-secondary'} 
              size="sm"
              onClick={() => setActiveTab('cover-letter')}
            >
              Cover Letter
            </Button>
          </div>

          <div className="d-flex gap-2 flex-wrap">
            <Button 
              variant="success" 
              onClick={saveResume}
              disabled={saving}
              className="d-flex align-items-center gap-2"
            >
              <Save size={18} /> {saving ? 'Saving...' : 'Save Resume'}
            </Button>
            <ResumeDownload 
              resumeId={id}
              formData={formData}
              industry={selectedIndustry}
              templateStyle={selectedTemplate}
              coverLetterData={coverLetterData}
              activeTab={activeTab}
            />
            <TXTDownload 
              formData={formData}
              coverLetterData={coverLetterData}
            />
          </div>
        </div>

        {industryData && (
          <Alert variant="info" className="d-flex align-items-center gap-3">
            <Sparkles size={20} />
            <div>
              <strong>Industry:</strong> {industryData?.name || selectedIndustry || 'General'}
              <span className="mx-2">•</span>
              <strong>Template:</strong> {templateStyles[selectedTemplate]?.name || selectedTemplate}
              <span className="mx-2">•</span>
              <Badge bg="light" text="dark">
                {availableTemplates.length} templates available
              </Badge>
            </div>
          </Alert>
        )}

        <Row className="g-4">
          <Col lg={7}>
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4">
                <div className="mb-4">
                  <Form.Label className="fw-bold">Select Template Style</Form.Label>
                  <div className="d-flex flex-wrap gap-2">
                    {availableTemplates.map((style) => (
                      <Button
                        key={style}
                        variant={selectedTemplate === style ? 'primary' : 'outline-secondary'}
                        size="sm"
                        onClick={() => setSelectedTemplate(style)}
                        className="d-flex align-items-center gap-1"
                      >
                        {selectedTemplate === style && <Check size={14} />}
                        {templateStyles[style]?.name || style}
                      </Button>
                    ))}
                  </div>
                </div>

                {activeTab === 'resume' && (
                  <>
                    {activeStep === 1 && (
                      <div>
                        <h5 className="fw-bold mb-3">Personal Information</h5>
                        <Row className="g-3">
                          <Col md={6}>
                            <Form.Group>
                              <Form.Label>Full Name *</Form.Label>
                              <Form.Control
                                type="text"
                                name="full_name"
                                value={formData.full_name || ''}
                                onChange={handleInputChange}
                                placeholder="John Doe"
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group>
                              <Form.Label>Email *</Form.Label>
                              <Form.Control
                                type="email"
                                name="email"
                                value={formData.email || ''}
                                onChange={handleInputChange}
                                placeholder="john@example.com"
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group>
                              <Form.Label>Phone</Form.Label>
                              <Form.Control
                                type="tel"
                                name="phone"
                                value={formData.phone || ''}
                                onChange={handleInputChange}
                                placeholder="+1 234 567 8900"
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group>
                              <Form.Label>Location</Form.Label>
                              <Form.Control
                                type="text"
                                name="address"
                                value={formData.address || ''}
                                onChange={handleInputChange}
                                placeholder="City, Country"
                              />
                            </Form.Group>
                          </Col>
                          <Col md={12}>
                            <Form.Group>
                              <Form.Label>Professional Title</Form.Label>
                              <Form.Control
                                type="text"
                                name="title"
                                value={formData.title || ''}
                                onChange={handleInputChange}
                                placeholder="e.g. Senior Software Engineer"
                              />
                            </Form.Group>
                          </Col>
                          <Col md={12}>
                            <Form.Group>
                              <Form.Label>Profile Photo</Form.Label>
                              <div className="d-flex align-items-center gap-3">
                                <input
                                  ref={fileInputRef}
                                  type="file"
                                  accept="image/*"
                                  onChange={handlePhotoUpload}
                                  className="d-none"
                                  id="photo-upload"
                                />
                                <Button 
                                  variant="outline-primary" 
                                  onClick={() => fileInputRef.current?.click()}
                                  disabled={uploading}
                                  className="d-flex align-items-center gap-2"
                                >
                                  <Upload size={16} /> 
                                  {uploading ? 'Uploading...' : 'Upload Photo'}
                                </Button>
                                {formData.photo_url && (
                                  <div className="position-relative d-inline-block">
                                    <img 
                                      src={formData.photo_url} 
                                      alt="Profile" 
                                      className="rounded-circle"
                                      style={{ width: 60, height: 60, objectFit: 'cover' }}
                                    />
                                    <button
                                      onClick={handleRemovePhoto}
                                      className="position-absolute top-0 end-0 bg-danger text-white rounded-circle border-0"
                                      style={{ width: 20, height: 20, fontSize: 12, padding: 0 }}
                                    >
                                      <X size={12} />
                                    </button>
                                  </div>
                                )}
                              </div>
                              <Form.Text className="text-muted">
                                Max file size: 5MB. Supported formats: JPG, PNG, WebP
                              </Form.Text>
                            </Form.Group>
                          </Col>
                          <Col md={12}>
                            <Form.Group>
                              <Form.Label>Professional Summary</Form.Label>
                              <Form.Control
                                as="textarea"
                                rows={3}
                                name="summary"
                                value={formData.summary || ''}
                                onChange={handleInputChange}
                                placeholder="Write a brief summary of your professional background..."
                              />
                            </Form.Group>
                          </Col>
                        </Row>
                        <div className="mt-4 text-end">
                          <Button variant="primary" onClick={() => setActiveStep(2)}>
                            Next Step <ArrowRight size={16} className="ms-1" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {activeStep === 2 && (
                      <div>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h5 className="fw-bold mb-0">Work Experience</h5>
                          <Button 
                            variant="outline-primary" 
                            size="sm"
                            onClick={() => handleArrayAdd('experience')}
                            className="d-flex align-items-center gap-1"
                          >
                            <Plus size={16} /> Add Experience
                          </Button>
                        </div>
                        {(formData.experience || []).length === 0 ? (
                          <p className="text-muted text-center py-3">No experience added yet.</p>
                        ) : (
                          (formData.experience || []).map((exp, idx) => (
                            <Card key={idx} className="mb-3 border">
                              <Card.Body className="p-3">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                  <Badge bg="light" text="dark">Experience #{idx + 1}</Badge>
                                  <Button 
                                    variant="outline-danger" 
                                    size="sm"
                                    onClick={() => handleArrayRemove('experience', idx)}
                                  >
                                    <Trash2 size={14} />
                                  </Button>
                                </div>
                                <Row className="g-2">
                                  <Col md={6}>
                                    <Form.Control
                                      value={exp.title || ''}
                                      onChange={(e) => handleArrayUpdate('experience', idx, 'title', e.target.value)}
                                      placeholder="Job Title"
                                    />
                                  </Col>
                                  <Col md={6}>
                                    <Form.Control
                                      value={exp.company || ''}
                                      onChange={(e) => handleArrayUpdate('experience', idx, 'company', e.target.value)}
                                      placeholder="Company"
                                    />
                                  </Col>
                                  <Col md={6}>
                                    <Form.Control
                                      value={exp.startDate || ''}
                                      onChange={(e) => handleArrayUpdate('experience', idx, 'startDate', e.target.value)}
                                      placeholder="Start (MM/YYYY)"
                                    />
                                  </Col>
                                  <Col md={6}>
                                    <Form.Control
                                      value={exp.endDate || ''}
                                      onChange={(e) => handleArrayUpdate('experience', idx, 'endDate', e.target.value)}
                                      placeholder="End (MM/YYYY) or Present"
                                    />
                                  </Col>
                                  <Col md={12}>
                                    <Form.Control
                                      as="textarea"
                                      rows={2}
                                      value={exp.description || ''}
                                      onChange={(e) => handleArrayUpdate('experience', idx, 'description', e.target.value)}
                                      placeholder="Description of responsibilities and achievements..."
                                    />
                                  </Col>
                                </Row>
                              </Card.Body>
                            </Card>
                          ))
                        )}
                        <div className="d-flex justify-content-between mt-3">
                          <Button variant="outline-secondary" onClick={() => setActiveStep(1)}>
                            <ArrowLeft size={16} className="me-1" /> Previous
                          </Button>
                          <Button variant="primary" onClick={() => setActiveStep(3)}>
                            Next Step <ArrowRight size={16} className="ms-1" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {activeStep === 3 && (
                      <div>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h5 className="fw-bold mb-0">Education</h5>
                          <Button 
                            variant="outline-primary" 
                            size="sm"
                            onClick={() => handleArrayAdd('education')}
                            className="d-flex align-items-center gap-1"
                          >
                            <Plus size={16} /> Add Education
                          </Button>
                        </div>
                        {(formData.education || []).length === 0 ? (
                          <p className="text-muted text-center py-3">No education added yet.</p>
                        ) : (
                          (formData.education || []).map((edu, idx) => (
                            <Card key={idx} className="mb-3 border">
                              <Card.Body className="p-3">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                  <Badge bg="light" text="dark">Education #{idx + 1}</Badge>
                                  <Button 
                                    variant="outline-danger" 
                                    size="sm"
                                    onClick={() => handleArrayRemove('education', idx)}
                                  >
                                    <Trash2 size={14} />
                                  </Button>
                                </div>
                                <Row className="g-2">
                                  <Col md={6}>
                                    <Form.Control
                                      value={edu.degree || ''}
                                      onChange={(e) => handleArrayUpdate('education', idx, 'degree', e.target.value)}
                                      placeholder="Degree (e.g. MBA, BSc)"
                                    />
                                  </Col>
                                  <Col md={6}>
                                    <Form.Control
                                      value={edu.institution || ''}
                                      onChange={(e) => handleArrayUpdate('education', idx, 'institution', e.target.value)}
                                      placeholder="Institution"
                                    />
                                  </Col>
                                  <Col md={6}>
                                    <Form.Control
                                      value={edu.year || ''}
                                      onChange={(e) => handleArrayUpdate('education', idx, 'year', e.target.value)}
                                      placeholder="Year (e.g. 2020-2024)"
                                    />
                                  </Col>
                                </Row>
                              </Card.Body>
                            </Card>
                          ))
                        )}
                        <div className="d-flex justify-content-between mt-3">
                          <Button variant="outline-secondary" onClick={() => setActiveStep(2)}>
                            <ArrowLeft size={16} className="me-1" /> Previous
                          </Button>
                          <Button variant="primary" onClick={() => setActiveStep(4)}>
                            Next Step <ArrowRight size={16} className="ms-1" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {activeStep === 4 && (
                      <div>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h5 className="fw-bold mb-0">Skills & Certifications</h5>
                          <Button 
                            variant="outline-primary" 
                            size="sm"
                            onClick={() => handleArrayAdd('skills')}
                            className="d-flex align-items-center gap-1"
                          >
                            <Plus size={16} /> Add Skill
                          </Button>
                        </div>

                        {/* Skills */}
                        <Form.Label className="fw-bold">Skills</Form.Label>
                        {(formData.skills || []).length === 0 ? (
                          <p className="text-muted text-center py-2">No skills added yet.</p>
                        ) : (
                          <div className="d-flex flex-wrap gap-2 mb-3">
                            {(formData.skills || []).map((skill, idx) => (
                              <div key={idx} className="d-flex align-items-center bg-light rounded-pill px-3 py-1">
                                <Form.Control
                                  value={typeof skill === 'string' ? skill : skill.name || ''}
                                  onChange={(e) => {
                                    if (typeof skill === 'string') {
                                      handleArrayUpdate('skills', idx, '', e.target.value);
                                    } else {
                                      handleArrayUpdate('skills', idx, 'name', e.target.value);
                                    }
                                  }}
                                  placeholder="Skill"
                                  className="border-0 bg-transparent"
                                  style={{ width: 100 }}
                                />
                                <Button 
                                  variant="link" 
                                  size="sm"
                                  className="text-danger p-0 ms-1"
                                  onClick={() => handleArrayRemove('skills', idx)}
                                >
                                  <Trash2 size={14} />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Certifications - Text Only (ATS-Friendly) */}
                        <Form.Label className="fw-bold mt-3">Certifications</Form.Label>
                        <Button 
                          variant="outline-primary" 
                          size="sm"
                          onClick={() => handleArrayAdd('certifications')}
                          className="d-flex align-items-center gap-1 mb-3"
                        >
                          <Plus size={16} /> Add Certification
                        </Button>

                        {(formData.certifications || []).length === 0 ? (
                          <p className="text-muted text-center py-2">No certifications added yet.</p>
                        ) : (
                          (formData.certifications || []).map((cert, idx) => (
                            <Card key={idx} className="mb-2 border">
                              <Card.Body className="p-2">
                                <Row className="g-2 align-items-center">
                                  <Col md={5}>
                                    <Form.Control
                                      value={cert.name || ''}
                                      onChange={(e) => handleArrayUpdate('certifications', idx, 'name', e.target.value)}
                                      placeholder="Certification Name"
                                    />
                                  </Col>
                                  <Col md={4}>
                                    <Form.Control
                                      value={cert.issuer || ''}
                                      onChange={(e) => handleArrayUpdate('certifications', idx, 'issuer', e.target.value)}
                                      placeholder="Issuing Organization"
                                    />
                                  </Col>
                                  <Col md={2}>
                                    <Form.Control
                                      value={cert.year || ''}
                                      onChange={(e) => handleArrayUpdate('certifications', idx, 'year', e.target.value)}
                                      placeholder="Year"
                                    />
                                  </Col>
                                  <Col md={1} className="text-end">
                                    <Button 
                                      variant="outline-danger" 
                                      size="sm"
                                      onClick={() => handleArrayRemove('certifications', idx)}
                                    >
                                      <Trash2 size={14} />
                                    </Button>
                                  </Col>
                                </Row>
                              </Card.Body>
                            </Card>
                          ))
                        )}

                        {/* Languages */}
                        <Form.Label className="fw-bold mt-3">Languages</Form.Label>
                        <Button 
                          variant="outline-primary" 
                          size="sm"
                          onClick={() => handleArrayAdd('languages')}
                          className="d-flex align-items-center gap-1 mb-2"
                        >
                          <Plus size={16} /> Add Language
                        </Button>

                        {(formData.languages || []).map((lang, idx) => (
                          <div key={idx} className="d-flex align-items-center gap-2 mb-2">
                            <Form.Control
                              value={typeof lang === 'object' ? lang.name || '' : lang || ''}
                              onChange={(e) => {
                                if (typeof lang === 'object') {
                                  handleArrayUpdate('languages', idx, 'name', e.target.value);
                                } else {
                                  handleArrayUpdate('languages', idx, '', e.target.value);
                                }
                              }}
                              placeholder="Language"
                              style={{ width: '30%' }}
                            />
                            <Form.Control
                              value={typeof lang === 'object' ? lang.proficiency || '' : ''}
                              onChange={(e) => {
                                if (typeof lang === 'object') {
                                  handleArrayUpdate('languages', idx, 'proficiency', e.target.value);
                                }
                              }}
                              placeholder="Proficiency (e.g. Native, Fluent, Intermediate)"
                              style={{ width: '50%' }}
                            />
                            <Button 
                              variant="outline-danger" 
                              size="sm"
                              onClick={() => handleArrayRemove('languages', idx)}
                            >
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        ))}

                        <div className="d-flex justify-content-between mt-3">
                          <Button variant="outline-secondary" onClick={() => setActiveStep(3)}>
                            <ArrowLeft size={16} className="me-1" /> Previous
                          </Button>
                          <Button variant="primary" onClick={() => setActiveStep(5)}>
                            Next: Cover Letter <ArrowRight size={16} className="ms-1" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {activeStep === 5 && (
                      <div>
                        <h5 className="fw-bold mb-3">Cover Letter</h5>
                        <Row className="g-3">
                          <Col md={6}>
                            <Form.Group>
                              <Form.Label>Recipient Name</Form.Label>
                              <Form.Control
                                type="text"
                                name="recipient_name"
                                value={coverLetterData.recipient_name || ''}
                                onChange={handleCoverLetterChange}
                                placeholder="Hiring Manager"
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group>
                              <Form.Label>Company Name</Form.Label>
                              <Form.Control
                                type="text"
                                name="company_name"
                                value={coverLetterData.company_name || ''}
                                onChange={handleCoverLetterChange}
                                placeholder="Company Name"
                              />
                            </Form.Group>
                          </Col>
                          <Col md={12}>
                            <Form.Group>
                              <Form.Label>Position / Job Title</Form.Label>
                              <Form.Control
                                type="text"
                                name="position"
                                value={coverLetterData.position || ''}
                                onChange={handleCoverLetterChange}
                                placeholder="e.g. Software Engineer"
                              />
                            </Form.Group>
                          </Col>
                          <Col md={12}>
                            <Form.Group>
                              <Form.Label>Cover Letter Body</Form.Label>
                              <Form.Control
                                as="textarea"
                                rows={8}
                                name="body"
                                value={coverLetterData.body || ''}
                                onChange={handleCoverLetterChange}
                                placeholder="Write your cover letter here..."
                              />
                            </Form.Group>
                          </Col>
                          <Col md={12}>
                            <Form.Group>
                              <Form.Label>Closing</Form.Label>
                              <Form.Control
                                type="text"
                                name="closing"
                                value={coverLetterData.closing || 'Sincerely'}
                                onChange={handleCoverLetterChange}
                                placeholder="Sincerely, Best regards, etc."
                              />
                            </Form.Group>
                          </Col>
                        </Row>
                        <div className="d-flex justify-content-between mt-3">
                          <Button variant="outline-secondary" onClick={() => setActiveStep(4)}>
                            <ArrowLeft size={16} className="me-1" /> Previous
                          </Button>
                          <Button variant="success" onClick={() => setActiveStep(1)}>
                            <Check size={16} className="me-1" /> Done
                          </Button>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {activeTab === 'cover-letter' && (
                  <div>
                    <h5 className="fw-bold mb-3">Cover Letter</h5>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Recipient Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="recipient_name"
                            value={coverLetterData.recipient_name || ''}
                            onChange={handleCoverLetterChange}
                            placeholder="Hiring Manager"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Company Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="company_name"
                            value={coverLetterData.company_name || ''}
                            onChange={handleCoverLetterChange}
                            placeholder="Company Name"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label>Position / Job Title</Form.Label>
                          <Form.Control
                            type="text"
                            name="position"
                            value={coverLetterData.position || ''}
                            onChange={handleCoverLetterChange}
                            placeholder="e.g. Software Engineer"
                          />
                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label>Cover Letter Body</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={8}
                            name="body"
                            value={coverLetterData.body || ''}
                            onChange={handleCoverLetterChange}
                            placeholder="Write your cover letter here..."
                          />
                        </Form.Group>
                      </Col>
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label>Closing</Form.Label>
                          <Form.Control
                            type="text"
                            name="closing"
                            value={coverLetterData.closing || 'Sincerely'}
                            onChange={handleCoverLetterChange}
                            placeholder="Sincerely, Best regards, etc."
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col lg={5}>
            <div className="sticky-top" style={{ top: '90px' }}>
              <Card className="shadow-sm border-0">
                <Card.Body className="p-3">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="fw-bold mb-0">Live Preview</h6>
                    <Badge bg="light" text="dark">
                      {activeTab === 'resume' ? 'Resume' : 'Cover Letter'}
                    </Badge>
                  </div>
                  <ResumePreview 
                    data={formData}
                    industry={selectedIndustry}
                    templateStyle={selectedTemplate}
                    activeTab={activeTab}
                    coverLetterData={coverLetterData}
                  />
                </Card.Body>
              </Card>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Builder;