import React from 'react';

const MinimalTemplate = ({ data }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
      {/* Header */}
      <div className="text-center border-b-2 border-gray-200 pb-4 mb-6">
        <h1 className="text-3xl font-light text-gray-800">
          {data?.full_name || 'John Doe'}
        </h1>
        <p className="text-gray-500 text-sm">{data?.title || 'Front End Developer'}</p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 mt-2">
          {data?.email && <span>{data.email}</span>}
          {data?.phone && <span>• {data.phone}</span>}
          {data?.address && <span>• {data.address}</span>}
        </div>
      </div>

      {/* Summary */}
      <div className="mb-6 text-center">
        <p className="text-gray-600 text-sm max-w-2xl mx-auto">
          {data?.summary || 'Able front end developer with 5 years of experience designing and building web-based tools, working with development frameworks like AngularJS, Bootstrap and HTML5.'}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div>
          {/* Experience */}
          {data?.experience && data.experience.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-200 pb-2 mb-3">
                Experience
              </h2>
              {data.experience.map((exp, idx) => (
                <div key={idx} className="mb-4">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-gray-800">{exp.company || 'Company'}</h3>
                    <span className="text-xs text-gray-500">
                      {exp.startDate || 'Start'} - {exp.endDate || 'Present'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{exp.title || 'Job Title'}</p>
                  {exp.description && (
                    <p className="text-sm text-gray-500 mt-1">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {/* Education */}
          {data?.education && data.education.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-200 pb-2 mb-3">
                Education
              </h2>
              {data.education.map((edu, idx) => (
                <div key={idx} className="mb-3">
                  <h3 className="font-medium text-gray-800">{edu.institution || 'University'}</h3>
                  <p className="text-sm text-gray-600">{edu.degree || 'Degree'}</p>
                  <p className="text-xs text-gray-500">{edu.year || 'Year'}</p>
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {data?.skills && data.skills.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-200 pb-2 mb-3">
                Skills
              </h2>
              <div className="flex flex-wrap gap-1">
                {data.skills.map((skill, idx) => (
                  <span key={idx} className="bg-gray-100 px-2 py-1 rounded text-sm">
                    {typeof skill === 'object' ? skill.name : skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MinimalTemplate;