import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../utils/supabaseClient';
import { Plus, FileText, Calendar, Crown, Trash2, Edit, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { pdf } from '@react-pdf/renderer';
import ResumePDF from '../components/Resume/ResumePDF';

const Dashboard = () => {
  const { user, profile } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(null);

  const isPremium = profile?.subscription_tier === 'premium' && 
                    new Date(profile?.subscription_expires_at) > new Date();

  useEffect(() => {
    if (user) fetchResumes();
  }, [user]);

  const fetchResumes = async () => {
    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (!error) setResumes(data || []);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this resume?')) return;
    const { error } = await supabase.from('resumes').delete().eq('id', id);
    if (error) toast.error('Failed to delete');
    else { toast.success('Deleted'); fetchResumes(); }
  };

  const handleDownload = async (resume) => {
    setDownloading(resume.id);
    try {
      // Generate PDF using react-pdf
      const blob = await pdf(
        <ResumePDF data={resume} industry={resume.industry} />
      ).toBlob();

      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${resume.full_name || 'resume'}_${resume.industry || 'general'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success('✅ Resume downloaded successfully!');
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download. Please try again.');
    }
    setDownloading(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-gray-500">Loading your resumes...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" style={{ paddingTop: '80px' }}>
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Resumes</h1>
          <p className="text-gray-600 mt-1">Manage and create professional resumes</p>
        </div>
        <Link 
          to="/builder" 
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm"
        >
          <Plus className="w-5 h-5" /> 
          <span>New Resume</span>
        </Link>
      </div>

      {/* Subscription Status */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-8 flex flex-wrap justify-between items-center">
        <div className="flex items-center gap-3">
          <Crown className={`w-6 h-6 ${isPremium ? 'text-yellow-500' : 'text-gray-400'}`} />
          <div>
            <p className="font-medium text-gray-900">
              {isPremium ? '✨ Premium Active' : '📝 Free Plan'}
            </p>
            {isPremium && profile?.subscription_expires_at && (
              <p className="text-sm text-gray-600">
                Expires: {new Date(profile.subscription_expires_at).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
        {!isPremium && (
          <Link 
            to="/pricing" 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition"
          >
            Upgrade to Premium
          </Link>
        )}
      </div>

      {/* Resume List */}
      {resumes.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700">No resumes yet</h3>
          <p className="text-gray-500 mt-2">Create your first professional resume now</p>
          <Link 
            to="/builder" 
            className="inline-block mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Get Started
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumes.map((resume) => (
            <div 
              key={resume.id} 
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all p-6 border border-gray-100"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg text-gray-900 truncate">
                    {resume.full_name || 'Untitled Resume'}
                  </h3>
                  <p className="text-sm text-gray-500 capitalize">
                    {resume.industry || 'General'}
                  </p>
                </div>
                {resume.is_premium && (
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full whitespace-nowrap ml-2">
                    Premium
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center text-sm text-gray-500">
                <Calendar className="w-4 h-4 mr-1.5 flex-shrink-0" />
                <span>Updated: {new Date(resume.updated_at).toLocaleDateString()}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link 
                  to={`/builder/${resume.id}`} 
                  className="flex-1 min-w-[60px] text-center px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm flex items-center justify-center gap-1"
                >
                  <Edit className="w-4 h-4" /> Edit
                </Link>
                <button 
                  onClick={() => handleDelete(resume.id)} 
                  className="px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition text-sm flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
                <button
                  onClick={() => handleDownload(resume)}
                  disabled={downloading === resume.id}
                  className="flex-1 min-w-[60px] text-center px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4" />
                  {downloading === resume.id ? 'Downloading...' : 'PDF'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;