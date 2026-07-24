import React from 'react';
import { Target, Sparkles, Shield, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12" style={{ paddingTop: '80px' }}>
      {/* Hero Section - Centered */}
      <div className="text-center mb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg max-w-4xl mx-auto mb-8">
          <img
            src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
            alt="Team collaboration"
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-sans">
          About Us
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto font-sans">
          Fast Global Resume was designed and engineered by an independent software developer 
          who wanted to make resume building fast, private, and painless.
        </p>
        <p className="text-gray-600 text-lg mt-4 font-sans">
          Helping professionals build standout resumes since 2018
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <div className="text-center bg-gray-50 rounded-xl p-4">
          <div className="text-3xl font-bold text-blue-600 font-sans">100k+</div>
          <div className="text-sm text-gray-500 font-sans">Users</div>
        </div>
        <div className="text-center bg-gray-50 rounded-xl p-4">
          <div className="text-3xl font-bold text-purple-600 font-sans">70+</div>
          <div className="text-sm text-gray-500 font-sans">Industries</div>
        </div>
        <div className="text-center bg-gray-50 rounded-xl p-4">
          <div className="text-3xl font-bold text-green-600 font-sans">50+</div>
          <div className="text-sm text-gray-500 font-sans">Countries</div>
        </div>
        <div className="text-center bg-gray-50 rounded-xl p-4">
          <div className="text-3xl font-bold text-orange-600 font-sans">4.9/5</div>
          <div className="text-sm text-gray-500 font-sans">Rating</div>
        </div>
      </div>

      {/* Mission - Image & Text Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg">
        
        </div>
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider font-sans">Our Mission</span>
          </div>
          <h2 className="text-3xl font-bold mb-4 font-sans">Empowering Job Seekers Worldwide</h2>
          <p className="text-base-content/70 leading-relaxed mb-4 font-sans">
            My goal is to give you a premium, ad-free resume builder without tracking your personal data. 
            At Fast Global Resume, our mission is to empower every job seeker with the tools to present 
            their best professional self.
          </p>
          <p className="text-base-content/70 leading-relaxed font-sans">
            We combine thoughtful design with smart technology to help you craft resumes that get noticed. 
            Your success is the measure of ours.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-2 font-sans">Built Different</h2>
        <p className="text-base-content/70 font-sans">Here's what makes Fast Global Resume unique</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-md transition">
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold mb-2 font-sans">Fast & Easy</h3>
          <p className="text-gray-600 text-sm font-sans">Build a professional resume in under 10 minutes with our intuitive builder.</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-md transition">
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold mb-2 font-sans">Privacy First</h3>
          <p className="text-gray-600 text-sm font-sans">100% private – your data stays yours. No tracking.</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-md transition">
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 mx-auto mb-4">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold mb-2 font-sans">ATS-Friendly</h3>
          <p className="text-gray-600 text-sm font-sans">Our templates are optimized to pass applicant tracking systems.</p>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3 font-sans">Ready to Build Your Resume?</h2>
        <p className="mb-4 opacity-90 font-sans">Join 100,000+ professionals who got hired using Fast Global Resume</p>
        <a href="/signup" className="inline-block bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition font-sans">
          Get Started Free
        </a>
      </div>
    </div>
  );
};

export default About;