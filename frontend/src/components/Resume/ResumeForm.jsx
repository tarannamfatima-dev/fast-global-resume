import React, { useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../utils/supabaseClient';
import toast from 'react-hot-toast';

const ResumeForm = ({ formData, setFormData, onSave }) => {
  const { user } = useAuth();
  const [uploading, setUploading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleArrayAdd = (field) => {
    const newItem = field === 'education' ? { degree: '', institution: '', year: '' } :
                    field === 'experience' ? { title: '', company: '', startDate: '', endDate: '', description: '' } :
                    field === 'skills' ? '' :
                    field === 'certifications' ? { name: '', issuer: '', year: '' } :
                    field === 'languages' ? { name: '', proficiency: '' } :
                    '';
    setFormData(prev => ({ ...prev, [field]: [...prev[field], newItem] }));
  };

  const handleArrayRemove = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleArrayUpdate = (field, index, key, value) => {
    const updated = [...formData[field]];
    if (typeof updated[index] === 'string') {
      updated[index] = value;
    } else {
      updated[index][key] = value;
    }
    setFormData(prev => ({ ...prev, [field]: updated }));
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Photo must be less than 5MB');
      return;
    }

    setUploading(true);
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;
    const filePath = `photos/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('resume-photos')
      .upload(filePath, file);

    if (uploadError) {
      toast.error('Failed to upload photo');
      setUploading(false);
      return;
    }

    const { data: { publicUrl } } = supabase.storage
      .from('resume-photos')
      .getPublicUrl(filePath);

    setFormData(prev => ({ ...prev, photo_url: publicUrl }));
    toast.success('Photo uploaded!');
    setUploading(false);
  };

  return (
    <div className="space-y-6">
      {/* Personal Info */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name *</label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="+1 234 567 8900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input
              type="text"
              name="address"
              value={formData.address || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="City, Country"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Profile Photo</label>
            <div className="flex items-center space-x-4">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                disabled={uploading}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {uploading && <span className="text-sm text-gray-500">Uploading...</span>}
            </div>
            {formData.photo_url && (
              <img src={formData.photo_url} alt="Profile" className="mt-2 w-16 h-16 rounded-full object-cover" />
            )}
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Professional Summary</label>
            <textarea
              name="summary"
              value={formData.summary || ''}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Write a brief summary of your professional background..."
            />
          </div>
        </div>
      </div>

      {/* Experience */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Work Experience</h3>
          <button
            onClick={() => handleArrayAdd('experience')}
            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
        {(formData.experience || []).map((exp, idx) => (
          <div key={idx} className="border-t pt-4 mt-4 first:border-t-0 first:pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                value={exp.title || ''}
                onChange={(e) => handleArrayUpdate('experience', idx, 'title', e.target.value)}
                placeholder="Job Title"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                value={exp.company || ''}
                onChange={(e) => handleArrayUpdate('experience', idx, 'company', e.target.value)}
                placeholder="Company"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                value={exp.startDate || ''}
                onChange={(e) => handleArrayUpdate('experience', idx, 'startDate', e.target.value)}
                placeholder="Start Date (MM/YYYY)"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                value={exp.endDate || ''}
                onChange={(e) => handleArrayUpdate('experience', idx, 'endDate', e.target.value)}
                placeholder="End Date (MM/YYYY) or Present"
                className="px-3 py-2 border rounded-lg"
              />
              <div className="md:col-span-2">
                <textarea
                  value={exp.description || ''}
                  onChange={(e) => handleArrayUpdate('experience', idx, 'description', e.target.value)}
                  placeholder="Description of responsibilities and achievements"
                  rows={2}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>
            <button
              onClick={() => handleArrayRemove('experience', idx)}
              className="mt-2 text-sm text-red-600 hover:text-red-700 flex items-center space-x-1"
            >
              <Trash2 className="w-4 h-4" /> Remove
            </button>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Education</h3>
          <button
            onClick={() => handleArrayAdd('education')}
            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
        {(formData.education || []).map((edu, idx) => (
          <div key={idx} className="border-t pt-4 mt-4 first:border-t-0 first:pt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                value={edu.degree || ''}
                onChange={(e) => handleArrayUpdate('education', idx, 'degree', e.target.value)}
                placeholder="Degree"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                value={edu.institution || ''}
                onChange={(e) => handleArrayUpdate('education', idx, 'institution', e.target.value)}
                placeholder="Institution"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                value={edu.year || ''}
                onChange={(e) => handleArrayUpdate('education', idx, 'year', e.target.value)}
                placeholder="Year (e.g. 2020-2024)"
                className="px-3 py-2 border rounded-lg"
              />
            </div>
            <button
              onClick={() => handleArrayRemove('education', idx)}
              className="mt-2 text-sm text-red-600 hover:text-red-700 flex items-center space-x-1"
            >
              <Trash2 className="w-4 h-4" /> Remove
            </button>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Skills</h3>
          <button
            onClick={() => handleArrayAdd('skills')}
            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {(formData.skills || []).map((skill, idx) => (
            <div key={idx} className="flex items-center bg-gray-100 rounded-full px-3 py-1">
              <input
                value={typeof skill === 'string' ? skill : skill.name || ''}
                onChange={(e) => {
                  if (typeof skill === 'string') {
                    handleArrayUpdate('skills', idx, '', e.target.value);
                  } else {
                    handleArrayUpdate('skills', idx, 'name', e.target.value);
                  }
                }}
                placeholder="Skill"
                className="bg-transparent border-none outline-none text-sm w-24"
              />
              <button
                onClick={() => handleArrayRemove('skills', idx)}
                className="ml-1 text-red-500 hover:text-red-700"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Certifications</h3>
          <button
            onClick={() => handleArrayAdd('certifications')}
            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
        {(formData.certifications || []).map((cert, idx) => (
          <div key={idx} className="border-t pt-4 mt-4 first:border-t-0 first:pt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                value={cert.name || ''}
                onChange={(e) => handleArrayUpdate('certifications', idx, 'name', e.target.value)}
                placeholder="Certification Name"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                value={cert.issuer || ''}
                onChange={(e) => handleArrayUpdate('certifications', idx, 'issuer', e.target.value)}
                placeholder="Issuer"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                value={cert.year || ''}
                onChange={(e) => handleArrayUpdate('certifications', idx, 'year', e.target.value)}
                placeholder="Year"
                className="px-3 py-2 border rounded-lg"
              />
            </div>
            <button
              onClick={() => handleArrayRemove('certifications', idx)}
              className="mt-2 text-sm text-red-600 hover:text-red-700 flex items-center space-x-1"
            >
              <Trash2 className="w-4 h-4" /> Remove
            </button>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={onSave}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Save Resume
        </button>
      </div>
    </div>
  );
};

export default ResumeForm;