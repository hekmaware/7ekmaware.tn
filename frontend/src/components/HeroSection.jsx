import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Code3DAnimation from './Code3DAnimation';
import AnimatedBackground from './AnimatedBackground';
import Animated3DLogo from './Animated3DLogo';

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-screen">
      <AnimatedBackground />
      <Code3DAnimation />
      
      {/* 3D Animated Logo */}
      <div className="absolute top-20 left-0 right-0 h-24 z-5 flex items-center justify-center">
        <Animated3DLogo />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 text-center relative z-10 w-full py-16">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent leading-normal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ lineHeight: '1.2' }}
          >
            Software Development Excellence
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            We build robust web applications, mobile apps, and enterprise software solutions using cutting-edge technologies and modern development practices.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/services" 
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 leading-none shadow-lg hover:shadow-blue-500/25"
            >
              Explore Services
            </Link>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/contact" 
              className="px-8 py-4 border-2 border-blue-400 text-blue-400 font-semibold rounded-lg hover:bg-blue-400 hover:text-white transition-all duration-300 leading-none backdrop-blur-sm bg-white/5"
            >
              Get Started
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Floating stats */}
        <motion.div 
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          {[
            { number: "150+", label: "Software Projects" },
            { number: "75+", label: "Happy Clients" },
            { number: "5+", label: "Years Experience" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300 text-sm md:text-base">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;



