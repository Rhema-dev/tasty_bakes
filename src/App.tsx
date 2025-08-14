import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Phone, Mail, ChefHat, Award, Users, Star, Instagram, Facebook, Twitter, Menu as MenuIcon, X } from 'lucide-react';
import { ScrollReveal } from './components/ScrollReveal';
import { ParallaxSection } from './components/ParallaxSection';
import { FloatingElements } from './components/FloatingElements';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  const scrollToSection = (sectionId: string) => {
    if (isHomePage) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const openGoogleMaps = () => {
    const address = "13 Bukavu Road, after Ovid Clothing Before UlcO Street Warri, Sapele, Delta State";
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-black bg-opacity-20 backdrop-blur-sm transition-all duration-300"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/">
          <motion.div 
            className="text-2xl font-bold text-white"
            whileHover={{ scale: 1.05 }}
          >
            Tasty Bakes
          </motion.div>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-white">
          <Link to="/" className="hover:text-yellow-300 transition-colors">Home</Link>
          {isHomePage && (
            <>
              <button onClick={() => scrollToSection('about')} className="hover:text-yellow-300 transition-colors">About</button>
              <button onClick={() => scrollToSection('services')} className="hover:text-yellow-300 transition-colors">Services</button>
              <button onClick={() => scrollToSection('menu')} className="hover:text-yellow-300 transition-colors">Menu</button>
            </>
          )}
          <Link to="/gallery" className="hover:text-yellow-300 transition-colors">Gallery</Link>
          <Link to="/contact" className="hover:text-yellow-300 transition-colors">Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black bg-opacity-90 mt-4 rounded-lg"
          >
            <div className="flex flex-col space-y-4 p-6 text-white">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-yellow-300 transition-colors">Home</Link>
              {isHomePage && (
                <>
                  <button onClick={() => scrollToSection('about')} className="hover:text-yellow-300 transition-colors text-left">About</button>
                  <button onClick={() => scrollToSection('services')} className="hover:text-yellow-300 transition-colors text-left">Services</button>
                  <button onClick={() => scrollToSection('menu')} className="hover:text-yellow-300 transition-colors text-left">Menu</button>
                </>
              )}
              <Link to="/gallery" onClick={() => setIsMenuOpen(false)} className="hover:text-yellow-300 transition-colors">Gallery</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-yellow-300 transition-colors">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const HomePage: React.FC = () => {
  const openGoogleMaps = () => {
    const address = "13 Bukavu Road, after Ovid Clothing Before UlcO Street Warri, Sapele, Delta State";
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Parallax */}
      <ParallaxSection
        backgroundImage="https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        height="h-screen"
      >
        <FloatingElements />
        <div className="flex items-center justify-center h-full">
          <div className="text-center text-white px-6">
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              Welcome to Tasty Bakes
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Offering exquisite dishes to make every event unforgettable
            </motion.p>
            <motion.button 
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            >
              EXPLORE OUR MENU
            </motion.button>
          </div>
        </div>
      </ParallaxSection>

      {/* Our Story Section */}
      <section id="about" className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-orange-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <ScrollReveal>
            <div className="text-center mb-16">
              <motion.h2 
                className="text-4xl md:text-5xl font-bold text-yellow-600 mb-4"
                whileInView={{ scale: [0.8, 1.1, 1] }}
                transition={{ duration: 0.8 }}
              >
                Our Story
              </motion.h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                The years behind Tasty Bakes
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.2}>
              <motion.div 
                className="text-center bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
                whileHover={{ y: -10, rotateY: 5 }}
              >
                <motion.div 
                  className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <ChefHat className="text-yellow-600 w-8 h-8" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">Our Journey</h3>
                <p className="text-gray-600">
                  Tasty Bakes began as a small corner bakery and has grown into Delta State's premier catering and confectionery destination. Through dedication and unwavering commitment to excellence, we've become a cornerstone of exceptional service.
                </p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.4}>
              <motion.div 
                className="text-center bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
                whileHover={{ y: -10, rotateY: 5 }}
              >
                <motion.div 
                  className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Award className="text-yellow-600 w-8 h-8" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-gray-600">
                  We combine traditional recipes with innovative techniques to create unforgettable dining experiences that reflect our commitment to quality, creativity and exceptional service.
                </p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.6}>
              <motion.div 
                className="text-center bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
                whileHover={{ y: -10, rotateY: 5 }}
              >
                <motion.div 
                  className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Star className="text-yellow-600 w-8 h-8" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">Core Values</h3>
                <p className="text-gray-600">
                  Authentic ingredients, customer loyalty. A diverse team dedicated to quality. Passion to inspire, you can taste.
                </p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Visit Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12">Visit Us</h2>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <ScrollReveal delay={0.2} direction="left">
              <div className="space-y-6">
                <motion.div 
                  className="flex items-center justify-center md:justify-start"
                  whileHover={{ x: 10 }}
                >
                  <Clock className="text-yellow-600 mr-4 w-6 h-6" />
                  <div>
                    <p className="font-semibold">Hours</p>
                    <p className="text-gray-600">Monday - Sunday: 8am - 11pm</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center justify-center md:justify-start"
                  whileHover={{ x: 10 }}
                >
                  <MapPin className="text-yellow-600 mr-4 w-6 h-6" />
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-gray-600">13 Bukavu Road, after Ovid Clothing Before UlcO Street Warri, Sapele, Delta State</p>
                  </div>
                </motion.div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.4} direction="right">
              <div className="space-y-6">
                <motion.div 
                  className="flex items-center justify-center md:justify-start"
                  whileHover={{ x: 10 }}
                >
                  <Phone className="text-yellow-600 mr-4 w-6 h-6" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-600">+234 8060 0942 27 • +234 7065 0781 36</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center justify-center md:justify-start"
                  whileHover={{ x: 10 }}
                >
                  <Mail className="text-yellow-600 mr-4 w-6 h-6" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-600">tastymaloves@gmail.com</p>
                  </div>
                </motion.div>
              </div>
            </ScrollReveal>
          </div>
          
          <ScrollReveal delay={0.6}>
            <motion.button 
              onClick={openGoogleMaps}
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-lg"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(212, 175, 55, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              GET DIRECTIONS ON GOOGLE MAPS
            </motion.button>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-yellow-600 mb-4">Our Services</h2>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.2}>
              <motion.div 
                className="relative rounded-lg overflow-hidden shadow-lg group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div 
                  className="h-80 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: "url('https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
                  }}
                >
                  <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-end p-6">
                    <motion.div 
                      className="text-white"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h3 className="text-2xl font-bold mb-2">Cakes & Pastries</h3>
                      <p>Artisanal baked goods for all occasions</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.4}>
              <motion.div 
                className="relative rounded-lg overflow-hidden shadow-lg group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div 
                  className="h-80 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: "url('https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
                  }}
                >
                  <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-end p-6">
                    <motion.div 
                      className="text-white"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <h3 className="text-2xl font-bold mb-2">Catering Services</h3>
                      <p>Full catering services for events</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.6}>
              <motion.div 
                className="relative rounded-lg overflow-hidden shadow-lg group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div 
                  className="h-80 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: "url('https://images.pexels.com/photos/4099094/pexels-photo-4099094.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
                  }}
                >
                  <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-end p-6">
                    <motion.div 
                      className="text-white"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.7 }}
                    >
                      <h3 className="text-2xl font-bold mb-2">Culinary Academy</h3>
                      <p>Learn from our expert chefs</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-yellow-600 mb-4">Why Choose Us</h2>
              <p className="text-xl text-gray-600">Experience the Best in Catering with Tasty Bakes</p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <ScrollReveal delay={0.2}>
                <motion.div 
                  className="text-center bg-gray-50 p-8 rounded-lg shadow-lg"
                  whileHover={{ y: -5, rotateX: 5 }}
                >
                  <div 
                    className="h-48 bg-cover bg-center rounded-lg mb-4 transition-transform duration-300 hover:scale-105"
                    style={{
                      backgroundImage: "url('https://images.pexels.com/photos/3185509/pexels-photo-3185509.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
                    }}
                  ></div>
                  <h3 className="text-2xl font-bold mb-2">Seamless Service</h3>
                  <p className="text-gray-600">From Start to Finish</p>
                </motion.div>
              </ScrollReveal>
              
              <ScrollReveal delay={0.4}>
                <motion.div 
                  className="text-center bg-gray-50 p-8 rounded-lg shadow-lg"
                  whileHover={{ y: -5, rotateX: 5 }}
                >
                  <div 
                    className="h-48 bg-cover bg-center rounded-lg mb-4 transition-transform duration-300 hover:scale-105"
                    style={{
                      backgroundImage: "url('https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
                    }}
                  ></div>
                  <h3 className="text-2xl font-bold mb-2">Expert Team</h3>
                  <p className="text-gray-600">With Years of Experience</p>
                </motion.div>
              </ScrollReveal>
            </div>
            
            <ScrollReveal delay={0.6} direction="right">
              <motion.div 
                className="bg-gradient-to-br from-yellow-600 to-yellow-700 text-white p-8 rounded-lg shadow-xl"
                whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
              >
                <h3 className="text-2xl font-bold mb-6">Menus</h3>
                <p className="mb-6">for Every Occasion</p>
                <div className="space-y-3">
                  {['Wedding Functions', 'Corporate Events', 'Birthday Celebrations', 'Private Parties', 'Festival Catering', 'Dessert Services'].map((item, index) => (
                    <motion.div 
                      key={item}
                      className="bg-yellow-700 px-4 py-2 rounded cursor-pointer"
                      whileHover={{ x: 10, backgroundColor: "#B45309" }}
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Our Treats Section */}
      <section id="menu" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-yellow-600 mb-4">Our Treats</h2>
              <p className="text-lg text-gray-600">Browse our delicious collection</p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                image: "https://images.pexels.com/photos/1586947/pexels-photo-1586947.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
                title: "Hamburger & Bread",
                description: "Available in different shapes and sizes"
              },
              {
                image: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
                title: "Gourmet Pizza",
                description: "Available in different flavors and sizes"
              },
              {
                image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
                title: "Chocolate Cake",
                description: "Available in different shapes and sizes"
              },
              {
                image: "https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
                title: "Vanilla",
                description: "Available in different sizes"
              }
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div 
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                  whileHover={{ y: -10, rotateY: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div 
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url('${item.image}')` }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  ></motion.div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Experience Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-50 to-orange-50 opacity-50"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-yellow-600 mb-4">Our Experience</h2>
            <p className="text-lg text-gray-600 mb-16">This is our experience in summary</p>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { number: "200+", label: "Satisfied Customers" },
              { number: "100+", label: "Outstanding Reviews" },
              { number: "10+", label: "Years of Experience" }
            ].map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.2}>
                <motion.div
                  whileInView={{ scale: [0.5, 1.2, 1] }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className="text-5xl md:text-6xl font-bold text-yellow-600 mb-2">{stat.number}</div>
                  <p className="text-lg text-gray-600">{stat.label}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
          
          <ScrollReveal delay={0.8}>
            <div className="space-x-4">
              <Link to="/gallery">
                <motion.button 
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-lg"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(212, 175, 55, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Our Gallery
                </motion.button>
              </Link>
              <motion.button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Our Menu
              </motion.button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Meet the Chef Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-yellow-600 mb-4">Meet the Chef</h2>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <motion.div 
                className="h-96 bg-cover bg-center rounded-lg shadow-xl"
                style={{
                  backgroundImage: "url('https://images.pexels.com/photos/3298636/pexels-photo-3298636.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
                }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ duration: 0.3 }}
              ></motion.div>
            </ScrollReveal>
            
            <ScrollReveal direction="right" delay={0.3}>
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-3xl md:text-4xl font-bold mb-4">Chef Gladys Orieha</h3>
                <p className="text-gray-600 mb-4">
                  Chef Gladys Orieha is a highly skilled culinary professional who brings passion, creativity and expertise to the kitchen. With years of experience in the Hospitality World.
                </p>
                <p className="text-gray-600 mb-4">
                  She runs a full-city serviced, indoor & outdoor catering for occasions, ceremonies to hotels and milestone catering. She is an enthusiast.
                </p>
                <p className="text-gray-600">
                  Chef Gladys is dedicated to crafting dishes that not only taste incredible but also reflect a deep understanding of flavor, techniques and presentation.
                </p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <ScrollReveal>
              <div>
                <h3 className="text-2xl font-bold text-yellow-400 mb-6">Tasty Bakes</h3>
                <p className="text-gray-300 mb-4">
                  Confectionery & Catering Limited
                </p>
                <p className="text-gray-300 mb-6">
                  Offering exquisite dishes to make every event unforgettable
                </p>
                <div className="flex space-x-4">
                  <motion.div whileHover={{ scale: 1.2, rotate: 360 }}>
                    <Instagram className="w-6 h-6 text-gray-400 hover:text-yellow-400 cursor-pointer transition-colors" />
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.2, rotate: 360 }}>
                    <Facebook className="w-6 h-6 text-gray-400 hover:text-yellow-400 cursor-pointer transition-colors" />
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.2, rotate: 360 }}>
                    <Twitter className="w-6 h-6 text-gray-400 hover:text-yellow-400 cursor-pointer transition-colors" />
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <div>
                <h4 className="text-lg font-bold text-yellow-400 mb-6">Quick Links</h4>
                <ul className="space-y-2 text-gray-300">
                  <li><Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link></li>
                  <li><button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-yellow-400 transition-colors">About</button></li>
                  <li><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-yellow-400 transition-colors">Services</button></li>
                  <li><button onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-yellow-400 transition-colors">Menu</button></li>
                  <li><Link to="/gallery" className="hover:text-yellow-400 transition-colors">Gallery</Link></li>
                  <li><Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link></li>
                </ul>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.4}>
              <div>
                <h4 className="text-lg font-bold text-yellow-400 mb-6">Contact Us</h4>
                <div className="space-y-3 text-gray-300">
                  <p>Email: tastymaloves@gmail.com</p>
                  <p>Phone: +234 8060 0942 27 • +234 7065 0781 36</p>
                  <p>Address: 13 Bukavu Road, after Ovid Clothing Before UlcO Street, Warri Delta State</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
          
          <ScrollReveal delay={0.6}>
            <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
              <p>&copy; 2024 Tasty Bakes. All rights reserved.</p>
            </div>
          </ScrollReveal>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;