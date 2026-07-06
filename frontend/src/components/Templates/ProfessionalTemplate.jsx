import React from 'react';
import { Phone, Mail, MapPin, Globe, Linkedin, Github } from 'lucide-react';

const ProfessionalTemplate = ({ data }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white px-8 py-6">
        <h1 className="text-3xl font-bold">
          {data?.full_name || 'John Doe'}
        </h1>
        <p className="text-lg text-blue-200 mt-1">
          {data?.title || 'Front End Developer'}
        </p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-blue-100">
          {data?.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-4 h-4" /> {data.email}
            </span>
          )}
          {data?.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-4 h-4" /> {data.phone}
            </span>
          )}
          {data?.address && (
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" /> {data.address}
            </span>
          )}
        </div>
      </div>

      <div className="p-6">
        {/* Summary */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2">
            Summary
          </h2>
          <p className="text-gray-700 mt-2 leading-relaxed">
            {data?.summary || 'Able front end developer with 5 years of experience designing and building web-based tools, working with development frameworks like AngularJS, Bootstrap and HTML5.'}
          </p>
        </div>

        {/* Experience */}
        {data?.experience && data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2">
              Experience
            </h2>
            <div className="space-y-4 mt-3">
              {data.experience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-800">{exp.company || 'Company Name'}</h3>
                      <p className="text-gray-600">{exp.title || 'Job Title'}</p>
                    </div>
                    <p className="text-sm text-gray-500 whitespace-nowrap ml-4">
                      {exp.startDate || 'Start'} - {exp.endDate || 'Present'}
                    </p>
                  </div>
                  {exp.description && (
                    <ul className="list-disc list-inside text-sm text-gray-600 mt-1 space-y-1">
                      {exp.description.split('\n').map((item, i) => (
                        item.trim() && <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {data?.education && data.education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2">
              Education
            </h2>
            <div className="space-y-2 mt-3">
              {data.education.map((edu, idx) => (
                <div key={idx} className="flex justify-between">
                  <div>
                    <h3 className="font-bold text-gray-800">{edu.institution || 'University'}</h3>
                    <p className="text-gray-600">{edu.degree || 'Degree'}</p>
                  </div>
                  <p className="text-sm text-gray-500">{edu.year || 'Year'}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {data?.skills && data.skills.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2 mt-3">
              {data.skills.map((skill, idx) => (
                <span 
                  key={idx} 
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                >
                  {typeof skill === 'object' ? skill.name : skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessionalTemplate;