import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer, staggerItem } from '@/hooks/use-scroll-animation';

export default function SpecialThanks() {
  const { ref: sectionRef, isInView: sectionInView } = useScrollAnimation(0.2);
  const { ref: logosRef, isInView: logosInView } = useScrollAnimation(0.3);

  return (
    <section className="bg-black py-20 lg:py-32">
      <motion.div 
        ref={sectionRef}
        initial="hidden"
        animate={sectionInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="container mx-auto px-6 lg:px-12"
      >
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-light text-white mb-6 tracking-[0.2em]">
            SPECIAL THANKS
          </h2>
          <p className="text-xl text-gray-300 tracking-[0.1em]">
            PROVIDING THIS OPPORTUNITY
          </p>
        </motion.div>

        <motion.div 
          ref={logosRef}
          initial="hidden"
          animate={logosInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="flex justify-center mb-12"
        >
          <motion.div 
            variants={staggerItem}
            className="grid grid-cols-2 gap-0 max-w-2xl"
          >
            {/* Code Basics Logo */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-8 flex flex-col items-center justify-center relative cursor-pointer"
              onClick={() => window.open('https://codebasics.io/', '_blank')}
            >
              <motion.div 
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.3 }}
                className="w-40 h-40 flex items-center justify-center mb-4"
              >
                <img 
                  src="/codebasics.png" 
                  alt="Code Basics Logo" 
                  className="w-full h-full object-contain scale-1000"
                />
              </motion.div>
            </motion.div>

            {/* Dataful Logo */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-red-700 p-8 flex flex-col items-center justify-center relative cursor-pointer"
              onClick={() => window.open('https://dataful.in/', '_blank')}
            >
              <motion.div 
                whileHover={{ rotate: -5 }}
                transition={{ duration: 0.3 }}
                className="w-40 h-40 flex items-center justify-center mb-4"
              >
                <img 
                  src="/dataful.png" 
                  alt="Dataful Logo" 
                  className="w-full h-full object-contain scale-125"
                />
              </motion.div>
            </motion.div>


          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">CODE BASICS</h3>
            <p className="text-gray-300 text-lg">Learning knows no limits</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">DATAFUL</h3>
            <p className="text-gray-300 text-lg">Clear & Structured Data</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}