import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockServices } from '@/data/mock';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

const ServicesSection = () => {
  const [expandedService, setExpandedService] = useState(null);
  const location = useLocation();
  const isStandalonePage = location.pathname === '/services';

  const toggleService = (index) => {
    setExpandedService(expandedService === index ? null : index);
  };

  const content = (
    <>
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2 
          className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent leading-tight"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Our Development Services
        </motion.h2>
        <motion.p 
          className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Professional software development services using modern technologies and best practices
        </motion.p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockServices.map((service, index) => (
          <motion.div
            key={index}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-white mb-3 leading-tight">{service.title}</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">{service.shortDescription}</p>
              
              <button
                onClick={() => toggleService(index)}
                className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200 leading-none"
              >
                {expandedService === index ? 'Show Less' : 'Learn More'}
              </button>
            </div>

            {expandedService === index && (
              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3 leading-tight">What we offer:</h4>
                  <ul className="space-y-2">
                    {service.offerings.map((offering, i) => (
                      <li key={i} className="text-gray-300 text-sm flex items-start leading-relaxed">
                        <span className="text-blue-400 mr-2 leading-none">•</span>
                        {offering}
                      </li>
                    ))}
                  </ul>
                </div>

                {service.examples && service.examples.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3 leading-tight">Examples:</h4>
                    <Carousel className="w-full">
                      <CarouselContent>
                        {service.examples.map((example, idx) => (
                          <CarouselItem key={idx}>
                            <div className="bg-gray-700 rounded-lg p-4">
                              <img 
                                src={example.image} 
                                alt={example.name}
                                className="w-full h-32 object-cover rounded-lg mb-3"
                              />
                              <h5 className="font-semibold text-white mb-2 leading-tight">{example.name}</h5>
                              <p className="text-gray-300 text-sm leading-relaxed">{example.description}</p>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious />
                      <CarouselNext />
                    </Carousel>
                  </div>
                )}

                <Link
                  to={`/services/${service.path}`}
                  className="block w-full text-center bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 leading-none"
                >
                  View Details
                </Link>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </>
  );

  if (isStandalonePage) {
    return (
      <div className="min-h-screen bg-gray-900 pt-28">
        <div className="max-w-6xl mx-auto px-6 py-16">
          {content}
        </div>
      </div>
    );
  }

  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        {content}
      </div>
    </section>
  );
};

export default ServicesSection;


