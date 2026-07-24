import React from 'react';
import { Phone, Mail, MapPin, TrendingUp, PieChart, BarChart3 } from 'lucide-react';

const FinanceTemplate = ({ data }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 to-emerald-900 text-white px-8 py-6">
        <h1 className="text-3xl font-bold">{data?.full_name || 'John Doe'}</h1>
        <p className="text-lg text-emerald-200 mt-1">{data?.title || 'Financial Analyst'}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-emerald-100">
          {data?.email && <span>📧 {data.email}</span>}
          {data?.phone && <span>📞 {data.phone}</span>}
          {data?.address && <span>📍 {data.address}</span>}
        </div>
      </div>

      <div className="p-6">
        {/* Financial Summary */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> Financial Profile
          </h2>
          <p className="text-gray-700 mt-3 text-sm leading-relaxed">
            {data?.summary || 'Finance professional with expertise in financial modeling, investment analysis, and risk assessment.'}
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
            <PieChart className="w-4 h-4" /> Certifications
          </h2>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {(data?.certifications || ['CFA', 'CPA', 'FRM']).map((cert, i) => (
              <div key={i} className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded text-sm">
                {typeof cert === 'object' ? cert.name : cert}
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        {data?.experience && data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={idx} className="mt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-800">{exp.company || 'Company'}</span>
                  <span className="text-sm text-gray-500">{exp.startDate || ''} - {exp.endDate || 'Present'}</span>
                </div>
                <p className="text-gray-600 text-sm">{exp.title || 'Financial Analyst'}</p>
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
      </div>
    </div>
  );
};

export default FinanceTemplate;