import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, InputGroup } from 'react-bootstrap';
import { Search, MapPin, Briefcase, Clock, DollarSign, Filter } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

// Sample job data (in production, fetch from API)
const SAMPLE_JOBS = [
  {
    id: 1,
    title: 'HTML Email Developer | Braze/SFMC',
    company: '2Coms Consulting Pvt Ltd.',
    location: 'Mumbai Metropolitan Region',
    salary: '₹2,00,000 - ₹5,00,000',
    type: 'Full Time',
    experience: 'Min. 5 years',
    posted: '2 days ago',
    description: 'We are looking for an experienced HTML Email Developer with expertise in Braze and SFMC.',
    skills: ['HTML', 'CSS', 'Braze', 'SFMC', 'Email Marketing'],
    category: 'Technology'
  },
  {
    id: 2,
    title: 'Dutch Language Specialist | Contract to Hire',
    company: '2Coms Consulting Pvt Ltd.',
    location: 'Bangalore/Bangalore Region',
    salary: '₹2,00,000 - ₹5,00,000',
    type: 'Full Time',
    experience: 'Min. 1 year',
    posted: '3 days ago',
    description: 'Looking for Dutch Language Specialist for a contract to hire position.',
    skills: ['Dutch', 'Translation', 'Communication'],
    category: 'Language'
  },
  {
    id: 3,
    title: 'Senior Software Engineer',
    company: 'Google India',
    location: 'Bangalore',
    salary: '₹3,00,000 - ₹6,00,000',
    type: 'Full Time',
    experience: 'Min. 5 years',
    posted: '1 day ago',
    description: 'Building next-generation products for Google.',
    skills: ['React', 'Node.js', 'Python', 'Cloud'],
    category: 'Technology'
  },
  {
    id: 4,
    title: 'Product Manager',
    company: 'Amazon India',
    location: 'Hyderabad',
    salary: '₹2,50,000 - ₹4,50,000',
    type: 'Full Time',
    experience: 'Min. 4 years',
    posted: '5 days ago',
    description: 'Lead product development for Amazon India.',
    skills: ['Product Strategy', 'Agile', 'UX'],
    category: 'Management'
  },
  {
    id: 5,
    title: 'Data Scientist',
    company: 'Flipkart',
    location: 'Bangalore',
    salary: '₹2,00,000 - ₹4,00,000',
    type: 'Full Time',
    experience: 'Min. 3 years',
    posted: '1 week ago',
    description: 'Work on data science projects at Flipkart.',
    skills: ['Python', 'ML', 'SQL', 'Statistics'],
    category: 'Data Science'
  },
  {
    id: 6,
    title: 'Digital Marketing Specialist',
    company: 'Swiggy',
    location: 'Mumbai',
    salary: '₹1,50,000 - ₹3,00,000',
    type: 'Full Time',
    experience: 'Min. 2 years',
    posted: '3 days ago',
    description: 'Drive digital marketing campaigns for Swiggy.',
    skills: ['SEO', 'SEM', 'Social Media', 'Analytics'],
    category: 'Marketing'
  },
];

const Jobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState(SAMPLE_JOBS);
  const [filteredJobs, setFilteredJobs] = useState(SAMPLE_JOBS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [salaryRange, setSalaryRange] = useState('All');
  const [datePosted, setDatePosted] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['All', 'Technology', 'Management', 'Data Science', 'Marketing', 'Language', 'Finance', 'Healthcare'];

  useEffect(() => {
    filterJobs();
  }, [searchTerm, selectedCategory, salaryRange, datePosted]);

  const filterJobs = () => {
    let filtered = jobs;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(job => job.category === selectedCategory);
    }

    // Date posted filter
    if (datePosted !== 'All') {
      const days = parseInt(datePosted);
      filtered = filtered.filter(job => {
        const postedDays = parseInt(job.posted);
        return postedDays <= days;
      });
    }

    setFilteredJobs(filtered);
  };

  const getCategoryColor = (category) => {
    const colors = {
      Technology: 'primary',
      Management: 'success',
      'Data Science': 'info',
      Marketing: 'warning',
      Language: 'secondary',
      Finance: 'danger',
      Healthcare: 'success',
    };
    return colors[category] || 'secondary';
  };

  const getSalaryValue = (salaryStr) => {
    const match = salaryStr.match(/[\d,]+/g);
    if (!match) return 0;
    const numbers = match.map(s => parseInt(s.replace(/,/g, '')));
    return numbers[0] || 0;
  };

  return (
    <div className="py-4" style={{ paddingTop: '80px' }}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="display-6 fw-bold">Find Your Dream Job</h1>
          <span className="badge bg-primary">{filteredJobs.length} jobs</span>
        </div>

        {/* Search Bar */}
        <Row className="mb-4">
          <Col lg={8} className="mx-auto">
            <InputGroup>
              <InputGroup.Text>
                <Search size={18} />
              </InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Search jobs by title, company, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button variant="outline-secondary" onClick={() => setShowFilters(!showFilters)}>
                <Filter size={18} /> Filters
              </Button>
            </InputGroup>
          </Col>
        </Row>

        {/* Filters */}
        {showFilters && (
          <Row className="mb-4 g-3">
            <Col md={4}>
              <Form.Label>Category</Form.Label>
              <Form.Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </Form.Select>
            </Col>
            <Col md={4}>
              <Form.Label>Date Posted</Form.Label>
              <Form.Select
                value={datePosted}
                onChange={(e) => setDatePosted(e.target.value)}
              >
                <option value="All">All</option>
                <option value="1">Last 24 hours</option>
                <option value="3">Last 3 days</option>
                <option value="7">Last 7 days</option>
              </Form.Select>
            </Col>
            <Col md={4}>
              <Form.Label>Salary Range</Form.Label>
              <Form.Select
                value={salaryRange}
                onChange={(e) => setSalaryRange(e.target.value)}
              >
                <option value="All">All</option>
                <option value="0-100000">₹0 - ₹1,00,000</option>
                <option value="100000-200000">₹1,00,000 - ₹2,00,000</option>
                <option value="200000-300000">₹2,00,000 - ₹3,00,000</option>
                <option value="300000+">₹3,00,000+</option>
              </Form.Select>
            </Col>
          </Row>
        )}

        {/* Job Listings */}
        {filteredJobs.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-muted">No jobs found matching your criteria.</p>
          </div>
        ) : (
          <Row className="g-4">
            {filteredJobs.map((job) => (
              <Col lg={6} key={job.id}>
                <Card className="shadow-sm border-0 h-100 hover-shadow transition">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="fw-bold">{job.title}</h5>
                      <Badge bg={getCategoryColor(job.category)}>
                        {job.category}
                      </Badge>
                    </div>
                    <p className="text-muted mb-2">{job.company}</p>
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      <span className="d-flex align-items-center text-sm text-muted">
                        <MapPin size={14} className="me-1" /> {job.location}
                      </span>
                      <span className="d-flex align-items-center text-sm text-muted">
                        <Briefcase size={14} className="me-1" /> {job.type}
                      </span>
                      <span className="d-flex align-items-center text-sm text-muted">
                        <Clock size={14} className="me-1" /> {job.posted}
                      </span>
                      <span className="d-flex align-items-center text-sm text-success">
                        <DollarSign size={14} className="me-1" /> {job.salary}
                      </span>
                    </div>
                    <p className="text-sm text-muted mb-3">{job.description}</p>
                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {job.skills.map((skill, idx) => (
                        <Badge key={idx} bg="light" text="dark" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div className="d-flex gap-2">
                      <Button variant="primary" size="sm" className="flex-grow-1">
                        Apply Now
                      </Button>
                      <Button variant="outline-secondary" size="sm">
                        Share
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Jobs;