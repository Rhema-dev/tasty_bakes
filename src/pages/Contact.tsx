import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const openGoogleMaps = () => {
    const address = "13 Bukavu Road, after Ovid Clothing Before UlcO Street Warri, Sapele, Delta State";
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/3298636/pexels-photo-3298636.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
          }}
        >
          <div className="absolute inset-0 bg-black opacity-60"></div>
        </div>
        <ScrollReveal>
          <div className="relative z-10 text-center text-white">
            <motion.h1 
              className="text-5xl md:text-6xl font-bold mb-4"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Contact Us
            </motion.h1>
            <motion.p 
              className="text-xl"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Let's create something delicious together
            </motion.p>
          </div>
        </ScrollReveal>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-yellow-600 mb-4">Get In Touch</h2>
              <p className="text-lg text-gray-600">We'd love to hear from you</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <ScrollReveal delay={0.1}>
              <motion.div 
                className="text-center bg-white p-8 rounded-lg shadow-lg"
                whileHover={{ y: -5, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="text-yellow-600 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">Location</h3>
                <p className="text-gray-600 mb-4">13 Bukavu Road, after Ovid Clothing Before UlcO Street Warri, Sapele, Delta State</p>
                <button 
                  onClick={openGoogleMaps}
                  className="text-yellow-600 hover:text-yellow-700 font-semibold transition-colors"
                >
                  Get Directions
                </button>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <motion.div 
                className="text-center bg-white p-8 rounded-lg shadow-lg"
                whileHover={{ y: -5, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="text-yellow-600 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">Phone</h3>
                <p className="text-gray-600">+234 8060 0942 27</p>
                <p className="text-gray-600">+234 7065 0781 36</p>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <motion.div 
                className="text-center bg-white p-8 rounded-lg shadow-lg"
                whileHover={{ y: -5, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="text-yellow-600 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">Email</h3>
                <p className="text-gray-600">tastymaloves@gmail.com</p>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <motion.div 
                className="text-center bg-white p-8 rounded-lg shadow-lg"
                whileHover={{ y: -5, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="text-yellow-600 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">Hours</h3>
                <p className="text-gray-600">Monday - Sunday</p>
                <p className="text-gray-600">8am - 11pm</p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Send Us a Message</h2>
              <p className="text-lg text-gray-600">We'll get back to you as soon as possible</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <motion.form 
              onSubmit={handleSubmit}
              className="bg-gray-50 p-8 rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <motion.div whileFocus={{ scale: 1.02 }}>
                  <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                    placeholder="Your full name"
                  />
                </motion.div>

                <motion.div whileFocus={{ scale: 1.02 }}>
                  <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                    placeholder="your.email@example.com"
                  />
                </motion.div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <motion.div whileFocus={{ scale: 1.02 }}>
                  <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                    placeholder="+234 xxx xxx xxxx"
                  />
                </motion.div>

                <motion.div whileFocus={{ scale: 1.02 }}>
                  <label className="block text-gray-700 font-semibold mb-2">Subject *</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select a subject</option>
                    <option value="catering">Catering Services</option>
                    <option value="cakes">Custom Cakes</option>
                    <option value="academy">Culinary Academy</option>
                    <option value="general">General Inquiry</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </motion.div>
              </div>

              <motion.div className="mb-6" whileFocus={{ scale: 1.02 }}>
                <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all resize-none"
                  placeholder="Tell us about your event, requirements, or any questions you have..."
                ></textarea>
              </motion.div>

              <motion.button
                type="submit"
                disabled={isSubmitted}
                className={`w-full py-4 px-8 rounded-lg font-semibold text-lg transition-all ${
                  isSubmitted 
                    ? 'bg-green-600 text-white' 
                    : 'bg-yellow-600 hover:bg-yellow-700 text-white hover:shadow-lg'
                }`}
                whileHover={!isSubmitted ? { scale: 1.02 } : {}}
                whileTap={!isSubmitted ? { scale: 0.98 } : {}}
              >
                {isSubmitted ? (
                  <span className="flex items-center justify-center">
                    <CheckCircle className="mr-2" size={24} />
                    Message Sent Successfully!
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    <Send className="mr-2" size={20} />
                    Send Message
                  </span>
                )}
              </motion.button>
            </motion.form>
          </ScrollReveal>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-yellow-600 mb-4">Find Us</h2>
              <p className="text-lg text-gray-600">Visit our bakery in the heart of Delta State</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <motion.div 
              className="bg-white p-8 rounded-lg shadow-lg text-center"
              whileHover={{ y: -5 }}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-4">Tasty Bakes Location</h3>
                <p className="text-gray-600 mb-6">13 Bukavu Road, after Ovid Clothing Before UlcO Street<br />Warri, Sapele, Delta State</p>
                <motion.button
                  onClick={openGoogleMaps}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 rounded-lg font-semibold transition-all inline-flex items-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MapPin className="mr-2" size={20} />
                  GET DIRECTIONS ON GOOGLE MAPS
                </motion.button>
              </div>
              
              {/* Placeholder for map - in a real app, you'd integrate Google Maps */}
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin size={48} className="mx-auto mb-4" />
                  <p>Interactive Map</p>
                  <p className="text-sm">Click "Get Directions" to open in Google Maps</p>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};