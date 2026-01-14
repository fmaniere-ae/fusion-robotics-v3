'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    gender: 'Male',
    email: '',
    enquiryType: '',
    message: '',
    newsletter: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation basique
    const newErrors: Record<string, string> = {};
    if (!formData.firstname) newErrors.firstname = 'Required';
    if (!formData.email) newErrors.email = 'Required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Envoi du formulaire (Netlify Forms)
    const form = e.target as HTMLFormElement;
    const formDataToSend = new FormData(form);

    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formDataToSend as any).toString(),
      });
      alert('Message sent successfully!');
      setFormData({
        firstname: '',
        lastname: '',
        gender: 'Male',
        email: '',
        enquiryType: '',
        message: '',
        newsletter: false,
      });
    } catch (error) {
      alert('Error sending message');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      name="contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      className="space-y-6"
    >
      {/* Hidden fields for Netlify */}
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="bot-field" />

      {/* Firstname & Lastname */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstname" className="block text-sm font-medium mb-2">
            Firstname
          </label>
          <input
            type="text"
            id="firstname"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
              errors.firstname ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.firstname && (
            <span className="inline-block mt-1 px-2 py-1 bg-red-500 text-white text-xs rounded">
              {errors.firstname}
            </span>
          )}
        </div>
        
        <div>
          <label htmlFor="lastname" className="block text-sm font-medium mb-2">
            Lastname
          </label>
          <input
            type="text"
            id="lastname"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Gender Radio */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={formData.gender === 'Male'}
            onChange={handleChange}
            className="w-4 h-4 text-primary accent-primary"
          />
          <span className="text-sm">Male</span>
        </label>
        
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={formData.gender === 'Female'}
            onChange={handleChange}
            className="w-4 h-4 text-gray-300 accent-gray-400"
          />
          <span className="text-sm">Female</span>
        </label>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
        />
      </div>

      {/* Type of Enquiry */}
      <div>
        <label htmlFor="enquiryType" className="block text-sm font-medium mb-2">
          Type of Enquiry
        </label>
        <select
          id="enquiryType"
          name="enquiryType"
          value={formData.enquiryType}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary appearance-none bg-white"
        >
          <option value="">Select...</option>
          <option value="general">General Enquiry</option>
          <option value="support">Support</option>
          <option value="sales">Sales</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={6}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
      </div>

      {/* Newsletter checkbox */}
      <div>
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            name="newsletter"
            checked={formData.newsletter}
            onChange={handleChange}
            className="mt-1 w-4 h-4 text-primary accent-primary"
          />
          <span className="text-sm">Get news updates</span>
        </label>
      </div>

      {/* reCAPTCHA placeholder */}
      <div className="bg-gray-light p-4 rounded border border-gray-border">
        <div className="flex items-center gap-2">
          <input type="checkbox" className="w-4 h-4" />
          <span className="text-sm">I'm not a robot</span>
        </div>
        <div className="text-xs text-gray-500 mt-2">
          reCAPTCHA
        </div>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-md transition-colors uppercase text-sm tracking-wide"
      >
        Enquire
      </button>
    </form>
  );
}