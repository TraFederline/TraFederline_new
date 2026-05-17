import { motion } from 'motion/react';
import { Section } from './Section';
import { Send, MapPin, Mail, Phone, Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import React, { useState } from 'react';

export const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <Section id="contact" subtitle="Collaboration" title="Let's Work Together">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 space-y-12"
        >
          <div className="space-y-4">
            <h3 className="text-2xl font-light text-zinc-900 leading-tight">
              Have a project in mind? <br />
              Say hello at <span className="italic font-serif text-zinc-600">hello@tra-federline.com</span>
            </h3>
            <p className="text-zinc-500 max-w-sm">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 bg-white border border-zinc-100 rounded-full flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-all">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Email</p>
                <p className="text-zinc-900 font-medium">hello@tra-federline.com</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 bg-white border border-zinc-100 rounded-full flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-all">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Location</p>
                <p className="text-zinc-900 font-medium">San Francisco, CA</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 bg-white border border-zinc-100 rounded-full flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-all">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Inquiry</p>
                <p className="text-zinc-900 font-medium">+1 (555) 000-0000</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-100">
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-6">Digital Spaces</p>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 border border-zinc-100 rounded-full flex items-center justify-center text-zinc-600 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 bg-zinc-50 p-10 md:p-16 rounded-3xl"
        >
          {isSubmitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-4">
                <Send size={32} />
              </div>
              <h4 className="text-2xl font-light text-zinc-900">Message Received!</h4>
              <p className="text-zinc-500">Thank you for reaching out. I'll get back to you within 24 hours.</p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-xs uppercase tracking-widest font-bold text-zinc-900 border-b border-zinc-900 pb-1"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">Your Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter your name"
                    className="w-full bg-transparent border-b border-zinc-200 py-3 focus:border-zinc-900 outline-none transition-colors text-zinc-900 placeholder:text-zinc-300"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="hello@example.com"
                    className="w-full bg-transparent border-b border-zinc-200 py-3 focus:border-zinc-900 outline-none transition-colors text-zinc-900 placeholder:text-zinc-300"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">Your Message</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Tell me about your project"
                  className="w-full bg-transparent border-b border-zinc-200 py-3 focus:border-zinc-900 outline-none transition-colors text-zinc-900 placeholder:text-zinc-300 resize-none"
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                />
              </div>
              <button 
                type="submit"
                className="group flex items-center gap-3 bg-zinc-900 text-white px-10 py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-zinc-800 transition-all w-full md:w-auto"
              >
                Send Message
                <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  );
};
