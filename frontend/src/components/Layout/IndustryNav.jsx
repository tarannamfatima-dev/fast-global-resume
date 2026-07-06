import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Briefcase, Search } from 'lucide-react';
import { industries } from '../../utils/industries';

const IndustryNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredIndustries = industries.filter(industry =>
    industry.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group industries by category
  const groupedIndustries = {
    'Technology & Digital': industries.filter(i => ['tech', 'data-science', 'cybersecurity', 'devops'].includes(i.id)),
    'Engineering': industries.filter(i => ['engineering', 'civil-engineering', 'mechanical-engineering', 'electrical-engineering', 'chemical-engineering', 'petroleum-engineering'].includes(i.id)),
    'Science & Research': industries.filter(i => ['geology', 'research', 'biotechnology', 'environmental-science', 'physics', 'chemistry', 'biology'].includes(i.id)),
    'Finance & Economics': industries.filter(i => ['finance', 'economics', 'accounting', 'investment-banking', 'wealth-management', 'fintech', 'audit'].includes(i.id)),
    'Healthcare': industries.filter(i => ['healthcare', 'nursing', 'pharmacy', 'dentistry', 'veterinary'].includes(i.id)),
    'Business & Management': industries.filter(i => ['hr', 'project-management', 'product-management', 'business-analyst', 'operations', 'consulting', 'entrepreneurship'].includes(i.id)),
    'Sales & Marketing': industries.filter(i => ['sales', 'marketing', 'digital-marketing', 'seo', 'brand-management'].includes(i.id)),
    'Creative & Design': industries.filter(i => ['creative', 'ui-ux', 'graphic-design', 'animation', 'photography', 'writing'].includes(i.id)),
    'Legal': industries.filter(i => ['legal', 'corporate-law', 'criminal-law'].includes(i.id)),
    'Education': industries.filter(i => ['education', 'academic-research', 'university-professor', 'online-teaching'].includes(i.id)),
    'Aviation & Transport': industries.filter(i => ['aviation', 'logistics'].includes(i.id)),
    'Real Estate & Construction': industries.filter(i => ['real-estate', 'construction', 'architecture'].includes(i.id)),
    'Hospitality': industries.filter(i => ['hospitality', 'tourism', 'culinary'].includes(i.id)),
    'Government & NGO': industries.filter(i => ['government', 'public-administration', 'nonprofit'].includes(i.id)),
    'Media & Communications': industries.filter(i => ['journalism', 'public-relations', 'social-media'].includes(i.id)),
    'Sports & Fitness': industries.filter(i => ['sports', 'fitness', 'nutrition'].includes(i.id)),
    'Agriculture': industries.filter(i => ['agriculture', 'environmental', 'forestry'].includes(i.id)),
    'Other': industries.filter(i => ['entry-level', 'executive', 'remote-work', 'freelance'].includes(i.id))
  };

  const handleIndustrySelect = (industryId) => {
    setIsOpen(false);
    navigate(`/builder?industry=${industryId}`);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
      >
        <Briefcase className="w-5 h-5 text-gray-600" />
        <span className="text-gray-700 font-medium">All Industries</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10 bg-black/50"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-2 w-[800px] bg-white rounded-xl shadow-2xl border border-gray-100 z-20 max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b sticky top-0 bg-white">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search industries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
            <div className="overflow-y-auto max-h-[calc(80vh-80px)] p-4">
              {searchTerm ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {filteredIndustries.map((industry) => (
                    <button
                      key={industry.id}
                      onClick={() => handleIndustrySelect(industry.id)}
                      className="text-left px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-3"
                    >
                      <span className="text-xl">{industry.icon}</span>
                      <span className="text-sm">{industry.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {Object.entries(groupedIndustries).map(([category, industryList]) => (
                    industryList.length > 0 && (
                      <div key={category}>
                        <h3 className="font-semibold text-gray-900 mb-2 text-sm uppercase tracking-wide">
                          {category}
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
                          {industryList.map((industry) => (
                            <button
                              key={industry.id}
                              onClick={() => handleIndustrySelect(industry.id)}
                              className="text-left px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-3 group"
                            >
                              <span className="text-xl">{industry.icon}</span>
                              <span className="text-sm group-hover:text-blue-600">{industry.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default IndustryNav;