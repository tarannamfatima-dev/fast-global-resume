export const industries = [
  // ============================================
  // TECHNOLOGY & DIGITAL (Existing + New)
  // ============================================
  { id: 'tech', name: 'Technology / Software Development', icon: '💻', templates: ['modern', 'minimal', 'technical'] },
  { id: 'data-science', name: 'Data Science & AI', icon: '🤖', templates: ['modern', 'technical', 'minimal'] },
  { id: 'cybersecurity', name: 'Cybersecurity', icon: '🔒', templates: ['professional', 'technical'] },
  { id: 'devops', name: 'DevOps & Cloud', icon: '☁️', templates: ['modern', 'technical'] },
  
  // NEW: AI & Data
  { id: 'artificial-intelligence', name: 'Artificial Intelligence / ML', icon: '🧠', templates: ['modern', 'technical'] },
  { id: 'data-engineering', name: 'Data Engineering', icon: '📊', templates: ['technical', 'modern'] },
  { id: 'data-architecture', name: 'Data Architecture', icon: '🏗️', templates: ['technical', 'professional'] },
  { id: 'data-governance', name: 'Data Governance', icon: '📋', templates: ['professional', 'corporate'] },
  { id: 'data-privacy', name: 'Data Privacy', icon: '🔐', templates: ['professional', 'legal'] },
  { id: 'generative-ai', name: 'Generative AI', icon: '✨', templates: ['modern', 'creative'] },
  { id: 'conversational-ai', name: 'Conversational AI', icon: '💬', templates: ['modern', 'technical'] },
  { id: 'nlp', name: 'Natural Language Processing', icon: '🗣️', templates: ['technical', 'modern'] },
  { id: 'computer-vision', name: 'Computer Vision', icon: '👁️', templates: ['technical', 'modern'] },
  { id: 'predictive-analytics', name: 'Predictive Analytics', icon: '📈', templates: ['professional', 'modern'] },
  
  // NEW: Emerging Tech
  { id: 'blockchain', name: 'Blockchain / Web3', icon: '⛓️', templates: ['modern', 'technical'] },
  { id: 'robotics', name: 'Robotics', icon: '🤖', templates: ['technical', 'engineering'] },
  { id: 'iot', name: 'Internet of Things (IoT)', icon: '📶', templates: ['technical', 'modern'] },
  { id: 'edge-computing', name: 'Edge Computing', icon: '⚡', templates: ['technical', 'modern'] },
  { id: 'quantum-computing', name: 'Quantum Computing', icon: '🔬', templates: ['academic', 'technical'] },
  { id: 'ar-vr', name: 'Augmented / Virtual Reality', icon: '🥽', templates: ['creative', 'technical'] },
  { id: 'space-tech', name: 'Space Technology', icon: '🚀', templates: ['technical', 'engineering'] },
  { id: 'nanotechnology', name: 'Nanotechnology', icon: '🔬', templates: ['academic', 'technical'] },
  
  // ============================================
  // AVIATION & TRANSPORT
  // ============================================
  { id: 'aviation', name: 'Aviation / Pilot', icon: '✈️', templates: ['professional', 'classic'] },
  { id: 'logistics', name: 'Logistics & Supply Chain', icon: '🚚', templates: ['professional', 'clean'] },
  
  // ============================================
  // HEALTHCARE (Existing + New)
  // ============================================
  { id: 'healthcare', name: 'Healthcare / Doctor', icon: '🏥', templates: ['professional', 'clean'] },
  { id: 'nursing', name: 'Nursing', icon: '👩‍⚕️', templates: ['professional', 'clean'] },
  { id: 'pharmacy', name: 'Pharmacy', icon: '💊', templates: ['professional', 'classic'] },
  { id: 'dentistry', name: 'Dentistry', icon: '🦷', templates: ['professional', 'clean'] },
  { id: 'veterinary', name: 'Veterinary', icon: '🐾', templates: ['professional'] },
  
  // NEW: Healthcare Specialties
  { id: 'public-health', name: 'Public Health', icon: '🌍', templates: ['professional', 'clean'] },
  { id: 'epidemiology', name: 'Epidemiology', icon: '🧬', templates: ['academic', 'professional'] },
  { id: 'clinical-research', name: 'Clinical Research', icon: '🔬', templates: ['academic', 'professional'] },
  { id: 'biomedical-engineering', name: 'Biomedical Engineering', icon: '🦾', templates: ['technical', 'professional'] },
  { id: 'genetics', name: 'Genetics', icon: '🧬', templates: ['academic', 'professional'] },
  { id: 'neuroscience', name: 'Neuroscience', icon: '🧠', templates: ['academic', 'professional'] },
  { id: 'physical-therapy', name: 'Physical Therapy', icon: '🦵', templates: ['professional', 'clean'] },
  { id: 'occupational-therapy', name: 'Occupational Therapy', icon: '🧩', templates: ['professional', 'clean'] },
  { id: 'speech-therapy', name: 'Speech Therapy', icon: '🗣️', templates: ['professional', 'clean'] },
  { id: 'audiology', name: 'Audiology', icon: '👂', templates: ['professional', 'clean'] },
  { id: 'optometry', name: 'Optometry', icon: '👁️', templates: ['professional', 'clean'] },
  { id: 'radiology', name: 'Radiology', icon: '🩻', templates: ['professional', 'technical'] },
  { id: 'cardiology', name: 'Cardiology', icon: '❤️', templates: ['professional', 'clean'] },
  { id: 'neurology', name: 'Neurology', icon: '🧠', templates: ['professional', 'academic'] },
  { id: 'oncology', name: 'Oncology', icon: '🎗️', templates: ['professional', 'clean'] },
  { id: 'pediatrics', name: 'Pediatrics', icon: '👶', templates: ['professional', 'clean'] },
  { id: 'geriatrics', name: 'Geriatrics', icon: '👴', templates: ['professional', 'clean'] },
  { id: 'psychiatry', name: 'Psychiatry', icon: '🧠', templates: ['professional', 'clean'] },
  { id: 'psychology', name: 'Psychology', icon: '🧠', templates: ['professional', 'academic'] },
  { id: 'counseling', name: 'Counseling', icon: '💬', templates: ['professional', 'clean'] },
  { id: 'social-work', name: 'Social Work', icon: '🤝', templates: ['professional', 'clean'] },
  
  // ============================================
  // ENGINEERING (Existing + New)
  // ============================================
  { id: 'engineering', name: 'Engineering (General)', icon: '🔧', templates: ['modern', 'technical'] },
  { id: 'civil-engineering', name: 'Civil Engineering', icon: '🏗️', templates: ['professional', 'technical'] },
  { id: 'mechanical-engineering', name: 'Mechanical Engineering', icon: '⚙️', templates: ['technical', 'modern'] },
  { id: 'electrical-engineering', name: 'Electrical Engineering', icon: '⚡', templates: ['technical', 'professional'] },
  { id: 'chemical-engineering', name: 'Chemical Engineering', icon: '🧪', templates: ['technical', 'modern'] },
  { id: 'petroleum-engineering', name: 'Petroleum Engineering', icon: '🛢️', templates: ['professional', 'technical'] },
  
  // NEW: Engineering Specialties
  { id: 'environmental-engineering', name: 'Environmental Engineering', icon: '🌿', templates: ['professional', 'modern'] },
  { id: 'renewable-energy', name: 'Renewable Energy', icon: '☀️', templates: ['technical', 'professional'] },
  { id: 'marine-biology', name: 'Marine Biology', icon: '🐠', templates: ['academic', 'professional'] },
  { id: 'astronomy', name: 'Astronomy / Astrophysics', icon: '🌌', templates: ['academic', 'professional'] },
  { id: 'materials-science', name: 'Materials Science', icon: '🧪', templates: ['academic', 'technical'] },
  { id: 'food-science', name: 'Food Science', icon: '🍎', templates: ['professional', 'clean'] },
  { id: 'nutrition-science', name: 'Nutrition Science', icon: '🥗', templates: ['professional', 'clean'] },
  { id: 'sports-science', name: 'Sports Science', icon: '🏃', templates: ['professional', 'modern'] },
  
  // ============================================
  // SCIENCE & RESEARCH
  // ============================================
  { id: 'geology', name: 'Geology / Geologist', icon: '🗻', templates: ['professional', 'classic'] },
  { id: 'research', name: 'Research Scientist', icon: '🔬', templates: ['professional', 'modern'] },
  { id: 'biotechnology', name: 'Biotechnology', icon: '🧬', templates: ['technical', 'modern'] },
  { id: 'environmental-science', name: 'Environmental Science', icon: '🌍', templates: ['professional', 'clean'] },
  { id: 'physics', name: 'Physics', icon: '⚛️', templates: ['academic', 'professional'] },
  { id: 'chemistry', name: 'Chemistry', icon: '🧫', templates: ['technical', 'modern'] },
  { id: 'biology', name: 'Biology', icon: '🧬', templates: ['professional', 'clean'] },
  
  // ============================================
  // FINANCE & ECONOMICS (Existing + New)
  // ============================================
  { id: 'finance', name: 'Finance / Banking', icon: '💰', templates: ['professional', 'corporate'] },
  { id: 'economics', name: 'Economics / Economist', icon: '📈', templates: ['professional', 'corporate'] },
  { id: 'accounting', name: 'Accounting / CA', icon: '📊', templates: ['professional', 'corporate'] },
  { id: 'investment-banking', name: 'Investment Banking', icon: '🏦', templates: ['corporate', 'professional'] },
  { id: 'wealth-management', name: 'Wealth Management', icon: '💎', templates: ['professional', 'corporate'] },
  { id: 'fintech', name: 'FinTech', icon: '📱', templates: ['modern', 'minimal'] },
  { id: 'audit', name: 'Audit & Assurance', icon: '🔍', templates: ['professional', 'corporate'] },
  
  // NEW: Finance Specialties
  { id: 'actuarial-science', name: 'Actuarial Science', icon: '📊', templates: ['professional', 'corporate'] },
  { id: 'risk-management', name: 'Risk Management', icon: '⚠️', templates: ['professional', 'corporate'] },
  { id: 'insurance', name: 'Insurance', icon: '🛡️', templates: ['professional', 'corporate'] },
  { id: 'real-estate-investment', name: 'Real Estate Investment', icon: '🏠', templates: ['professional', 'corporate'] },
  { id: 'property-management', name: 'Property Management', icon: '🏢', templates: ['professional', 'clean'] },
  { id: 'impact-investing', name: 'Impact Investing', icon: '🌱', templates: ['professional', 'modern'] },
  { id: 'behavioral-economics', name: 'Behavioral Economics', icon: '🧠', templates: ['academic', 'professional'] },
  
  // ============================================
  // BUSINESS & MANAGEMENT (Existing + New)
  // ============================================
  { id: 'hr', name: 'Human Resources', icon: '👥', templates: ['professional', 'modern'] },
  { id: 'project-management', name: 'Project Management', icon: '📊', templates: ['modern', 'minimal'] },
  { id: 'product-management', name: 'Product Management', icon: '📱', templates: ['modern', 'minimal'] },
  { id: 'business-analyst', name: 'Business Analyst', icon: '📉', templates: ['professional', 'modern'] },
  { id: 'operations', name: 'Operations Management', icon: '⚙️', templates: ['professional', 'clean'] },
  { id: 'consulting', name: 'Management Consulting', icon: '🎯', templates: ['professional', 'corporate'] },
  { id: 'entrepreneurship', name: 'Entrepreneurship', icon: '🚀', templates: ['modern', 'bold'] },
  
  // NEW: Business Specialties
  { id: 'change-management', name: 'Change Management', icon: '🔄', templates: ['professional', 'corporate'] },
  { id: 'organizational-development', name: 'Organizational Development', icon: '🏛️', templates: ['professional', 'corporate'] },
  { id: 'talent-development', name: 'Talent Development', icon: '🌟', templates: ['professional', 'modern'] },
  { id: 'performance-management', name: 'Performance Management', icon: '📈', templates: ['professional', 'corporate'] },
  { id: 'workforce-planning', name: 'Workforce Planning', icon: '👥', templates: ['professional', 'corporate'] },
  { id: 'diversity-equity-inclusion', name: 'Diversity, Equity & Inclusion', icon: '🌈', templates: ['professional', 'modern'] },
  { id: 'corporate-development', name: 'Corporate Development', icon: '📈', templates: ['professional', 'corporate'] },
  { id: 'strategy-consulting', name: 'Strategy Consulting', icon: '🎯', templates: ['professional', 'corporate'] },
  { id: 'it-consulting', name: 'IT Consulting', icon: '💻', templates: ['professional', 'technical'] },
  { id: 'brand-consulting', name: 'Brand Consulting', icon: '🏷️', templates: ['professional', 'creative'] },
  { id: 'digital-transformation', name: 'Digital Transformation', icon: '🔄', templates: ['modern', 'professional'] },
  { id: 'process-improvement', name: 'Process Improvement', icon: '📊', templates: ['professional', 'clean'] },
  { id: 'lean-six-sigma', name: 'Lean Six Sigma', icon: '📉', templates: ['professional', 'technical'] },
  { id: 'quality-management', name: 'Quality Management', icon: '✅', templates: ['professional', 'corporate'] },
  { id: 'compliance-management', name: 'Compliance Management', icon: '📋', templates: ['professional', 'corporate'] },
  { id: 'corporate-governance', name: 'Corporate Governance', icon: '🏛️', templates: ['professional', 'corporate'] },
  { id: 'board-governance', name: 'Board Governance', icon: '👔', templates: ['professional', 'corporate'] },
  { id: 'facilities-management', name: 'Facilities Management', icon: '🏢', templates: ['professional', 'clean'] },
  { id: 'event-management', name: 'Event Management', icon: '🎪', templates: ['professional', 'creative'] },
  
  // ============================================
  // SALES & MARKETING (Existing + New)
  // ============================================
  { id: 'sales', name: 'Sales', icon: '📈', templates: ['modern', 'bold'] },
  { id: 'marketing', name: 'Marketing', icon: '📢', templates: ['creative', 'modern'] },
  { id: 'digital-marketing', name: 'Digital Marketing', icon: '📱', templates: ['modern', 'creative'] },
  { id: 'seo', name: 'SEO / SEM', icon: '🔍', templates: ['modern', 'minimal'] },
  { id: 'brand-management', name: 'Brand Management', icon: '🏷️', templates: ['creative', 'professional'] },
  
  // NEW: Marketing Specialties
  { id: 'content-marketing', name: 'Content Marketing', icon: '✍️', templates: ['creative', 'modern'] },
  { id: 'social-media-management', name: 'Social Media Management', icon: '📱', templates: ['creative', 'modern'] },
  { id: 'email-marketing', name: 'Email Marketing', icon: '📧', templates: ['modern', 'clean'] },
  { id: 'influencer-marketing', name: 'Influencer Marketing', icon: '⭐', templates: ['creative', 'modern'] },
  { id: 'account-based-marketing', name: 'Account-Based Marketing', icon: '🎯', templates: ['professional', 'modern'] },
  { id: 'growth-marketing', name: 'Growth Marketing', icon: '📈', templates: ['modern', 'creative'] },
  { id: 'product-marketing', name: 'Product Marketing', icon: '📱', templates: ['modern', 'professional'] },
  
  // ============================================
  // EDUCATION (Existing + New)
  // ============================================
  { id: 'education', name: 'Education / Teaching', icon: '📚', templates: ['classic', 'clean'] },
  { id: 'academic-research', name: 'Academic Research', icon: '📖', templates: ['academic', 'professional'] },
  { id: 'university-professor', name: 'University Professor', icon: '🎓', templates: ['academic', 'classic'] },
  { id: 'online-teaching', name: 'Online Teaching', icon: '💻', templates: ['modern', 'clean'] },
  
  // NEW: Education Specialties
  { id: 'educational-leadership', name: 'Educational Leadership', icon: '🏫', templates: ['professional', 'classic'] },
  { id: 'special-education', name: 'Special Education', icon: '🧩', templates: ['professional', 'clean'] },
  { id: 'early-childhood-education', name: 'Early Childhood Education', icon: '🧸', templates: ['professional', 'clean'] },
  { id: 'montessori-education', name: 'Montessori Education', icon: '🎨', templates: ['professional', 'clean'] },
  { id: 'stem-education', name: 'STEM Education', icon: '🔬', templates: ['professional', 'modern'] },
  { id: 'language-education', name: 'Language Education', icon: '🌍', templates: ['professional', 'clean'] },
  { id: 'translation', name: 'Translation', icon: '🌐', templates: ['professional', 'classic'] },
  { id: 'interpretation', name: 'Interpretation', icon: '🗣️', templates: ['professional', 'clean'] },
  { id: 'localization', name: 'Localization', icon: '🌍', templates: ['professional', 'modern'] },
  
  // ============================================
  // CREATIVE & DESIGN (Existing + New)
  // ============================================
  { id: 'creative', name: 'Creative / Design', icon: '🎨', templates: ['creative', 'modern'] },
  { id: 'ui-ux', name: 'UI/UX Design', icon: '🎨', templates: ['creative', 'modern', 'minimal'] },
  { id: 'graphic-design', name: 'Graphic Design', icon: '✏️', templates: ['creative', 'modern'] },
  { id: 'animation', name: 'Animation & VFX', icon: '🎬', templates: ['creative', 'modern'] },
  { id: 'photography', name: 'Photography', icon: '📷', templates: ['creative', 'minimal'] },
  { id: 'writing', name: 'Writing & Content', icon: '✍️', templates: ['classic', 'clean'] },
  
  // NEW: Design Specialties
  { id: 'ux-research', name: 'UX Research', icon: '🔍', templates: ['creative', 'modern'] },
  { id: 'game-development', name: 'Game Development', icon: '🎮', templates: ['creative', 'technical'] },
  { id: 'game-design', name: 'Game Design', icon: '🕹️', templates: ['creative', 'modern'] },
  { id: 'sound-design', name: 'Sound Design', icon: '🎵', templates: ['creative', 'modern'] },
  { id: 'motion-graphics', name: 'Motion Graphics', icon: '🎞️', templates: ['creative', 'modern'] },
  { id: 'vfx', name: 'Visual Effects (VFX)', icon: '🎥', templates: ['creative', 'technical'] },
  { id: '3d-modeling', name: '3D Modeling', icon: '📐', templates: ['creative', 'technical'] },
  { id: 'product-design', name: 'Product Design', icon: '📱', templates: ['creative', 'modern'] },
  { id: 'service-design', name: 'Service Design', icon: '🔄', templates: ['creative', 'professional'] },
  { id: 'industrial-design', name: 'Industrial Design', icon: '🏭', templates: ['creative', 'technical'] },
  { id: 'fashion-design', name: 'Fashion Design', icon: '👗', templates: ['creative', 'modern'] },
  { id: 'interior-design', name: 'Interior Design', icon: '🛋️', templates: ['creative', 'professional'] },
  { id: 'landscape-architecture', name: 'Landscape Architecture', icon: '🌳', templates: ['creative', 'professional'] },
  
  // ============================================
  // LEGAL (Existing + New)
  // ============================================
  { id: 'legal', name: 'Legal / Lawyer', icon: '⚖️', templates: ['professional', 'classic'] },
  { id: 'corporate-law', name: 'Corporate Law', icon: '🏢', templates: ['professional', 'corporate'] },
  { id: 'criminal-law', name: 'Criminal Law', icon: '👮', templates: ['professional', 'classic'] },
  
  // NEW: Legal Specialties
  { id: 'mediation', name: 'Mediation', icon: '🤝', templates: ['professional', 'clean'] },
  { id: 'conflict-resolution', name: 'Conflict Resolution', icon: '✌️', templates: ['professional', 'clean'] },
  { id: 'compliance', name: 'Compliance', icon: '📋', templates: ['professional', 'corporate'] },
  
  // ============================================
  // REAL ESTATE & CONSTRUCTION
  // ============================================
  { id: 'real-estate', name: 'Real Estate', icon: '🏠', templates: ['professional', 'modern'] },
  { id: 'construction', name: 'Construction Management', icon: '🏗️', templates: ['professional', 'technical'] },
  { id: 'architecture', name: 'Architecture', icon: '🏛️', templates: ['creative', 'professional'] },
  
  // ============================================
  // HOSPITALITY & TOURISM
  // ============================================
  { id: 'hospitality', name: 'Hospitality Management', icon: '🏨', templates: ['professional', 'clean'] },
  { id: 'tourism', name: 'Tourism & Travel', icon: '🌴', templates: ['creative', 'modern'] },
  { id: 'culinary', name: 'Culinary / Chef', icon: '🍳', templates: ['creative', 'professional'] },
  
  // NEW: Hospitality Specialties
  { id: 'event-planning', name: 'Event Planning', icon: '🎪', templates: ['professional', 'creative'] },
  { id: 'wellness-coaching', name: 'Wellness Coaching', icon: '🧘', templates: ['professional', 'clean'] },
  { id: 'fitness-management', name: 'Fitness Management', icon: '💪', templates: ['professional', 'modern'] },
  
  // ============================================
  // GOVERNMENT & PUBLIC SERVICE
  // ============================================
  { id: 'government', name: 'Government Services', icon: '🏛️', templates: ['professional', 'classic'] },
  { id: 'public-administration', name: 'Public Administration', icon: '📋', templates: ['professional', 'clean'] },
  { id: 'nonprofit', name: 'Non-Profit / NGO', icon: '🤝', templates: ['professional', 'modern'] },
  
  // NEW: Government Specialties
  { id: 'public-policy', name: 'Public Policy', icon: '📜', templates: ['professional', 'corporate'] },
  { id: 'international-relations', name: 'International Relations', icon: '🌍', templates: ['professional', 'corporate'] },
  { id: 'foreign-service', name: 'Foreign Service', icon: '🌐', templates: ['professional', 'classic'] },
  { id: 'emergency-management', name: 'Emergency Management', icon: '🚨', templates: ['professional', 'clean'] },
  { id: 'disaster-recovery', name: 'Disaster Recovery', icon: '🔄', templates: ['professional', 'modern'] },
  { id: 'humanitarian-aid', name: 'Humanitarian Aid', icon: '🤲', templates: ['professional', 'clean'] },
  { id: 'immigration-services', name: 'Immigration Services', icon: '🛂', templates: ['professional', 'clean'] },
  { id: 'community-organizing', name: 'Community Organizing', icon: '👥', templates: ['professional', 'modern'] },
  { id: 'civic-engagement', name: 'Civic Engagement', icon: '🗳️', templates: ['professional', 'clean'] },
  { id: 'international-development', name: 'International Development', icon: '🌍', templates: ['professional', 'modern'] },
  { id: 'trade-relations', name: 'Trade Relations', icon: '📊', templates: ['professional', 'corporate'] },
  
  // ============================================
  // MEDIA & COMMUNICATIONS
  // ============================================
  { id: 'journalism', name: 'Journalism', icon: '📰', templates: ['classic', 'professional'] },
  { id: 'public-relations', name: 'Public Relations', icon: '📢', templates: ['modern', 'creative'] },
  
  // NEW: Media Specialties
  { id: 'corporate-communications', name: 'Corporate Communications', icon: '📢', templates: ['professional', 'corporate'] },
  { id: 'internal-communications', name: 'Internal Communications', icon: '💬', templates: ['professional', 'modern'] },
  { id: 'reputation-management', name: 'Reputation Management', icon: '⭐', templates: ['professional', 'modern'] },
  { id: 'crisis-communications', name: 'Crisis Communications', icon: '⚠️', templates: ['professional', 'corporate'] },
  
  // ============================================
  // SPORTS & FITNESS
  // ============================================
  { id: 'sports', name: 'Sports Management', icon: '⚽', templates: ['modern', 'bold'] },
  { id: 'fitness', name: 'Fitness Training', icon: '💪', templates: ['modern', 'clean'] },
  { id: 'nutrition', name: 'Nutrition', icon: '🥗', templates: ['professional', 'clean'] },
  
  // ============================================
  // AGRICULTURE & ENVIRONMENT
  // ============================================
  { id: 'agriculture', name: 'Agriculture', icon: '🌾', templates: ['professional', 'clean'] },
  { id: 'environmental', name: 'Environmental Science', icon: '🌿', templates: ['professional', 'modern'] },
  { id: 'forestry', name: 'Forestry', icon: '🌲', templates: ['professional', 'clean'] },
  
  // NEW: Agriculture Specialties
  { id: 'agtech', name: 'AgTech', icon: '🌱', templates: ['modern', 'technical'] },
  { id: 'food-safety', name: 'Food Safety', icon: '🛡️', templates: ['professional', 'clean'] },
  { id: 'biosecurity', name: 'Biosecurity', icon: '🔬', templates: ['professional', 'technical'] },
  
  // ============================================
  // MISCELLANEOUS
  // ============================================
  { id: 'entry-level', name: 'Entry Level / Fresher', icon: '🌟', templates: ['modern', 'minimal', 'clean'] },
  { id: 'executive', name: 'Executive / C-Suite', icon: '👔', templates: ['corporate', 'professional'] },
  { id: 'remote-work', name: 'Remote Work', icon: '🏠', templates: ['modern', 'minimal'] },
  { id: 'freelance', name: 'Freelance', icon: '💼', templates: ['creative', 'modern'] },
  
  // NEW: Social Impact
  { id: 'social-entrepreneurship', name: 'Social Entrepreneurship', icon: '🌱', templates: ['modern', 'professional'] },
  { id: 'corporate-social-responsibility', name: 'Corporate Social Responsibility', icon: '🌍', templates: ['professional', 'corporate'] },
  { id: 'esg', name: 'Environmental, Social & Governance (ESG)', icon: '🌿', templates: ['professional', 'corporate'] },
  { id: 'impact-measurement', name: 'Impact Measurement', icon: '📊', templates: ['professional', 'modern'] },
  { id: 'grant-writing', name: 'Grant Writing', icon: '✍️', templates: ['professional', 'clean'] },
  
  // NEW: Trades & Vocational
  { id: 'electrician', name: 'Electrician', icon: '⚡', templates: ['professional', 'clean'] },
  { id: 'plumbing', name: 'Plumbing', icon: '🔧', templates: ['professional', 'clean'] },
  { id: 'welding', name: 'Welding', icon: '🔥', templates: ['professional', 'technical'] },
  { id: 'carpentry', name: 'Carpentry', icon: '🪚', templates: ['professional', 'clean'] },
  { id: 'hvac', name: 'HVAC', icon: '❄️', templates: ['professional', 'technical'] },
  { id: 'automotive-technician', name: 'Automotive Technician', icon: '🚗', templates: ['professional', 'technical'] },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export const getIndustryById = (id) => {
  if (!id) return null;
  return industries.find(i => i.id === id) || null;
};

export const getTemplatesForIndustry = (industryId) => {
  const industry = getIndustryById(industryId);
  return industry?.templates || ['modern', 'professional', 'clean'];
};

export const getIndustriesByCategory = (category) => {
  // This is a simplified version – you can expand based on your needs
  return industries.filter(i => i.id.includes(category));
};

// ============================================
// TEMPLATE STYLES
// ============================================

export const templateStyles = {
  modern: {
    name: 'Modern',
    colors: { primary: '#2563EB', secondary: '#1E40AF', accent: '#3B82F6' },
    fonts: { heading: 'Inter', body: 'Inter' }
  },
  professional: {
    name: 'Professional',
    colors: { primary: '#1F2937', secondary: '#374151', accent: '#4B5563' },
    fonts: { heading: 'Poppins', body: 'Open Sans' }
  },
  classic: {
    name: 'Classic',
    colors: { primary: '#000000', secondary: '#4B5563', accent: '#6B7280' },
    fonts: { heading: 'Times New Roman', body: 'Georgia' }
  },
  clean: {
    name: 'Clean',
    colors: { primary: '#059669', secondary: '#047857', accent: '#10B981' },
    fonts: { heading: 'Montserrat', body: 'Lato' }
  },
  creative: {
    name: 'Creative',
    colors: { primary: '#7C3AED', secondary: '#6D28D9', accent: '#8B5CF6' },
    fonts: { heading: 'Poppins', body: 'Nunito' }
  },
  technical: {
    name: 'Technical',
    colors: { primary: '#0EA5E9', secondary: '#0284C7', accent: '#38BDF8' },
    fonts: { heading: 'Fira Code', body: 'Source Sans Pro' }
  },
  corporate: {
    name: 'Corporate',
    colors: { primary: '#0F172A', secondary: '#334155', accent: '#475569' },
    fonts: { heading: 'Playfair Display', body: 'Lato' }
  },
  bold: {
    name: 'Bold',
    colors: { primary: '#DC2626', secondary: '#991B1B', accent: '#EF4444' },
    fonts: { heading: 'Oswald', body: 'Roboto' }
  },
  academic: {
    name: 'Academic',
    colors: { primary: '#2D3748', secondary: '#4A5568', accent: '#718096' },
    fonts: { heading: 'Playfair Display', body: 'Merriweather' }
  },
  minimal: {
    name: 'Minimal',
    colors: { primary: '#6B7280', secondary: '#9CA3AF', accent: '#D1D5DB' },
    fonts: { heading: 'Inter', body: 'Lato' }
  },
  legal: {
    name: 'Legal',
    colors: { primary: '#1a1a2e', secondary: '#16213e', accent: '#0f3460' },
    fonts: { heading: 'Playfair Display', body: 'Lato' }
  },
  engineering: {
    name: 'Engineering',
    colors: { primary: '#0A2647', secondary: '#144272', accent: '#205295' },
    fonts: { heading: 'Fira Code', body: 'Roboto' }
  }
};