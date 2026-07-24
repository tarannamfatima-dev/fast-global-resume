import React from 'react';
import { Phone, Mail, MapPin, Code, GitBranch, Database, Cloud } from 'lucide-react';

const SoftwareEngineerTemplate = ({ data }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-900 text-white px-8 py-6">
        <h1 className="text-3xl font-bold">{data?.full_name || 'John Doe'}</h1>
        <p className="text-lg text-blue-200 mt-1">{data?.title || 'Senior Software Engineer'}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-blue-100">
          {data?.email && <span>📧 {data.email}</span>}
          {data?.phone && <span>📞 {data.phone}</span>}
          {data?.address && <span>📍 {data.address}</span>}
        </div>
      </div>

      <div className="p-6">
        {/* Technical Summary */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
            <Code className="w-4 h-4" /> Technical Summary
          </h2>
          <p className="text-gray-700 mt-3 text-sm leading-relaxed">
            {data?.summary || 'Full-stack developer with expertise in modern JavaScript frameworks, cloud architecture, and scalable systems.'}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
            <Database className="w-4 h-4" /> Tech Stack
          </h2>
          <div className="grid grid-cols-2 gap-2 mt-3">
            <div>
              <p className="text-xs font-semibold text-gray-500">Frontend</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {(data?.frontendSkills || ['React', 'TypeScript', 'Next.js']).map((skill, i) => (
                  <span key={i} className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs">{skill}</span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500">Backend</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {(data?.backendSkills || ['Node.js', 'Python', 'Java']).map((skill, i) => (
                  <span key={i} className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-xs">{skill}</span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500">DevOps</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {(data?.devopsSkills || ['Docker', 'AWS', 'CI/CD']).map((skill, i) => (
                  <span key={i} className="bg-green-50 text-green-700 px-2 py-0.5 rounded text-xs">{skill}</span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500">Database</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {(data?.databaseSkills || ['PostgreSQL', 'MongoDB']).map((skill, i) => (
                  <span key={i} className="bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded text-xs">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience */}
        {data?.experience && data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
              <GitBranch className="w-4 h-4" /> Professional Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={idx} className="mt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-800">{exp.company || 'Company'}</span>
                  <span className="text-sm text-gray-500">{exp.startDate || ''} - {exp.endDate || 'Present'}</span>
                </div>
                <p className="text-gray-600 text-sm">{exp.title || 'Software Engineer'}</p>
                {exp.techStack && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {exp.techStack.split(',').map((tech, i) => (
                      <span key={i} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">{tech.trim()}</span>
                    ))}
                  </div>
                )}
                {exp.description && (
                  <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                    {exp.description.split('\n').map((item, i) => (
                      item.trim() && <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {data?.education && data.education.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
              <Cloud className="w-4 h-4" /> Education
            </h2>
            {data.education.map((edu, idx) => (
              <div key={idx} className="mt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-800">{edu.institution || 'University'}</span>
                  <span className="text-sm text-gray-500">{edu.year || ''}</span>
                </div>
                <p className="text-gray-600 text-sm">{edu.degree || 'B.S. Computer Science'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SoftwareEngineerTemplate;