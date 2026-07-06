import React from 'react';
import { templateStyles, getIndustryById } from '../../utils/industries';

const ResumePreview = ({ data, industry, templateStyle, activeTab, coverLetterData }) => {
  const style = templateStyles[templateStyle] || templateStyles.modern;

  const getIndustrySpecificSummary = () => {
    const summaries = {
      // ============================================
      // TECHNOLOGY & DIGITAL
      // ============================================
      tech: "Innovative software engineer with expertise in full-stack development, cloud architecture, and agile methodologies. Proven track record of delivering scalable solutions that drive business growth.",
      'data-science': "Data scientist with strong analytical skills and expertise in machine learning, statistical modeling, and big data technologies.",
      cybersecurity: "Cybersecurity specialist with experience in threat detection, penetration testing, and security compliance.",
      devops: "DevOps engineer skilled in CI/CD pipelines, infrastructure as code, and cloud platforms.",
      'artificial-intelligence': "AI specialist with expertise in machine learning, deep learning, and neural networks. Passionate about building intelligent systems that solve real-world problems.",
      'data-engineering': "Data engineer with expertise in building scalable data pipelines, ETL processes, and data warehousing solutions.",
      'data-architecture': "Data architect specializing in designing robust data infrastructure, data modeling, and database optimization.",
      'data-governance': "Data governance professional with expertise in data quality, data lineage, and regulatory compliance.",
      'data-privacy': "Data privacy expert with deep knowledge of GDPR, CCPA, and global privacy regulations.",
      'generative-ai': "Generative AI specialist with expertise in LLMs, prompt engineering, and AI content generation.",
      'conversational-ai': "Conversational AI developer with experience building chatbots, voice assistants, and NLP applications.",
      nlp: "Natural Language Processing expert with expertise in text analysis, sentiment analysis, and language models.",
      'computer-vision': "Computer vision engineer with expertise in image recognition, object detection, and video analytics.",
      'predictive-analytics': "Predictive analytics professional with expertise in forecasting, statistical modeling, and data visualization.",
      
      // ============================================
      // EMERGING TECH
      // ============================================
      blockchain: "Blockchain developer with expertise in smart contracts, DeFi, and Web3 technologies.",
      robotics: "Robotics engineer with expertise in automation, control systems, and robotic process automation.",
      iot: "IoT specialist with expertise in connected devices, sensor networks, and industrial IoT solutions.",
      'edge-computing': "Edge computing professional with expertise in distributed systems, fog computing, and real-time data processing.",
      'quantum-computing': "Quantum computing researcher with expertise in quantum algorithms, qubit systems, and quantum information theory.",
      'ar-vr': "AR/VR developer with expertise in immersive experiences, 3D rendering, and spatial computing.",
      'space-tech': "Space technology professional with expertise in satellite systems, aerospace engineering, and space exploration.",
      nanotechnology: "Nanotechnology researcher with expertise in nanomaterials, molecular engineering, and nano-scale systems.",

      // ============================================
      // AVIATION & TRANSPORT
      // ============================================
      aviation: "Licensed commercial pilot with extensive flight experience and strong focus on safety.",
      logistics: "Supply chain professional with expertise in logistics optimization, inventory management, and vendor relations.",

      // ============================================
      // HEALTHCARE (Existing + New Specialties)
      // ============================================
      healthcare: "Board-certified physician with comprehensive clinical experience and patient-centered approach.",
      nursing: "Registered nurse with strong clinical skills and compassionate patient care.",
      pharmacy: "Licensed pharmacist with expertise in medication management, patient counseling, and regulatory compliance.",
      dentistry: "Experienced dentist skilled in preventive care, restorative procedures, and patient communication.",
      veterinary: "Compassionate veterinarian with expertise in animal health, surgery, and preventive medicine.",
      'public-health': "Public health professional with expertise in epidemiology, health promotion, and community health programs.",
      epidemiology: "Epidemiologist with expertise in disease surveillance, outbreak investigation, and public health research.",
      'clinical-research': "Clinical research professional with expertise in clinical trials, regulatory compliance, and data analysis.",
      'biomedical-engineering': "Biomedical engineer with expertise in medical devices, prosthetics, and healthcare technology.",
      genetics: "Geneticist with expertise in genomics, molecular biology, and genetic counseling.",
      neuroscience: "Neuroscientist with expertise in brain research, neural networks, and cognitive science.",
      'physical-therapy': "Physical therapist with expertise in rehabilitation, movement science, and patient care.",
      'occupational-therapy': "Occupational therapist with expertise in helping patients regain independence and daily living skills.",
      'speech-therapy': "Speech therapist with expertise in communication disorders, language development, and swallowing therapy.",
      audiology: "Audiologist with expertise in hearing assessment, hearing aids, and auditory rehabilitation.",
      optometry: "Optometrist with expertise in vision care, eye exams, and corrective lenses.",
      radiology: "Radiologist with expertise in medical imaging, diagnostic radiology, and interventional procedures.",
      cardiology: "Cardiologist with expertise in heart disease, cardiac imaging, and interventional cardiology.",
      neurology: "Neurologist with expertise in nervous system disorders, stroke care, and neurological rehabilitation.",
      oncology: "Oncologist with expertise in cancer treatment, chemotherapy, and radiation therapy.",
      pediatrics: "Pediatrician with expertise in child health, developmental pediatrics, and adolescent medicine.",
      geriatrics: "Geriatrician with expertise in elderly care, age-related diseases, and geriatric assessment.",
      psychiatry: "Psychiatrist with expertise in mental health, psychopharmacology, and psychotherapy.",
      psychology: "Psychologist with expertise in mental health assessment, therapy, and behavioral interventions.",
      counseling: "Counselor with expertise in mental health support, crisis intervention, and therapeutic counseling.",
      'social-work': "Social worker with expertise in community support, case management, and social services.",

      // ============================================
      // ENGINEERING (Existing + New)
      // ============================================
      engineering: "Results-driven engineer with strong analytical and problem-solving skills.",
      'civil-engineering': "Civil engineer specializing in infrastructure design, construction management, and structural analysis.",
      'mechanical-engineering': "Mechanical engineer with expertise in CAD design, thermal systems, and manufacturing processes.",
      'electrical-engineering': "Electrical engineer skilled in circuit design, power systems, and control systems.",
      'chemical-engineering': "Chemical engineer specializing in process optimization, quality control, and safety management.",
      'petroleum-engineering': "Petroleum engineer with expertise in reservoir evaluation, drilling operations, and production optimization.",
      'environmental-engineering': "Environmental engineer with expertise in sustainability, pollution control, and environmental impact assessment.",
      'renewable-energy': "Renewable energy professional with expertise in solar, wind, and sustainable energy systems.",
      'marine-biology': "Marine biologist with expertise in marine ecosystems, conservation, and aquatic research.",
      astronomy: "Astronomer with expertise in celestial observation, astrophysics, and space exploration.",
      'materials-science': "Materials scientist with expertise in material properties, nanotechnology, and advanced materials.",
      'food-science': "Food scientist with expertise in food safety, product development, and quality assurance.",
      'nutrition-science': "Nutrition scientist with expertise in dietary planning, nutritional research, and health promotion.",
      'sports-science': "Sports scientist with expertise in exercise physiology, sports performance, and athlete optimization.",

      // ============================================
      // SCIENCE & RESEARCH
      // ============================================
      geology: "Professional geologist with extensive field experience in mineral exploration, geological mapping, and environmental assessment.",
      research: "Research scientist with expertise in experimental design, data analysis, and scientific writing.",
      biotechnology: "Biotechnologist skilled in molecular biology, genetic engineering, and laboratory techniques.",
      'environmental-science': "Environmental scientist specializing in ecosystem assessment, pollution control, and sustainability initiatives.",
      physics: "Physicist with strong theoretical and experimental background.",
      chemistry: "Analytical chemist with expertise in spectroscopy, chromatography, and quality control.",
      biology: "Biologist specializing in molecular biology, genetics, and microbiology.",

      // ============================================
      // FINANCE & ECONOMICS (Existing + New)
      // ============================================
      finance: "Finance professional with expertise in financial analysis, portfolio management, and risk assessment.",
      economics: "Economist with strong analytical skills and expertise in econometric modeling, policy analysis, and market research.",
      accounting: "Chartered Accountant (CA) with expertise in financial reporting, tax planning, and audit compliance.",
      'investment-banking': "Investment banking professional skilled in financial modeling, M&A transactions, and valuation.",
      'wealth-management': "Wealth manager with expertise in financial planning, investment strategies, and client relationship management.",
      fintech: "Fintech professional combining financial expertise with technology innovation.",
      audit: "Audit professional with expertise in risk assessment, internal controls, and compliance auditing.",
      'actuarial-science': "Actuary with expertise in risk analysis, insurance modeling, and statistical forecasting.",
      'risk-management': "Risk management professional with expertise in enterprise risk, compliance, and mitigation strategies.",
      insurance: "Insurance professional with expertise in underwriting, claims management, and risk assessment.",
      'real-estate-investment': "Real estate investment professional with expertise in property valuation, market analysis, and portfolio management.",
      'property-management': "Property manager with expertise in real estate operations, tenant relations, and facility management.",
      'impact-investing': "Impact investing professional with expertise in ESG investing, social impact, and sustainable finance.",
      'behavioral-economics': "Behavioral economist with expertise in decision-making, cognitive biases, and economic psychology.",

      // ============================================
      // BUSINESS & MANAGEMENT (Existing + New)
      // ============================================
      hr: "Strategic HR professional with expertise in talent acquisition, employee relations, and organizational development.",
      'project-management': "Certified Project Manager (PMP) with proven success in leading cross-functional teams.",
      'product-management': "Product manager with expertise in product strategy, user research, and go-to-market execution.",
      'business-analyst': "Business analyst skilled in requirements gathering, process improvement, and data analysis.",
      operations: "Operations manager with expertise in process optimization, supply chain management, and team leadership.",
      consulting: "Management consultant with strong analytical and problem-solving skills.",
      entrepreneurship: "Entrepreneur with successful track record of launching and scaling businesses.",
      'change-management': "Change management professional with expertise in organizational transformation, stakeholder engagement, and change readiness.",
      'organizational-development': "Organizational development specialist with expertise in culture transformation, talent development, and leadership coaching.",
      'talent-development': "Talent development professional with expertise in learning & development, career coaching, and employee growth.",
      'performance-management': "Performance management expert with expertise in goal setting, performance reviews, and feedback systems.",
      'workforce-planning': "Workforce planning specialist with expertise in talent strategy, succession planning, and workforce analytics.",
      'diversity-equity-inclusion': "DEI professional with expertise in creating inclusive workplaces, equity strategies, and belonging initiatives.",
      'corporate-development': "Corporate development professional with expertise in M&A, strategic partnerships, and business growth.",
      'strategy-consulting': "Strategy consultant with expertise in business strategy, market analysis, and strategic planning.",
      'it-consulting': "IT consultant with expertise in technology strategy, digital transformation, and IT operations.",
      'brand-consulting': "Brand consultant with expertise in brand strategy, positioning, and brand identity development.",
      'digital-transformation': "Digital transformation leader with expertise in technology adoption, process digitization, and change enablement.",
      'process-improvement': "Process improvement specialist with expertise in workflow optimization, Lean methodologies, and operational efficiency.",
      'lean-six-sigma': "Lean Six Sigma professional with expertise in process excellence, waste reduction, and quality improvement.",
      'quality-management': "Quality management professional with expertise in quality assurance, compliance, and continuous improvement.",
      'compliance-management': "Compliance manager with expertise in regulatory compliance, risk assessment, and policy implementation.",
      'corporate-governance': "Corporate governance professional with expertise in board advisory, governance frameworks, and shareholder relations.",
      'board-governance': "Board governance specialist with expertise in board effectiveness, governance best practices, and director training.",
      'facilities-management': "Facilities manager with expertise in building operations, maintenance, and workplace services.",
      'event-management': "Event management professional with expertise in event planning, logistics, and production.",

      // ============================================
      // SALES & MARKETING (Existing + New)
      // ============================================
      sales: "High-performing sales professional with track record of exceeding targets.",
      marketing: "Marketing professional with expertise in brand strategy, campaign management, and market research.",
      'digital-marketing': "Digital marketing specialist skilled in SEO, SEM, social media, and email marketing.",
      seo: "SEO expert with proven track record of improving search rankings and organic traffic.",
      'brand-management': "Brand manager with expertise in brand strategy, positioning, and identity development.",
      'content-marketing': "Content marketing specialist with expertise in content strategy, storytelling, and audience engagement.",
      'social-media-management': "Social media manager with expertise in content strategy, community engagement, and platform analytics.",
      'email-marketing': "Email marketing specialist with expertise in campaign design, automation, and conversion optimization.",
      'influencer-marketing': "Influencer marketing professional with expertise in influencer relations, campaign management, and brand partnerships.",
      'account-based-marketing': "Account-based marketing specialist with expertise in targeted campaigns, personalization, and account engagement.",
      'growth-marketing': "Growth marketer with expertise in acquisition, retention, and revenue growth strategies.",
      'product-marketing': "Product marketer with expertise in product launches, positioning, and go-to-market strategy.",

      // ============================================
      // EDUCATION (Existing + New)
      // ============================================
      education: "Dedicated educator passionate about student success and innovative teaching methods.",
      'academic-research': "Academic researcher with expertise in research methodology, grant writing, and publication.",
      'university-professor': "University professor with extensive teaching experience and research contributions.",
      'online-teaching': "Online education specialist skilled in virtual instruction, content development, and learning management systems.",
      'educational-leadership': "Educational leader with expertise in school administration, curriculum development, and educational policy.",
      'special-education': "Special education teacher with expertise in inclusive education, individual education plans, and adaptive teaching.",
      'early-childhood-education': "Early childhood educator with expertise in child development, play-based learning, and preschool education.",
      'montessori-education': "Montessori educator with expertise in Montessori method, child-centered learning, and developmental education.",
      'stem-education': "STEM educator with expertise in science, technology, engineering, and math instruction.",
      'language-education': "Language educator with expertise in second language acquisition, ESL, and multilingual education.",
      translation: "Translator with expertise in language translation, localization, and cultural adaptation.",
      interpretation: "Interpreter with expertise in consecutive and simultaneous interpretation across multiple languages.",
      localization: "Localization specialist with expertise in adapting content, products, and services for global markets.",

      // ============================================
      // CREATIVE & DESIGN (Existing + New)
      // ============================================
      creative: "Creative professional with strong design sensibility and technical skills.",
      'ui-ux': "UI/UX designer passionate about creating intuitive and beautiful digital experiences.",
      'graphic-design': "Graphic designer with expertise in branding, typography, and digital illustration.",
      animation: "Animation and VFX artist skilled in 3D modeling, character animation, and visual effects.",
      photography: "Professional photographer with expertise in portrait, commercial, and event photography.",
      writing: "Content writer and copywriter with expertise in SEO writing, blog posts, and marketing copy.",
      'ux-research': "UX researcher with expertise in user research, usability testing, and user-centered design.",
      'game-development': "Game developer with expertise in game design, Unity, and interactive entertainment.",
      'game-design': "Game designer with expertise in game mechanics, level design, and player experience.",
      'sound-design': "Sound designer with expertise in audio production, sound effects, and music composition.",
      'motion-graphics': "Motion graphics artist with expertise in animation, visual effects, and dynamic design.",
      vfx: "VFX artist with expertise in visual effects, compositing, and post-production.",
      '3d-modeling': "3D modeling specialist with expertise in 3D design, rendering, and digital sculpting.",
      'product-design': "Product designer with expertise in product development, prototyping, and user experience.",
      'service-design': "Service designer with expertise in service blueprinting, customer journey mapping, and experience design.",
      'industrial-design': "Industrial designer with expertise in product design, manufacturing, and ergonomics.",
      'fashion-design': "Fashion designer with expertise in apparel design, textiles, and fashion trends.",
      'interior-design': "Interior designer with expertise in space planning, color theory, and architectural design.",
      'landscape-architecture': "Landscape architect with expertise in outdoor space design, environmental planning, and sustainable landscapes.",

      // ============================================
      // LEGAL (Existing + New)
      // ============================================
      legal: "Licensed attorney with expertise in legal research, case preparation, and client advocacy.",
      'corporate-law': "Corporate lawyer specializing in business law, contracts, and compliance.",
      'criminal-law': "Criminal defense attorney with courtroom experience and strong advocacy skills.",
      mediation: "Mediator with expertise in conflict resolution, negotiation, and dispute management.",
      'conflict-resolution': "Conflict resolution specialist with expertise in mediation, negotiation, and peacebuilding.",
      compliance: "Compliance professional with expertise in regulatory compliance, risk management, and ethics.",

      // ============================================
      // REAL ESTATE & CONSTRUCTION
      // ============================================
      'real-estate': "Real estate professional with expertise in property valuation, market analysis, and client representation.",
      construction: "Construction manager with expertise in project planning, budget management, and team coordination.",
      architecture: "Licensed architect with expertise in design development, building codes, and project management.",

      // ============================================
      // HOSPITALITY & TOURISM
      // ============================================
      hospitality: "Hospitality professional with expertise in operations management, guest relations, and team leadership.",
      tourism: "Tourism specialist with expertise in destination marketing, travel planning, and customer experience.",
      culinary: "Professional chef with expertise in menu development, kitchen management, and culinary innovation.",
      'event-planning': "Event planner with expertise in event coordination, logistics, and client management.",
      'wellness-coaching': "Wellness coach with expertise in holistic health, lifestyle coaching, and wellness programs.",
      'fitness-management': "Fitness manager with expertise in gym operations, fitness programs, and client training.",

      // ============================================
      // GOVERNMENT & PUBLIC SERVICE
      // ============================================
      government: "Government service professional with expertise in public policy, program management, and stakeholder relations.",
      'public-administration': "Public administration professional skilled in policy implementation, budget management, and community engagement.",
      nonprofit: "Nonprofit professional passionate about social impact. Expertise in program development, fundraising, and community outreach.",
      'public-policy': "Public policy professional with expertise in policy analysis, legislative affairs, and government relations.",
      'international-relations': "International relations specialist with expertise in global affairs, diplomacy, and international cooperation.",
      'foreign-service': "Foreign service officer with expertise in diplomacy, international relations, and consular services.",
      'emergency-management': "Emergency management professional with expertise in disaster response, crisis planning, and recovery operations.",
      'disaster-recovery': "Disaster recovery specialist with expertise in business continuity, risk mitigation, and recovery planning.",
      'humanitarian-aid': "Humanitarian aid professional with expertise in relief operations, humanitarian response, and international development.",
      'immigration-services': "Immigration services professional with expertise in immigration law, visa processing, and refugee support.",
      'community-organizing': "Community organizer with expertise in grassroots advocacy, community engagement, and social change.",
      'civic-engagement': "Civic engagement professional with expertise in voter outreach, civic participation, and democratic processes.",
      'international-development': "International development professional with expertise in global development, project management, and sustainable growth.",
      'trade-relations': "Trade relations specialist with expertise in international trade, trade policy, and market access.",

      // ============================================
      // MEDIA & COMMUNICATIONS
      // ============================================
      journalism: "Journalist with expertise in investigative reporting, news writing, and multimedia storytelling.",
      'public-relations': "PR professional skilled in media relations, crisis communication, and brand reputation management.",
      'corporate-communications': "Corporate communications professional with expertise in internal communications, executive communications, and stakeholder engagement.",
      'internal-communications': "Internal communications specialist with expertise in employee communications, engagement strategies, and change communications.",
      'reputation-management': "Reputation management professional with expertise in brand reputation, crisis management, and online presence.",
      'crisis-communications': "Crisis communications expert with expertise in crisis response, media training, and stakeholder communication.",

      // ============================================
      // SPORTS & FITNESS
      // ============================================
      sports: "Sports management professional with expertise in operations, marketing, and athlete relations.",
      fitness: "Certified fitness trainer with expertise in program design, nutrition coaching, and client motivation.",
      nutrition: "Registered nutritionist with expertise in dietary planning, health education, and wellness coaching.",

      // ============================================
      // AGRICULTURE & ENVIRONMENT
      // ============================================
      agriculture: "Agricultural professional with expertise in crop management, sustainable farming, and agribusiness.",
      environmental: "Environmental scientist specializing in conservation, impact assessment, and sustainability solutions.",
      forestry: "Forestry professional with expertise in forest management, conservation, and sustainable resource utilization.",
      agtech: "AgTech professional with expertise in agricultural technology, precision farming, and smart agriculture.",
      'food-safety': "Food safety specialist with expertise in food safety compliance, inspection, and quality assurance.",
      biosecurity: "Biosecurity professional with expertise in disease prevention, biosecurity protocols, and pest management.",

      // ============================================
      // SOCIAL IMPACT
      // ============================================
      'social-entrepreneurship': "Social entrepreneur with expertise in social innovation, impact ventures, and sustainable business models.",
      'corporate-social-responsibility': "CSR professional with expertise in corporate social responsibility, sustainability, and community engagement.",
      esg: "ESG specialist with expertise in environmental, social, and governance reporting, sustainability strategy, and responsible investing.",
      'impact-measurement': "Impact measurement professional with expertise in impact evaluation, data analytics, and social metrics.",
      'grant-writing': "Grant writer with expertise in proposal development, grant research, and fundraising strategy.",

      // ============================================
      // TRADES & VOCATIONAL
      // ============================================
      electrician: "Licensed electrician with expertise in electrical systems, wiring, and safety compliance.",
      plumbing: "Licensed plumber with expertise in plumbing systems, pipe fitting, and building codes.",
      welding: "Certified welder with expertise in welding techniques, metal fabrication, and quality control.",
      carpentry: "Professional carpenter with expertise in woodworking, construction, and finishing.",
      hvac: "HVAC technician with expertise in heating, ventilation, and air conditioning systems.",
      'automotive-technician': "Automotive technician with expertise in vehicle maintenance, diagnostics, and repair.",

      // ============================================
      // MISCELLANEOUS
      // ============================================
      'entry-level': "Motivated recent graduate with strong academic record and internship experience. Eager to contribute and grow professionally.",
      executive: "C-suite executive with proven track record of strategic leadership, business growth, and organizational transformation.",
      'remote-work': "Remote work professional with strong self-management, communication, and digital collaboration skills.",
      freelance: "Versatile freelancer with expertise across multiple domains. Self-motivated with strong client management and project delivery skills.",
      default: "Professional with demonstrated success in delivering results and driving continuous improvement."
    };

    return summaries[industry] || summaries.default;
  };

  const getIndustryIcon = () => {
    const industryData = getIndustryById(industry);
    return industryData?.icon || '📄';
  };

  const getIndustryName = () => {
    const industryData = getIndustryById(industry);
    return industryData?.name || industry || 'General';
  };

  // If cover letter tab is active and cover letter has content, show cover letter
  if (activeTab === 'cover-letter' && coverLetterData?.body) {
    return (
      <div 
        id="resume-preview"
        className="bg-white shadow-lg rounded-lg overflow-hidden"
        style={{
          fontFamily: style.fonts.body,
          maxWidth: '800px',
          margin: '0 auto'
        }}
      >
        <div className="p-6" style={{ backgroundColor: style.colors.primary, color: 'white' }}>
          <h2 style={{ fontFamily: style.fonts.heading }} className="text-2xl font-bold mb-2">
            Cover Letter
          </h2>
          <p className="text-sm opacity-80">Generated with Fast Global Resume</p>
        </div>
        <div className="p-6">
          {coverLetterData.recipient_name && (
            <p className="text-gray-700">Dear {coverLetterData.recipient_name},</p>
          )}
          {!coverLetterData.recipient_name && (
            <p className="text-gray-700">Dear Hiring Manager,</p>
          )}
          <div className="mt-4 space-y-4">
            {coverLetterData.body.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-6">
            <p className="text-gray-700">{coverLetterData.closing || 'Sincerely'},</p>
            <p className="text-gray-700 mt-4 font-bold">{data?.full_name || 'Your Name'}</p>
            {data?.email && <p className="text-sm text-gray-500">{data.email}</p>}
            {data?.phone && <p className="text-sm text-gray-500">{data.phone}</p>}
          </div>
        </div>
        <div className="px-6 py-3 bg-gray-50 text-center text-xs text-gray-500 border-t">
          <p>Generated with Fast Global Resume • Professional resume builder for global careers</p>
        </div>
      </div>
    );
  }

  // Resume view (default)
  return (
    <div 
      id="resume-preview"
      className="bg-white shadow-lg rounded-lg overflow-hidden"
      style={{
        fontFamily: style.fonts.body,
        maxWidth: '800px',
        margin: '0 auto'
      }}
    >
      {/* Header Section with Industry Icon */}
      <div className="p-6 relative" style={{ backgroundColor: style.colors.primary, color: 'white' }}>
        <div className="absolute top-4 right-4 text-4xl opacity-20">
          {getIndustryIcon()}
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-4">
          <div className="flex-1 text-center md:text-left">
            {data?.photo_url && (
              <div className="mb-3 flex justify-center md:justify-start">
                <img 
                  src={data.photo_url} 
                  alt={data.full_name || 'Profile'} 
                  className="rounded-full object-cover border-4 border-white shadow-lg"
                  style={{ width: 100, height: 100 }}
                />
              </div>
            )}
            <h1 style={{ fontFamily: style.fonts.heading }} className="text-2xl md:text-3xl font-bold mb-1">
              {data?.full_name || 'Your Name'}
            </h1>
            <p className="text-base opacity-90">{data?.title || 'Professional Resume'}</p>
            {industry && (
              <span className="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full text-sm">
                {getIndustryName()}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-gray-50 px-6 py-3 border-b flex flex-wrap gap-3 text-sm">
        {data?.email && <span>📧 {data.email}</span>}
        {data?.phone && <span>📞 {data.phone}</span>}
        {data?.address && <span>📍 {data.address}</span>}
      </div>

      {/* Professional Summary */}
      <div className="px-6 py-4 border-b">
        <h2 style={{ color: style.colors.primary, fontFamily: style.fonts.heading }} className="text-lg font-bold mb-2 flex items-center">
          <span className="mr-2">🎯</span> Professional Summary
        </h2>
        <p className="text-gray-700 leading-relaxed text-sm">
          {data?.summary || getIndustrySpecificSummary()}
        </p>
      </div>

      {/* Work Experience */}
      {data?.experience && data.experience.length > 0 && (
        <div className="px-6 py-4 border-b">
          <h2 style={{ color: style.colors.primary, fontFamily: style.fonts.heading }} className="text-lg font-bold mb-3 flex items-center">
            <span className="mr-2">💼</span> Work Experience
          </h2>
          <div className="space-y-4">
            {data.experience.map((exp, idx) => (
              <div key={idx} className="border-l-4 pl-4" style={{ borderLeftColor: style.colors.primary }}>
                <div className="flex flex-wrap justify-between items-start mb-1 gap-1">
                  <div>
                    <h3 className="font-bold text-base">{exp.title}</h3>
                    <p className="font-medium text-gray-600 text-sm">{exp.company}</p>
                  </div>
                  <p className="text-sm text-gray-500">{exp.startDate} - {exp.endDate || 'Present'}</p>
                </div>
                {exp.description && (
                  <p className="text-gray-700 text-sm mt-1">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data?.education && data.education.length > 0 && (
        <div className="px-6 py-4 border-b">
          <h2 style={{ color: style.colors.primary, fontFamily: style.fonts.heading }} className="text-lg font-bold mb-3 flex items-center">
            <span className="mr-2">🎓</span> Education
          </h2>
          <div className="space-y-3">
            {data.education.map((edu, idx) => (
              <div key={idx} className="flex flex-wrap justify-between items-start gap-1">
                <div>
                  <h3 className="font-bold text-base">{edu.degree}</h3>
                  <p className="text-gray-600 text-sm">{edu.institution}</p>
                </div>
                <p className="text-sm text-gray-500">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data?.skills && data.skills.length > 0 && (
        <div className="px-6 py-4 border-b">
          <h2 style={{ color: style.colors.primary, fontFamily: style.fonts.heading }} className="text-lg font-bold mb-2 flex items-center">
            <span className="mr-2">⚡</span> Core Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((skill, idx) => {
              const bgColor = style.colors.primary + '15';
              return (
                <span 
                  key={idx}
                  className="px-3 py-1 rounded-full text-sm font-medium"
                  style={{ backgroundColor: bgColor, color: style.colors.primary }}
                >
                  {typeof skill === 'object' ? skill.name : skill}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Certifications - Text Only (ATS-Friendly) */}
      {data?.certifications && data.certifications.length > 0 && (
        <div className="px-6 py-4 border-b">
          <h2 style={{ color: style.colors.primary, fontFamily: style.fonts.heading }} className="text-lg font-bold mb-2 flex items-center">
            <span className="mr-2">📜</span> Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {data.certifications.map((cert, idx) => (
              <div key={idx} className="flex items-start gap-2 p-2 border rounded-lg hover:shadow-sm transition-shadow">
                <span className="text-green-500 mt-0.5">✓</span>
                <div>
                  <p className="font-medium text-sm">{cert.name}</p>
                  {cert.issuer && <p className="text-xs text-gray-500">{cert.issuer}</p>}
                  {cert.year && <p className="text-xs text-gray-400">{cert.year}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {data?.languages && data.languages.length > 0 && (
        <div className="px-6 py-4 border-b">
          <h2 style={{ color: style.colors.primary, fontFamily: style.fonts.heading }} className="text-lg font-bold mb-2 flex items-center">
            <span className="mr-2">🌐</span> Languages
          </h2>
          <div className="flex flex-wrap gap-3">
            {data.languages.map((lang, idx) => (
              <div key={idx}>
                <span className="font-medium text-sm">{typeof lang === 'object' ? lang.name : lang}</span>
                {lang.proficiency && (
                  <span className="text-sm text-gray-500 ml-1">({lang.proficiency})</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="px-6 py-3 bg-gray-50 text-center text-xs text-gray-500 border-t">
        <p>Generated with Fast Global Resume • Professional resume builder for global careers</p>
        <p className="mt-0.5">References available upon request</p>
      </div>
    </div>
  );
};

export default ResumePreview;






























































































































































































































































































































































































































































































