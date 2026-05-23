import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Github, Linkedin, Send, Sparkles, Check, FileText } from 'lucide-react';
import { PROFILE } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Internship Opportunity', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Simple quick validation logic
  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required.';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email Address is required.';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Enter a valid email address.';
    }
    
    if (!formData.message.trim()) tempErrors.message = 'Message content is required.';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', subject: 'Internship Opportunity', message: '' });
      }, 3500);
    }
  };

  return (
    <div className="space-y-12 py-6 pb-20">
      {/* Page header */}
      <div className="border-b border-slate-200 pb-5">
        <h1 className="font-sans text-2xl font-bold uppercase tracking-tight text-slate-900">
          Developer Profile & Inquiry
        </h1>
        <p className="font-sans text-xs text-slate-500">
          Connecting academic insight with efficient production-grade coding interfaces.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column - Beautiful Profile metadata */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
            
            {/* Visual Headshot Avatar Mock */}
            <div className="flex items-center space-x-4">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-slate-950 font-sans text-2xl font-black text-white shadow-md">
                {PROFILE.name.split(' ').map((n) => n[0]).join('')}
                <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-white">
                  <span className="block h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                </div>
              </div>
              <div className="min-w-0">
                <h3 className="font-sans text-base font-bold text-slate-950 truncate">{PROFILE.name}</h3>
                <p className="font-sans text-xs text-indigo-600 font-semibold">{PROFILE.role}</p>
                <p className="font-sans text-[10px] text-slate-400 mt-0.5">{PROFILE.college}</p>
              </div>
            </div>

            {/* Profile Intro Description */}
            <div className="space-y-2">
              <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">About Me</label>
              <p className="font-sans text-[12px] text-slate-650 leading-relaxed">
                {PROFILE.intro}
              </p>
            </div>

            {/* Core Competencies badges */}
            <div className="space-y-3">
              <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">Core Competencies</label>
              <div className="flex flex-wrap gap-1.5">
                {PROFILE.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-750"
                  >
                    <Sparkles className="mr-1.5 h-3 w-3 text-amber-500 fill-amber-500/10" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Contact quick links */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">Direct Links</label>
              <div className="space-y-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center text-xs font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  <Mail className="mr-2 h-4 w-4 text-slate-400" />
                  <span>{PROFILE.email}</span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-xs font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  <Github className="mr-2 h-4 w-4 text-slate-400" />
                  <span>Kashish's Github Repository</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-xs font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  <Linkedin className="mr-2 h-4 w-4 text-slate-400" />
                  <span>Kashish's LinkedIn Channel</span>
                </a>
              </div>
            </div>

          </div>

          {/* Integration instruction guide download placeholder */}
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/10 p-5 space-y-3">
            <h4 className="font-sans text-xs font-extrabold text-indigo-900 tracking-wider uppercase flex items-center">
              <FileText className="mr-2 h-4 w-4 text-indigo-600" />
              <span>Capstone Specifications</span>
            </h4>
            <p className="font-sans text-[11px] text-slate-600 leading-relaxed">
              This portfolio represents a reactive storefront utilizing **React 19**, **Tailwind CSS Utility Classes**, **Lucide icon vector packs**, and **motion/react spring kinematics**. Build steps are bundle-optimized for Vercel & Netlify integration.
            </p>
          </div>
        </div>

        {/* Right Column - Fully Interactive Contact Inquiry form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-sans text-md font-bold text-slate-950 uppercase tracking-tight mb-5">
              Send Professional Inquiry
            </h3>

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="rounded-xl bg-emerald-50/50 border border-emerald-100 p-8 text-center space-y-4"
                  id="contact-success-modal"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 animate-bounce">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-sans text-base font-bold text-slate-900">Message Dispatched!</h4>
                  <p className="font-sans text-xs text-slate-550 max-w-sm mx-auto leading-relaxed">
                    Thank you, {formData.name}. Your inquiries regarding developer collaborations or internships are queued and simulated beautifully. Kashish Singh has received your packet!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="feedback-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="John Doe"
                        className={`w-full h-10 rounded-xl border px-3 text-xs font-medium bg-slate-50/50 transition-colors focus:bg-white focus:outline-none focus:ring-1 ${
                          errors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-500'
                        }`}
                      />
                      {errors.name && <p className="font-sans text-[10px] text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="john@example.com"
                        className={`w-full h-10 rounded-xl border px-3 text-xs font-medium bg-slate-50/50 transition-colors focus:bg-white focus:outline-none focus:ring-1 ${
                          errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-500'
                        }`}
                      />
                      {errors.email && <p className="font-sans text-[10px] text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Subject Matter
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      className="w-full h-10 rounded-xl border border-slate-200 px-3 text-xs font-medium bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="Internship Opportunity">Internship Inquiry (AIML / Full-Stack)</option>
                      <option value="Project Collaboration">Hardware Collaboration</option>
                      <option value="General feedback">General Feedback</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Inquiry Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Discuss custom work opportunities..."
                      className={`w-full rounded-xl border p-3 text-xs font-medium bg-slate-50/50 transition-colors focus:bg-white focus:outline-none focus:ring-1 ${
                        errors.message ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 focus:ring-indigo-500'
                      }`}
                    />
                    {errors.message && <p className="font-sans text-[10px] text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full h-11 rounded-xl bg-indigo-650 hover:bg-indigo-700 text-white font-sans text-xs font-bold transition-colors shadow-md flex items-center justify-center space-x-2 cursor-pointer bg-indigo-600"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message Dispatch</span>
                  </button>
                </form>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </div>
  );
}
