"use client";
import { motion } from 'framer-motion';
import { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <main className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="min-h-96 flex items-center justify-center px-6 py-20 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-4 font-heading tracking-tight">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">We&apos;d love to hear from you. Send us a message and we&apos;ll get back to you shortly.</p>
        </motion.div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="bg-card border border-primary/10 p-12 rounded-2xl shadow-xl">
              <div className="mb-6">
                <label className="block text-sm font-bold mb-3 font-heading" htmlFor="name">
                  Full Name
                </label>
                <input 
                  className="w-full bg-background border border-primary/20 rounded-lg py-3 px-4 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors" 
                  id="name" 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-bold mb-3 font-heading" htmlFor="email">
                  Email Address
                </label>
                <input 
                  className="w-full bg-background border border-primary/20 rounded-lg py-3 px-4 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors" 
                  id="email" 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-bold mb-3 font-heading" htmlFor="message">
                  Message
                </label>
                <textarea 
                  className="w-full bg-background border border-primary/20 rounded-lg py-3 px-4 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 transition-colors h-32 resize-none" 
                  id="message" 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  required
                ></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-foreground font-bold py-3 px-6 rounded-lg transition-all shadow-lg shadow-primary/20 font-heading"
              >
                {submitted ? '✓ Message Sent!' : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-24 px-6 border-t border-primary/10">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8">
            {[{
              icon: '📧',
              title: 'Email',
              info: 'support@Kantatero.com'
            }, {
              icon: '📱',
              title: 'Phone',
              info: '+1 (555) 123-4567'
            }, {
              icon: '📍',
              title: 'Location',
              info: 'San Francisco, CA'
            }].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-card border border-primary/10 hover:border-primary/40 p-8 rounded-2xl text-center transition-all"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2 font-heading">{item.title}</h3>
                <p className="text-muted-foreground">{item.info}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
