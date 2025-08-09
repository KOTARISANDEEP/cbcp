'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp } from '@/hooks/use-scroll-animation';

export default function ThankYou() {
  const [email, setEmail] = useState('');
  const { ref: sectionRef, isInView: sectionInView } = useScrollAnimation(0.3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
    console.log('Email submitted:', email);
    setEmail('');
  };

  return (
    <section className="bg-black py-20 lg:py-32">
      <motion.div 
        ref={sectionRef}
        initial="hidden"
        animate={sectionInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="container mx-auto px-6 lg:px-12 text-center"
      >
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-6xl lg:text-8xl font-script text-white mb-12" style={{ fontFamily: 'cursive' }}>
            Thank You
          </h2>
          
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            onSubmit={handleSubmit} 
            className="relative max-w-md mx-auto"
          >
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-4 text-lg rounded-full border-2 border-gray-600 bg-black text-white focus:border-white focus:ring-0 pr-16"
              required
            />
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button
                type="submit"
                size="icon"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white text-black hover:bg-gray-200 rounded-full"
              >
                <ArrowRight size={20} />
              </Button>
            </motion.div>
          </motion.form>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={sectionInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-gray-300 mt-8 text-lg"
          >
            Stay updated with our latest research and solutions for cleaner air.
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
}