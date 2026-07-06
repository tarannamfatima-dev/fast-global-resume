import React from 'react';
import { Phone, Mail, MapPin, Globe, Linkedin, Github, Award, Briefcase, GraduationCap } from 'lucide-react';

const ModernTemplate = ({ data }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="grid grid-cols-3 min-h-[600px]">
        {/* Sidebar */}
        <div className="col-span-1 bg-gray-900 text-white p-6">
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-blue-500 mx-auto mb-4 flex items-center justify-center text-3xl font-bold">
              {data?.full_name?.charAt(0) || 'J'}
            </div>
            <h2 className="text-xl font-bold">{data?.full_name || 'John Doe'}</h2>
            <p className="text-sm text-gray-400">{data?.title || 'Developer'}</p>
          </div>

          <hr className="border-gray-700 my-4" />

          <div className="space-y-3 text-sm">
            <h3 className="font-semibold text-gray-400 uppercase text-xs tracking-wider">Contact</h3>
            {data?.email && (
              <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> {data.email}</p>
            )}
            {data?.phone && (
              <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> {data.phone}</p>
            )}
            {data?.address && (
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {data.address}</p>
            )}
          </div>

          {data?.skills && data.skills.length > 0 && (
            <>
              <hr className="border-gray-700 my-4" />
              <div className="space-y-2 text-sm">
                <h3 className="font-semibold text-gray-400 uppercase text-xs tracking-wider">Skills</h3>
                <div className="flex flex-wrap gap-1">
                  {data.skills.slice(0, 8).map((skill, idx) => (
                    <span key={idx} className="bg-gray-800 px-2 py-1 rounded text-xs">
                      {typeof skill === 'object' ? skill.name : skill}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {data?.languages && data.languages.length > 0 && (
            <>
              <hr className="border-gray-700 my-4" />
              <div className="space-y-1 text-sm">
                <h3 className="font-semibold text-gray-400 uppercase text-xs tracking-wider">Languages</h3>
                {data.languages.map((lang, idx) => (
                  <p key={idx} className="text-sm">
                    {typeof lang === 'object' ? lang.name : lang}
                    {lang.proficiency && <span className="text-gray-400 ml-1">({lang.proficiency})</span>}
                  </p>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Main Content */}
        <div className="col-span-2 p-6 bg-white">
          {/* Summary */}
          <div className="mb-6">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Professional Summary
            </h3>
            <p className="text-gray-700 text-sm mt-2 leading-relaxed">
              {data?.summary || 'Able front end developer with 5 years of experience designing and building web-based tools, working with development frameworks like AngularJS, Bootstrap and HTML5.'}
            </p>
          </div>

          {/* Experience */}
          {data?.experience && data.experience.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Work Experience
              </h3>
              <div className="space-y-4 mt-2">
                {data.experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm">{exp.company || 'Company'}</h4>
                        <p className="text-gray-600 text-sm">{exp.title || 'Job Title'}</p>
                      </div>
                      <p className="text-xs text-gray-500 whitespace-nowrap">
                        {exp.startDate || 'Start'} - {exp.endDate || 'Present'}
                      </p>
                    </div>
                    {exp.description && (
                      <ul className="list-disc list-inside text-sm text-gray-600 mt-1 space-y-0.5">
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
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Education
              </h3>
              <div className="space-y-2 mt-2">
                {data.education.map((edu, idx) => (
                  <div key={idx} className="flex justify-between">
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">{edu.institution || 'University'}</h4>
                      <p className="text-gray-600 text-sm">{edu.degree || 'Degree'}</p>
                    </div>
                    <p className="text-xs text-gray-500">{edu.year || 'Year'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;