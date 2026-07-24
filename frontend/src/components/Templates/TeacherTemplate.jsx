import React from 'react';
import { Phone, Mail, MapPin, BookOpen, Users, Award } from 'lucide-react';

const TeacherTemplate = ({ data }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-700 to-orange-800 text-white px-8 py-6">
        <h1 className="text-3xl font-bold">{data?.full_name || 'John Doe'}</h1>
        <p className="text-lg text-amber-200 mt-1">{data?.title || 'Teacher'}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-amber-100">
          {data?.email && <span>📧 {data.email}</span>}
          {data?.phone && <span>📞 {data.phone}</span>}
          {data?.address && <span>📍 {data.address}</span>}
        </div>
      </div>

      <div className="p-6">
        {/* Teaching Philosophy */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
            <BookOpen className="w-4 h-4" /> Teaching Philosophy
          </h2>
          <p className="text-gray-700 mt-3 text-sm leading-relaxed">
            {data?.summary || 'Passionate educator committed to fostering inclusive learning environments and student success.'}
          </p>
        </div>

        {/* Certifications & Teaching License */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
            <Award className="w-4 h-4" /> Certifications & License
          </h2>
          <div className="mt-3 space-y-1">
            {(data?.certifications || ['Teaching License', 'ESL Certified']).map((cert, i) => (
              <p key={i} className="text-gray-700 text-sm">• {typeof cert === 'object' ? cert.name : cert}</p>
            ))}
          </div>
        </div>

        {/* Experience */}
        {data?.experience && data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
              <Users className="w-4 h-4" /> Teaching Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={idx} className="mt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-800">{exp.company || 'School'}</span>
                  <span className="text-sm text-gray-500">{exp.startDate || ''} - {exp.endDate || 'Present'}</span>
                </div>
                <p className="text-gray-600 text-sm">{exp.title || 'Teacher'}</p>
                {exp.subjects && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {exp.subjects.split(',').map((subject, i) => (
                      <span key={i} className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-xs">{subject.trim()}</span>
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
              <BookOpen className="w-4 h-4" /> Education
            </h2>
            {data.education.map((edu, idx) => (
              <div key={idx} className="mt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-800">{edu.institution || 'University'}</span>
                  <span className="text-sm text-gray-500">{edu.year || ''}</span>
                </div>
                <p className="text-gray-600 text-sm">{edu.degree || 'B.Ed.'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherTemplate;