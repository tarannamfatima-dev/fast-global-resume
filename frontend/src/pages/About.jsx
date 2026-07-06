import React from 'react';
import { Target, Users, Award } from 'lucide-react';

const About = () => {
  const team = [
    { name: 'Boris Kovac', role: 'Co-Founder & CEO', img: 'https://images.unsplash.com/photo-1718209881014-83732ea8376d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200' },
    { name: 'Elena Marsh', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1681500920181-0aff411f8cab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200' },
    { name: 'Marcus Lee', role: 'Lead Engineer', img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200' },
    { name: 'Sofia Reyes', role: 'Marketing Director', img: 'https://images.unsplash.com/photo-1696960181436-1b6d9576354e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="hero bg-base-200 rounded-2xl py-16 mb-12">
        <div className="hero-content text-center">
          <div>
            <h1 className="text-4xl font-bold">About Us</h1>
            <p className="text-base-content/70 mt-2">Helping professionals build standout resumes since 2018</p>
          </div>
        </div>
      </div>

      {/* Mission */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
            alt="Team collaboration"
            className="w-full h-72 object-cover"
          />
        </div>
        <div>
          <div className="badge badge-primary gap-2 mb-4"><Target className="w-4 h-4" /> Our Purpose</div>
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-base-content/70 leading-relaxed mb-4">
            At Fast Global Resume, our mission is to empower every job seeker with the tools to present their best professional self.
          </p>
          <p className="text-base-content/70 leading-relaxed">
            We combine thoughtful design with smart technology to help you craft resumes that get noticed. Your success is the measure of ours.
          </p>
        </div>
      </div>

      {/* Team */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">Our Team</h2>
        <p className="text-base-content/70">The people behind your perfect resume</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {team.map((member) => (
          <div key={member.name} className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow border border-base-200">
            <div className="card-body items-center text-center">
              <div className="avatar">
                <div className="w-20 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                  <img src={member.img} alt={member.name} />
                </div>
              </div>
              <h3 className="card-title text-lg">{member.name}</h3>
              <p className="text-primary font-medium text-sm">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;