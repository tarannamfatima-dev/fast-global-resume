import React, { useState } from 'react';
import { Check, Eye, Download, Sparkles } from 'lucide-react';

// Template data with preview images and styles
const templateData = [
  {
    id: 'professional',
    name: 'Professional',
    description: 'Classic, clean design perfect for corporate roles',
    badge: 'Most Popular',
    color: 'from-blue-500 to-indigo-600',
    preview: '📄',
    industries: ['All', 'Corporate', 'Finance', 'Legal', 'Education'],
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary layout with a fresh, clean aesthetic',
    badge: 'Trending',
    color: 'from-purple-500 to-pink-600',
    preview: '📋',
    industries: ['All', 'Tech', 'Creative', 'Marketing', 'Design'],
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Unique, eye-catching design for creative professionals',
    badge: 'Creative',
    color: 'from-orange-500 to-red-600',
    preview: '🎨',
    industries: ['All', 'Creative', 'Design', 'Media', 'Arts'],
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Bold, powerful design for senior leadership roles',
    badge: 'Executive',
    color: 'from-gray-700 to-gray-900',
    preview: '👔',
    industries: ['All', 'Corporate', 'Executive', 'Management', 'Consulting'],
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean, distraction-free design with modern typography',
    badge: 'Minimal',
    color: 'from-emerald-500 to-teal-600',
    preview: '📝',
    industries: ['All', 'Tech', 'Design', 'Startup', 'Freelance'],
  },
  {
    id: 'academic',
    name: 'Academic',
    description: 'Professional design for academia and research roles',
    badge: 'Academic',
    color: 'from-amber-500 to-orange-600',
    preview: '🎓',
    industries: ['All', 'Education', 'Research', 'Science', 'Academic'],
  },
];

const TemplatePicker = ({ selectedTemplate, onSelectTemplate }) => {
  const [filter, setFilter] = useState('All');
  const [hoveredTemplate, setHoveredTemplate] = useState(null);

  // Get unique industries for filter
  const industries = ['All', ...new Set(templateData.flatMap(t => t.industries))];

  const filteredTemplates = filter === 'All' 
    ? templateData 
    : templateData.filter(t => t.industries.includes(filter));

  return (
    <div className="w-full">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-6 overflow-x-auto pb-2">
        {industries.map((industry) => (
          <button
            key={industry}
            onClick={() => setFilter(industry)}
            className={`btn btn-sm ${filter === industry ? 'btn-primary' : 'btn-ghost'}`}
          >
            {industry}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            className={`card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border-2 cursor-pointer ${
              selectedTemplate === template.id ? 'border-primary' : 'border-base-200 hover:border-primary/50'
            }`}
            onClick={() => onSelectTemplate(template.id)}
            onMouseEnter={() => setHoveredTemplate(template.id)}
            onMouseLeave={() => setHoveredTemplate(null)}
          >
            {/* Template Preview */}
            <figure className="px-4 pt-4">
              <div className={`w-full h-48 rounded-lg bg-gradient-to-br ${template.color} flex items-center justify-center text-white text-6xl relative overflow-hidden`}>
                <span className="text-7xl">{template.preview}</span>
                {template.badge && (
                  <span className="absolute top-2 right-2 badge badge-accent badge-sm text-white border-0">
                    {template.badge}
                  </span>
                )}
                {hoveredTemplate === template.id && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center gap-3">
                    <span className="btn btn-sm btn-primary gap-1">
                      <Eye className="w-4 h-4" /> Preview
                    </span>
                  </div>
                )}
              </div>
            </figure>

            <div className="card-body p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="card-title text-base">{template.name}</h3>
                  <p className="text-sm text-base-content/60 mt-1">{template.description}</p>
                </div>
                {selectedTemplate === template.id && (
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-content flex items-center justify-center">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {template.industries.slice(1, 4).map((ind) => (
                  <span key={ind} className="badge badge-ghost badge-sm text-xs">{ind}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplatePicker;