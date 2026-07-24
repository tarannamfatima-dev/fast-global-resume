import React from 'react';
import { Phone, Mail, MapPin, Award, Stethoscope, BookOpen, Clock } from 'lucide-react';

const DoctorTemplate = ({ data }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-700 to-teal-900 text-white px-8 py-6">
        <h1 className="text-3xl font-bold">{data?.full_name || 'Dr. John Doe'}</h1>
        <p className="text-lg text-teal-200 mt-1">{data?.title || 'Medical Doctor'}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-teal-100">
          {data?.email && <span>📧 {data.email}</span>}
          {data?.phone && <span>📞 {data.phone}</span>}
          {data?.address && <span>📍 {data.address}</span>}
        </div>
      </div>

      <div className="p-6">
        {/* License & Certifications */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
            <Award className="w-4 h-4" /> Medical License & Certifications
          </h2>
          <div className="mt-3 space-y-2">
            <p className="text-gray-700">• {data?.license || 'Board Certified in Internal Medicine'}</p>
            <p className="text-gray-700">• {data?.certifications?.[0] || 'ACLS Certified'}</p>
            <p className="text-gray-700">• {data?.certifications?.[1] || 'BLS Certified'}</p>
          </div>
        </div>

        {/* Clinical Experience */}
        {data?.experience && data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
              <Stethoscope className="w-4 h-4" /> Clinical Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={idx} className="mt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-800">{exp.company || 'Hospital'}</span>
                  <span className="text-sm text-gray-500">{exp.startDate || ''} - {exp.endDate || 'Present'}</span>
                </div>
                <p className="text-gray-600 text-sm">{exp.title || 'Resident Physician'}</p>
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

        {/* Education & Residency */}
        {data?.education && data.education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Education & Residency
            </h2>
            {data.education.map((edu, idx) => (
              <div key={idx} className="mt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-800">{edu.institution || 'Medical School'}</span>
                  <span className="text-sm text-gray-500">{edu.year || ''}</span>
                </div>
                <p className="text-gray-600 text-sm">{edu.degree || 'MD'}</p>
                {edu.specialization && (
                  <p className="text-sm text-teal-600">Specialization: {edu.specialization}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {data?.skills && data.skills.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Clinical Skills
            </h2>
            <div className="flex flex-wrap gap-2 mt-3">
              {data.skills.map((skill, idx) => (
                <span key={idx} className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-sm">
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

export default DoctorTemplate;