import React, { useState } from 'react';
import axios from 'axios';
import { Sparkles, Zap, Shield, ArrowRight, Loader2 } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const LandingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    message: ''
  });
  
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.budget || !formData.message) {
      setErrorMessage('Please fill out all fields.');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    try {
      setStatus('submitting');
      setErrorMessage('');
      
      await axios.post(`${API_URL}/api/leads`, formData);
      
      setStatus('success');
      setFormData({ name: '', email: '', budget: '', message: '' });
    } catch (error) {
      console.error(error);
      setErrorMessage('Something went wrong. Please try again later.');
      setStatus('error');
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-950 flex relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] rounded-full bg-indigo-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between z-10 py-12 lg:py-0">
        
        {/* Left Side: Copy & Value Props */}
        <div className="w-full lg:w-1/2 lg:pr-12 mb-16 lg:mb-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Available for new projects</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 tracking-tight text-slate-100">
            Let's Build <br/>
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Something Great.
            </span>
          </h1>
          
          <p className="text-lg lg:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
            Ready to start your next big project? Fill out the form and I'll get back to you within 24 hours with a custom proposal tailored to your needs.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-indigo-400 mt-1">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-200">Lightning Fast Response</h3>
                <p className="text-slate-400 text-sm mt-1">I guarantee a personalized response to all inquiries within one business day.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-purple-400 mt-1">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-200">Transparent Pricing</h3>
                <p className="text-slate-400 text-sm mt-1">No hidden fees or surprise invoices. You know exactly what you're paying for.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="w-full lg:w-[450px]">
          <div className="glass-panel w-full rounded-2xl p-8 shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-2xl pointer-events-none" />
            
            {status === 'success' ? (
              <div className="text-center py-12 relative z-10">
                <div className="w-20 h-20 bg-green-500/10 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-100 mb-3">Inquiry Sent!</h2>
                <p className="text-slate-400 mb-8 leading-relaxed">Thank you for reaching out. I've received your information and will be in touch shortly.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-3 rounded-xl transition-all border border-slate-700 hover:border-slate-600"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-100">Tell Me About Your Project</h2>
                  <p className="text-sm text-slate-400 mt-1">All fields are required.</p>
                </div>
                
                {errorMessage && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                    {errorMessage}
                  </div>
                )}
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2" htmlFor="name">Full Name</label>
                    <input 
                      id="name"
                      name="name"
                      type="text" 
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                      placeholder="Jane Doe"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2" htmlFor="email">Email Address</label>
                    <input 
                      id="email"
                      name="email"
                      type="email" 
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                      placeholder="jane@example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2" htmlFor="budget">Estimated Budget</label>
                    <select 
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select a range</option>
                      <option value="<$500">Less than $500 (Hourly Consult)</option>
                      <option value="$500-$2k">$500 - $2,000 (Small Project)</option>
                      <option value="$2k-$5k">$2,000 - $5,000 (Standard)</option>
                      <option value="$5k+">More than $5,000 (Retainer/Large)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2" htmlFor="message">Project Details</label>
                    <textarea 
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none"
                      placeholder="Tell me about your goals, timeline, and deliverables..."
                    ></textarea>
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 group hover:shadow-lg hover:shadow-indigo-500/25 mt-2"
                >
                  {status === 'submitting' ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <>
                      Submit Inquiry
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default LandingPage;
