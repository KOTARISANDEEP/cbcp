import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, slideInLeft, slideInRight } from '@/hooks/use-scroll-animation';

export default function ProblemStatement() {
  const { ref: sectionRef, isInView: sectionInView } = useScrollAnimation(0.2);
  const { ref: textRef, isInView: textInView } = useScrollAnimation(0.3);
  const { ref: visualRef, isInView: visualInView } = useScrollAnimation(0.4);

  return (
    <section id="problem" className="bg-black text-white py-20 lg:py-32">
      <motion.div 
        ref={sectionRef}
        initial="hidden"
        animate={sectionInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="container mx-auto px-6 lg:px-12"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            ref={textRef}
            initial="hidden"
            animate={textInView ? "visible" : "hidden"}
            variants={slideInLeft}
            className="space-y-8"
          >
            <h2 className="text-5xl lg:text-7xl font-bold leading-tight">
              PROBLEM
              <br />
              STATEMENT
            </h2>
            
            <p className="text-lg lg:text-xl text-gray-300 leading-relaxed">
              AirPure Innovations aims to develop air purifiers amidst India's severe air pollution crisis but lacks clarity on real market demand. To proceed confidently, the company needs data-driven insights on pollution severity, health impacts, and consumer behavior. The challenge is to analyze real-time AQI, health, vehicle, and population data to guide strategic product and R&D decisions.
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={() => window.open('https://codebasics.io/challenges/codebasics-resume-project-challenge/20', '_blank')}
                className="bg-white text-black hover:bg-gray-100 px-8 py-4 text-lg rounded-full"
              >
                View More
              </Button>
            </motion.div>
          </motion.div>

          <motion.div 
            ref={visualRef}
            initial="hidden"
            animate={visualInView ? "visible" : "hidden"}
            variants={slideInRight}
            className="relative"
          >
            <div className="bg-gradient-to-br from-blue-900 to-purple-900 rounded-2xl p-8 shadow-2xl">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-sm text-gray-300">SPONSORED BY CODEBASICS</div>
              </div>

              {/* DATAFUL Badge */}
              <div className="bg-white rounded-lg px-4 py-2 w-fit mb-6">
                <span className="text-black font-bold">DATAFUL - CODEBASICS</span>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-6 text-white">
                PRODUCT MARKET FIT ANALYSIS
              </h3>

              {/* Profit Goal */}
              <div className="bg-yellow-400 rounded-lg px-4 py-2 w-fit mb-8">
                <div className="text-[#1a1b3a] font-bold">
                  PROFIT GOAL: ₹50,000
                </div>
              </div>

              {/* Chart Area */}
              <div className="relative h-40 bg-gradient-to-r from-blue-800 to-purple-800 rounded-lg mb-6 overflow-hidden">
                <div className="absolute inset-0 flex items-end justify-center space-x-2 p-4">
                  <div className="w-8 h-16 bg-blue-400 rounded-t"></div>
                  <div className="w-8 h-24 bg-blue-500 rounded-t"></div>
                  <div className="w-8 h-32 bg-blue-600 rounded-t"></div>
                  <div className="w-8 h-20 bg-purple-500 rounded-t"></div>
                  <div className="w-8 h-28 bg-purple-600 rounded-t"></div>
                </div>
              </div>

              {/* City Skyline */}
              <div className="relative h-24 bg-gradient-to-t from-purple-900 to-transparent rounded-lg">
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center space-x-1 p-2">
                  <div className="w-4 h-8 bg-gray-600 rounded-t"></div>
                  <div className="w-6 h-12 bg-gray-700 rounded-t"></div>
                  <div className="w-4 h-6 bg-gray-500 rounded-t"></div>
                  <div className="w-8 h-16 bg-gray-800 rounded-t"></div>
                  <div className="w-5 h-10 bg-gray-600 rounded-t"></div>
                  <div className="w-6 h-14 bg-gray-700 rounded-t"></div>
                  <div className="w-4 h-8 bg-gray-500 rounded-t"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}