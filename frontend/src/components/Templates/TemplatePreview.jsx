import React from 'react';
import { Download, Share2, Printer } from 'lucide-react';

const TemplatePreview = ({ templateId, data }) => {
  // Different template renderers based on selected template
  const renderTemplate = () => {
    switch (templateId) {
      case 'professional':
        return <ProfessionalTemplate data={data} />;
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'creative':
        return <CreativeTemplate data={data} />;
      case 'executive':
        return <ExecutiveTemplate data={data} />;
      case 'minimal':
        return <MinimalTemplate data={data} />;
      case 'academic':
        return <AcademicTemplate data={data} />;
      default:
        return <ProfessionalTemplate data={data} />;
    }
  };

  return (
    <div className="card bg-base-100 shadow-lg border border-base-200">
      <div className="card-body p-4">
        {/* Template Header */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-base-200">
          <div>
            <span className="text-sm text-base-content/60">Template Preview</span>
            <h3 className="font-semibold capitalize">{templateId || 'Professional'}</h3>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-ghost btn-sm btn-square">
              <Printer className="w-4 h-4" />
            </button>
            <button className="btn btn-ghost btn-sm btn-square">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="btn btn-primary btn-sm gap-1">
              <Download className="w-4 h-4" /> PDF
            </button>
          </div>
        </div>

        {/* Template Content */}
        <div className="min-h-[400px] bg-white rounded-lg border border-base-200 p-4">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
};

// ============================================
// INDIVIDUAL TEMPLATE COMPONENTS
// ============================================

// 1. Professional Template
const ProfessionalTemplate = ({ data }) => (
  <div className="max-w-3xl mx-auto p-6 font-sans">
    <div className="border-b-2 border-blue-600 pb-4 mb-4">
      <h1 className="text-2xl font-bold text-gray-800">{data?.full_name || 'Your Name'}</h1>
      <p className="text-blue-600 font-medium">{data?.title || 'Professional Title'}</p>
      <div className="flex flex-wrap gap-3 text-sm text-gray-600 mt-2">
        <span>{data?.email || 'email@example.com'}</span>
        <span>•</span>
        <span>{data?.phone || '+1 234 567 8900'}</span>
        <span>•</span>
        <span>{data?.address || 'City, Country'}</span>
      </div>
    </div>

    <div className="mb-4">
      <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider mb-2">Professional Summary</h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        {data?.summary || 'Results-driven professional with proven track record of delivering excellence...'}
      </p>
    </div>

    {(data?.experience?.length > 0) && (
      <div className="mb-4">
        <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider mb-2">Experience</h3>
        {data.experience.map((exp, idx) => (
          <div key={idx} className="mb-3">
            <div className="flex justify-between">
              <span className="font-medium text-gray-800">{exp.title || 'Job Title'}</span>
              <span className="text-sm text-gray-500">{exp.startDate || 'Start'} - {exp.endDate || 'Present'}</span>
            </div>
            <p className="text-sm text-gray-600">{exp.company || 'Company Name'}</p>
            <p className="text-sm text-gray-600 mt-1">{exp.description || 'Job description...'}</p>
          </div>
        ))}
      </div>
    )}

    {(data?.education?.length > 0) && (
      <div>
        <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider mb-2">Education</h3>
        {data.education.map((edu, idx) => (
          <div key={idx} className="flex justify-between">
            <span className="text-gray-800">{edu.degree || 'Degree'} - {edu.institution || 'Institution'}</span>
            <span className="text-sm text-gray-500">{edu.year || 'Year'}</span>
          </div>
        ))}
      </div>
    )}
  </div>
);

// 2. Modern Template
const ModernTemplate = ({ data }) => (
  <div className="max-w-3xl mx-auto p-6 font-sans">
    <div className="grid grid-cols-3 gap-6">
      {/* Sidebar */}
      <div className="col-span-1 bg-purple-50 p-4 rounded-lg">
        <div className="w-20 h-20 rounded-full bg-purple-200 mx-auto mb-4"></div>
        <h2 className="font-bold text-center text-gray-800">{data?.full_name || 'Your Name'}</h2>
        <p className="text-sm text-center text-purple-600">{data?.title || 'Professional'}</p>
        <hr className="my-3" />
        <div className="text-sm space-y-2">
          <p><span className="font-medium">📧</span> {data?.email || 'email@example.com'}</p>
          <p><span className="font-medium">📞</span> {data?.phone || '+1 234 567 8900'}</p>
          <p><span className="font-medium">📍</span> {data?.address || 'City, Country'}</p>
        </div>
        <hr className="my-3" />
        <div className="text-sm">
          <h4 className="font-semibold mb-1">Skills</h4>
          <div className="flex flex-wrap gap-1">
            {(data?.skills || ['React', 'JavaScript', 'Python']).map((skill, i) => (
              <span key={i} className="badge badge-primary badge-sm">{typeof skill === 'string' ? skill : skill.name}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="col-span-2">
        <div className="mb-4">
          <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Summary</h3>
          <p className="text-gray-600 text-sm">{data?.summary || 'Professional summary...'}</p>
        </div>
        {(data?.experience?.length > 0) && (
          <div className="mb-4">
            <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Experience</h3>
            {data.experience.map((exp, idx) => (
              <div key={idx} className="mb-2">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-800">{exp.title || 'Job Title'}</span>
                  <span className="text-sm text-gray-500">{exp.startDate || 'Start'} - {exp.endDate || 'Present'}</span>
                </div>
                <p className="text-sm text-gray-600">{exp.company || 'Company'}</p>
              </div>
            ))}
          </div>
        )}
        {(data?.education?.length > 0) && (
          <div>
            <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Education</h3>
            {data.education.map((edu, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="text-gray-800">{edu.degree || 'Degree'} - {edu.institution || 'Institution'}</span>
                <span className="text-sm text-gray-500">{edu.year || 'Year'}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

// 3. Creative Template
const CreativeTemplate = ({ data }) => (
  <div className="max-w-3xl mx-auto p-6 font-sans bg-gradient-to-br from-orange-50 to-pink-50 rounded-lg">
    <div className="text-center mb-6">
      <div className="w-24 h-24 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 mx-auto mb-3 flex items-center justify-center text-3xl text-white">
        {data?.full_name?.charAt(0) || 'Y'}
      </div>
      <h1 className="text-2xl font-bold text-gray-800">{data?.full_name || 'Your Name'}</h1>
      <p className="text-orange-500 font-medium">{data?.title || 'Creative Professional'}</p>
      <div className="flex justify-center gap-4 text-sm text-gray-600 mt-2">
        <span>{data?.email || 'email@example.com'}</span>
        <span>•</span>
        <span>{data?.phone || '+1 234 567 8900'}</span>
      </div>
    </div>

    <div className="bg-white rounded-lg p-4 shadow-sm">
      <div className="mb-4">
        <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider flex items-center gap-2">
          <span className="w-1 h-4 bg-orange-400 rounded"></span> Summary
        </h3>
        <p className="text-gray-600 text-sm pl-3">{data?.summary || 'Creative professional with unique perspective...'}</p>
      </div>

      {(data?.experience?.length > 0) && (
        <div className="mb-4">
          <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider flex items-center gap-2">
            <span className="w-1 h-4 bg-pink-400 rounded"></span> Experience
          </h3>
          {data.experience.map((exp, idx) => (
            <div key={idx} className="pl-3 border-l-2 border-pink-200 mb-2">
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">{exp.title || 'Job Title'}</span>
                <span className="text-sm text-gray-500">{exp.startDate || 'Start'} - {exp.endDate || 'Present'}</span>
              </div>
              <p className="text-sm text-gray-600">{exp.company || 'Company'}</p>
            </div>
          ))}
        </div>
      )}

      {(data?.education?.length > 0) && (
        <div>
          <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider flex items-center gap-2">
            <span className="w-1 h-4 bg-orange-400 rounded"></span> Education
          </h3>
          {data.education.map((edu, idx) => (
            <div key={idx} className="pl-3">
              <div className="flex justify-between">
                <span className="text-gray-800">{edu.degree || 'Degree'} - {edu.institution || 'Institution'}</span>
                <span className="text-sm text-gray-500">{edu.year || 'Year'}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

// 4. Executive Template
const ExecutiveTemplate = ({ data }) => (
  <div className="max-w-3xl mx-auto p-6 font-sans bg-gray-50 rounded-lg border-2 border-gray-800">
    <div className="border-b-4 border-gray-800 pb-4 mb-4">
      <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-wide">{data?.full_name || 'Your Name'}</h1>
      <p className="text-gray-600 font-medium">{data?.title || 'Executive Leader'}</p>
      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
        <span>{data?.email || 'email@example.com'}</span>
        <span>|</span>
        <span>{data?.phone || '+1 234 567 8900'}</span>
        <span>|</span>
        <span>{data?.address || 'City, Country'}</span>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <div className="mb-4">
          <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider border-b border-gray-300 pb-1">Executive Summary</h3>
          <p className="text-gray-700 text-sm mt-2">{data?.summary || 'Senior executive with proven leadership...'}</p>
        </div>

        {(data?.experience?.length > 0) && (
          <div className="mb-4">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider border-b border-gray-300 pb-1">Experience</h3>
            {data.experience.map((exp, idx) => (
              <div key={idx} className="mt-2">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-800">{exp.title || 'Job Title'}</span>
                  <span className="text-sm text-gray-600">{exp.startDate || 'Start'} - {exp.endDate || 'Present'}</span>
                </div>
                <p className="text-sm text-gray-700 font-medium">{exp.company || 'Company'}</p>
                <p className="text-sm text-gray-600 mt-1">{exp.description || 'Leadership role...'}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="col-span-1">
        <div className="bg-gray-200 p-3 rounded">
          <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider mb-2">Core Competencies</h4>
          <div className="space-y-1">
            {(data?.skills || ['Leadership', 'Strategy', 'Operations']).map((skill, i) => (
              <div key={i} className="text-sm text-gray-700">• {typeof skill === 'string' ? skill : skill.name}</div>
            ))}
          </div>
        </div>
        {(data?.education?.length > 0) && (
          <div className="mt-4">
            <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider mb-2">Education</h4>
            {data.education.map((edu, idx) => (
              <div key={idx} className="text-sm text-gray-700">
                <span className="font-medium">{edu.degree || 'Degree'}</span>
                <p className="text-gray-600">{edu.institution || 'Institution'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

// 5. Minimal Template
const MinimalTemplate = ({ data }) => (
  <div className="max-w-3xl mx-auto p-6 font-sans bg-white">
    <h1 className="text-3xl font-light text-gray-800">{data?.full_name || 'Your Name'}</h1>
    <p className="text-gray-500 text-sm">{data?.title || 'Professional'}</p>
    <div className="flex flex-wrap gap-3 text-sm text-gray-500 my-3">
      <span>{data?.email || 'email@example.com'}</span>
      <span>|</span>
      <span>{data?.phone || '+1 234 567 8900'}</span>
      <span>|</span>
      <span>{data?.address || 'City, Country'}</span>
    </div>
    <hr className="my-4" />
    <div className="mb-4">
      <p className="text-gray-600 text-sm">{data?.summary || 'Professional summary...'}</p>
    </div>

    {(data?.experience?.length > 0) && (
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Experience</h3>
        {data.experience.map((exp, idx) => (
          <div key={idx} className="mt-2">
            <div className="flex justify-between">
              <span className="font-medium text-gray-800">{exp.title || 'Job Title'}</span>
              <span className="text-sm text-gray-500">{exp.startDate || 'Start'} - {exp.endDate || 'Present'}</span>
            </div>
            <p className="text-sm text-gray-600">{exp.company || 'Company'}</p>
          </div>
        ))}
      </div>
    )}

    {(data?.education?.length > 0) && (
      <div>
        <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Education</h3>
        {data.education.map((edu, idx) => (
          <div key={idx} className="flex justify-between mt-1">
            <span className="text-gray-800">{edu.degree || 'Degree'} - {edu.institution || 'Institution'}</span>
            <span className="text-sm text-gray-500">{edu.year || 'Year'}</span>
          </div>
        ))}
      </div>
    )}
  </div>
);

// 6. Academic Template
const AcademicTemplate = ({ data }) => (
  <div className="max-w-3xl mx-auto p-6 font-serif bg-amber-50 rounded-lg border border-amber-200">
    <div className="text-center border-b-2 border-amber-300 pb-4 mb-4">
      <h1 className="text-3xl font-bold text-gray-800">{data?.full_name || 'Your Name'}</h1>
      <p className="text-gray-600">{data?.title || 'Academic Professional'}</p>
      <div className="flex justify-center gap-3 text-sm text-gray-500 mt-2">
        <span>{data?.email || 'email@example.com'}</span>
        <span>•</span>
        <span>{data?.phone || '+1 234 567 8900'}</span>
      </div>
    </div>

    <div className="mb-4">
      <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Research Summary</h3>
      <p className="text-gray-600 text-sm mt-1">{data?.summary || 'Academic research summary...'}</p>
    </div>

    {(data?.education?.length > 0) && (
      <div className="mb-4">
        <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Education</h3>
        {data.education.map((edu, idx) => (
          <div key={idx} className="flex justify-between">
            <span className="text-gray-800">{edu.degree || 'Degree'} - {edu.institution || 'Institution'}</span>
            <span className="text-sm text-gray-500">{edu.year || 'Year'}</span>
          </div>
        ))}
      </div>
    )}

    {(data?.experience?.length > 0) && (
      <div>
        <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Academic Experience</h3>
        {data.experience.map((exp, idx) => (
          <div key={idx} className="mt-2">
            <div className="flex justify-between">
              <span className="font-medium text-gray-800">{exp.title || 'Position'}</span>
              <span className="text-sm text-gray-500">{exp.startDate || 'Start'} - {exp.endDate || 'Present'}</span>
            </div>
            <p className="text-sm text-gray-600">{exp.company || 'Institution'}</p>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default TemplatePreview;