import React from 'react';
import { Phone, Mail, MapPin, Globe, Linkedin, Github } from 'lucide-react';

const CreativeTemplate = ({ data }) => {
  return (
    <div className="max-w-4xl mx-auto bg-gradient-to-br from-purple-50 to-blue-50 shadow-lg rounded-lg overflow-hidden">
      <div className="p-8">
        {/* Header with gradient accent */}
        <div className="relative">
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full opacity-20"></div>
          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full opacity-20"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {data?.full_name || 'John Doe'}
              </h1>
              <p className="text-lg text-gray-600 mt-1">{data?.title || 'Creative Developer'}</p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {data?.full_name?.charAt(0) || 'J'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-4 relative z-10">
            {data?.email && <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {data.email}</span>}
            {data?.phone && <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> {data.phone}</span>}
            {data?.address && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {data.address}</span>}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-6 relative z-10">
          {/* Left Column */}
          <div className="md:col-span-2 space-y-4">
            {/* Summary */}
            <div className="bg-white/70 backdrop-blur rounded-lg p-4">
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">About</h2>
              <p className="text-gray-700 text-sm leading-relaxed">
                {data?.summary || 'Creative front end developer with 5+ years of experience crafting beautiful, user-centric web experiences.'}
              </p>
            </div>

            {/* Experience */}
            {data?.experience && data.experience.length > 0 && (
              <div className="bg-white/70 backdrop-blur rounded-lg p-4">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Experience</h2>
                {data.experience.map((exp, idx) => (
                  <div key={idx} className="mb-4 last:mb-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-800 text-sm">{exp.company || 'Company'}</h3>
                        <p className="text-gray-600 text-sm">{exp.title || 'Job Title'}</p>
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap">
                        {exp.startDate || 'Start'} - {exp.endDate || 'Present'}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="text-sm text-gray-500 mt-1">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Skills */}
            {data?.skills && data.skills.length > 0 && (
              <div className="bg-white/70 backdrop-blur rounded-lg p-4">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Skills</h2>
                <div className="flex flex-wrap gap-1.5">
                  {data.skills.map((skill, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-purple-100 to-blue-100 px-3 py-1 rounded-full text-sm">
                      {typeof skill === 'object' ? skill.name : skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {data?.education && data.education.length > 0 && (
              <div className="bg-white/70 backdrop-blur rounded-lg p-4">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Education</h2>
                {data.education.map((edu, idx) => (
                  <div key={idx} className="mb-2 last:mb-0">
                    <h3 className="font-medium text-gray-800 text-sm">{edu.institution || 'University'}</h3>
                    <p className="text-gray-600 text-sm">{edu.degree || 'Degree'}</p>
                    <p className="text-xs text-gray-400">{edu.year || 'Year'}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;