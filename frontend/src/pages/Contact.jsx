import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="hero bg-base-200 rounded-2xl py-16 mb-12">
        <div className="hero-content text-center">
          <div>
            <h1 className="text-4xl font-bold">Contact Us</h1>
            <p className="text-base-content/70 mt-2">We'd love to hear from you. Reach out and we'll respond shortly.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Contact Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Get in touch</h2>
          <p className="text-base-content/70 mb-8">Have a question about your resume? Our team is here to help.</p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium">Email</p>
                <p className="text-base-content/70 text-sm">support@fastglobalresume.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-base-content/70 text-sm">+1 (800) 555-RESUME</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium">Office</p>
                <p className="text-base-content/70 text-sm">123 Career Street, Suite 200, San Francisco, CA 94105</p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl overflow-hidden border border-base-200 shadow-sm">
            <img
              src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png"
              alt="Map"
              className="w-full h-48 object-cover"
            />
          </div>
        </div>

        {/* Right: Form */}
        <div className="card bg-base-100 shadow-lg border border-base-200">
          <div className="card-body">
            <h3 className="card-title text-2xl">Send us a message</h3>
            <p className="text-base-content/70 mb-4">Fill out the form and we'll get back to you.</p>
            <form>
              <div className="form-control">
                <label className="label"><span className="label-text">Full Name</span></label>
                <input type="text" placeholder="John Doe" className="input input-bordered" />
              </div>
              <div className="form-control mt-4">
                <label className="label"><span className="label-text">Email Address</span></label>
                <input type="email" placeholder="john@example.com" className="input input-bordered" />
              </div>
              <div className="form-control mt-4">
                <label className="label"><span className="label-text">Subject</span></label>
                <input type="text" placeholder="How can we help?" className="input input-bordered" />
              </div>
              <div className="form-control mt-4">
                <label className="label"><span className="label-text">Message</span></label>
                <textarea className="textarea textarea-bordered h-28" placeholder="Write your message here..."></textarea>
              </div>
              <div className="form-control mt-6">
                <button className="btn btn-primary gap-2">
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;