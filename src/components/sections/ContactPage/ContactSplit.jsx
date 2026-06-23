"use client";
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import api from '../../../services/api';

export const ContactSplit = () => {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    email: '',
    phone: '',
    goal: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    else if (formData.name.length < 2) newErrors.name = 'Min 2 characters';
    else if (formData.name.length > 100) newErrors.name = 'Max 100 characters';
    else if (!/^[\p{L}\s.\-]+$/u.test(formData.name)) newErrors.name = 'Invalid characters';

    if (formData.business.length > 100) newErrors.business = 'Max 100 characters';

    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';

    if (formData.phone && !/^\+?[0-9\s\-()]+$/.test(formData.phone)) newErrors.phone = 'Invalid format';
    if (formData.phone && formData.phone.length > 20) newErrors.phone = 'Max 20 chars';

    if (!formData.goal.trim()) newErrors.goal = 'Message is required';
    else if (formData.goal.length < 10) newErrors.goal = 'Min 10 characters';
    else if (formData.goal.length > 1500) newErrors.goal = 'Max 1500 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    try {
      const payload = {
        clientName: formData.name,
        clientEmail: formData.email,
        clientPhone: formData.phone,
        businessName: formData.business,
        message: formData.goal,
      };
      await api.post('/consultations/book', payload);
      setIsSuccess(true);
      setFormData({ name: '', business: '', email: '', phone: '', goal: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      if (error.response && error.response.data && error.response.data.errors) {
        setErrors(error.response.data.errors);
      } else {
        setErrors({ global: 'Network error. Please try again or email us directly.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: null }));
    }
  };

  return (
    <section className="flex flex-col lg:flex-row w-full lg:min-h-[800px]">
      
      {/* Left Pane - Form */}
      <div className="w-full lg:w-1/2 p-8 md:p-16 lg:p-24 bg-brand-white text-brand-black border-r border-gray-200">
        <div className="max-w-md mx-auto lg:ml-auto lg:mr-0 xl:mr-12">
          
          <div className="flex items-center space-x-4 mb-12">
            <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Send us a message</span>
            <div className="flex-grow h-[1px] bg-gray-200"></div>
          </div>

          {isSuccess && (
            <div className="mb-8 p-4 bg-green-50 border border-green-200 text-green-800 text-xs font-bold uppercase tracking-widest">
              Message sent successfully. We will be in touch shortly.
            </div>
          )}
          
          {errors.global && (
            <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-800 text-xs font-bold uppercase tracking-widest">
              {errors.global}
            </div>
          )}

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-3 relative">
              <label htmlFor="name" className="text-[9px] uppercase tracking-widest text-brand-black font-black flex justify-between">
                <span>Full Name</span>
                {errors.name && <span className="text-red-500">{errors.name}</span>}
              </label>
              <input 
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text" 
                placeholder="Your full name" 
                className={`w-full bg-transparent border-2 p-4 text-sm font-medium focus:outline-none transition-colors rounded-none placeholder-gray-400 ${errors.name ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-black'}`}
              />
            </div>
            
            <div className="space-y-3 relative">
              <label htmlFor="business" className="text-[9px] uppercase tracking-widest text-brand-black font-black flex justify-between">
                <span>Business Name <span className="text-gray-400 font-normal">(Optional)</span></span>
                {errors.business && <span className="text-red-500">{errors.business}</span>}
              </label>
              <input 
                id="business"
                name="business"
                value={formData.business}
                onChange={handleChange}
                type="text" 
                placeholder="Your business" 
                className={`w-full bg-transparent border-2 p-4 text-sm font-medium focus:outline-none transition-colors rounded-none placeholder-gray-400 ${errors.business ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-black'}`}
              />
            </div>

            <div className="space-y-3 relative">
              <label htmlFor="email" className="text-[9px] uppercase tracking-widest text-brand-black font-black flex justify-between">
                <span>Email Address</span>
                {errors.email && <span className="text-red-500">{errors.email}</span>}
              </label>
              <input 
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email" 
                placeholder="you@company.com" 
                className={`w-full bg-transparent border-2 p-4 text-sm font-medium focus:outline-none transition-colors rounded-none placeholder-gray-400 ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-black'}`}
              />
            </div>

            <div className="space-y-3 relative">
              <label htmlFor="phone" className="text-[9px] uppercase tracking-widest text-brand-black font-black flex justify-between">
                <span>Phone <span className="text-gray-400 font-normal">(Optional)</span></span>
                {errors.phone && <span className="text-red-500">{errors.phone}</span>}
              </label>
              <input 
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel" 
                placeholder="+91 00000 00000" 
                className={`w-full bg-transparent border-2 p-4 text-sm font-medium focus:outline-none transition-colors rounded-none placeholder-gray-400 ${errors.phone ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-black'}`}
              />
            </div>

            <div className="space-y-3 relative">
              <label htmlFor="goal" className="text-[9px] uppercase tracking-widest text-brand-black font-black flex justify-between">
                <span>Your Goal</span>
                <span className={errors.goal ? "text-red-500" : "text-gray-400"}>
                  {errors.goal || `${formData.goal.length}/1500`}
                </span>
              </label>
              <textarea 
                id="goal"
                name="goal"
                value={formData.goal}
                onChange={handleChange}
                rows="4"
                placeholder="What do you want to achieve in the next 90 days?" 
                className={`w-full bg-transparent border-2 p-4 text-sm font-medium focus:outline-none transition-colors rounded-none placeholder-gray-400 resize-none ${errors.goal ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-black'}`}
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="group w-full bg-brand-black text-brand-white px-8 py-5 text-xs font-bold uppercase tracking-widest hover:bg-gray-900 transition-all duration-300 ease-out active:scale-[0.98] flex items-center justify-between mt-8 border border-brand-black disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              {!isSubmitting && <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" />}
            </button>
          </form>

        </div>
      </div>

      {/* Right Pane - Details */}
      <div className="w-full lg:w-1/2 p-8 md:p-16 lg:p-24 bg-brand-black text-brand-white">
        <div className="max-w-md mx-auto lg:mr-auto lg:ml-0 xl:ml-12">
          
          <div className="flex items-center space-x-4 mb-8">
            <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Contact Details</span>
            <div className="flex-grow h-[1px] bg-gray-800"></div>
          </div>

          <div className="flex flex-col space-y-2 mb-16">
            <DetailRow label="Email" value="hello@escorbit.com" />
            <DetailRow label="Phone" value="+91 98765 43210" />
            <DetailRow label="Location" value="Jaipur, Rajasthan" />
            <DetailRow label="Response" value="Within 24 hours" />
          </div>

          <div className="flex items-center space-x-4 mb-8">
            <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Follow Us</span>
            <div className="flex-grow h-[1px] bg-gray-800"></div>
          </div>

          <div className="flex flex-col space-y-2">
            <SocialRow label="Twitter" />
            <SocialRow label="LinkedIn" />
            <SocialRow label="Instagram" />
            <SocialRow label="YouTube" />
          </div>

        </div>
      </div>
      
    </section>
  );
};

const DetailRow = ({ label, value }) => (
  <div className="group p-6 bg-[#0A0A0A] border border-gray-900 hover:bg-brand-white transition-all duration-300 cursor-pointer flex flex-col justify-center">
    <div className="text-[9px] uppercase tracking-widest text-gray-500 group-hover:text-gray-400 mb-2 transition-colors duration-300">
      {label}
    </div>
    <div className="text-lg font-black text-brand-white group-hover:text-brand-black group-hover:translate-x-2 transition-all duration-300">
      {value}
    </div>
  </div>
);

const SocialRow = ({ label }) => (
  <div className="group p-6 bg-[#0A0A0A] border border-gray-900 hover:bg-brand-white transition-all duration-300 cursor-pointer flex justify-between items-center">
    <div className="text-sm font-black uppercase tracking-widest text-brand-white group-hover:text-brand-black group-hover:translate-x-2 transition-all duration-300">
      {label}
    </div>
    <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-brand-black group-hover:-rotate-45 transition-all duration-300" />
  </div>
);
