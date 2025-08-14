import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

const galleryImages = [
  {
    id: 1,
    src: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    title: 'Chocolate Delight Cake',
    category: 'Cakes'
  },
  {
    id: 2,
    src: 'https://images.pexels.com/photos/1586947/pexels-photo-1586947.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    title: 'Artisan Hamburgers',
    category: 'Savory'
  },
  {
    id: 3,
    src: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    title: 'Gourmet Pizza',
    category: 'Savory'
  },
  {
    id: 4,
    src: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    title: 'Vanilla Cupcakes',
    category: 'Cupcakes'
  },
  {
    id: 5,
    src: 'https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    title: 'Fresh Pastries',
    category: 'Pastries'
  },
  {
    id: 6,
    src: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    title: 'Catering Spread',
    category: 'Catering'
  },
  {
    id: 7,
    src: 'https://images.pexels.com/photos/4099094/pexels-photo-4099094.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    title: 'Culinary Workshop',
    category: 'Academy'
  },
  {
    id: 8,
    src: 'https://images.pexels.com/photos/3185509/pexels-photo-3185509.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    title: 'Professional Service',
    category: 'Service'
  },
  {
    id: 9,
    src: 'https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    title: 'Expert Team',
    category: 'Team'
  }
];

const categories = ['All', 'Cakes', 'Cupcakes', 'Pastries', 'Savory', 'Catering', 'Academy', 'Service', 'Team'];

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (id: number) => setSelectedImage(id);
  const closeLightbox = () => setSelectedImage(null);

  const currentImageIndex = selectedImage ? galleryImages.findIndex(img => img.id === selectedImage) : -1;
  const currentImage = selectedImage ? galleryImages[currentImageIndex] : null;

  const nextImage = () => {
    if (currentImageIndex < galleryImages.length - 1) {
      setSelectedImage(galleryImages[currentImageIndex + 1].id);
    }
  };

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setSelectedImage(galleryImages[currentImageIndex - 1].id);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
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
              Our Gallery
            </motion.h1>
            <motion.p 
              className="text-xl"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              A visual feast of our culinary creations
            </motion.p>
          </div>
        </ScrollReveal>
      </section>

      {/* Filter Buttons */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all ${
                    selectedCategory === category
                      ? 'bg-yellow-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-yellow-100 shadow-md'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </ScrollReveal>

          {/* Gallery Grid */}
          <motion.div 
            className="grid md:grid-cols-3 lg:grid-cols-4 gap-6"
            layout
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <ScrollReveal key={image.id} delay={index * 0.1}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    className="relative group cursor-pointer rounded-lg overflow-hidden shadow-lg"
                    onClick={() => openLightbox(image.id)}
                  >
                    <div 
                      className="h-64 bg-cover bg-center"
                      style={{ backgroundImage: `url('${image.src}')` }}
                    >
                      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="text-white text-center">
                          <h3 className="text-lg font-bold mb-2">{image.title}</h3>
                          <p className="text-sm">{image.category}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentImage.src}
                alt={currentImage.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white hover:text-yellow-400 transition-colors"
              >
                <X size={32} />
              </button>

              {/* Navigation buttons */}
              {currentImageIndex > 0 && (
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-400 transition-colors"
                >
                  <ChevronLeft size={48} />
                </button>
              )}
              
              {currentImageIndex < galleryImages.length - 1 && (
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-400 transition-colors"
                >
                  <ChevronRight size={48} />
                </button>
              )}

              {/* Image info */}
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">{currentImage.title}</h3>
                <p className="text-sm text-gray-300">{currentImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};