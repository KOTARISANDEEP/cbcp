'use client';

import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, scaleIn } from '@/hooks/use-scroll-animation';

export default function Hero() {
  const { ref: titleRef, isInView: titleInView } = useScrollAnimation(0.3);
  const { ref: imageRef, isInView: imageInView } = useScrollAnimation(0.5);

  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden pt-24">

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <motion.h1 
          ref={titleRef}
          initial="hidden"
          animate={titleInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-6xl md:text-8xl lg:text-9xl font-light mb-12 leading-tight"
        >
          Air Pollution
        </motion.h1>
        
        {/* Central Image with Play Button */}
        <motion.div 
          ref={imageRef}
          initial="hidden"
          animate={imageInView ? "visible" : "hidden"}
          variants={scaleIn}
          className="relative max-w-2xl mx-auto mb-8"
        >
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            <video 
              src="/hero.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-[400px] object-cover scale-110"
            />
            
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Left and Right Labels */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-8 z-10"
      >
        <div className="text-white font-light text-lg">
          DATAFUL
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 right-8 z-10"
      >
        <div className="text-white font-light text-lg text-right">
          CODEBASICS
          <br />
          CHALLENGE
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={24} className="text-white/50" />
        </motion.div>
      </motion.div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gray-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gray-600 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}