import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer, staggerItem } from '@/hooks/use-scroll-animation';

export default function Why() {
  const { ref: sectionRef, isInView: sectionInView } = useScrollAnimation(0.2);
  const { ref: questionsRef, isInView: questionsInView } = useScrollAnimation(0.3);

  const questions = [
    "Which pollutants should the air purifier target?",
    "What essential features should be included in the product?",
    "Which cities show the highest and most urgent demand for air purifiers?",
    "How can R&D be aligned with regional pollution trends and health impacts?"
  ];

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
          <h2 className="text-6xl lg:text-8xl font-light text-white mb-8">
            Why ?
          </h2>
          <p className="text-2xl lg:text-3xl text-gray-300 font-light">
            Resolving Key Business Questions ?
          </p>
        </motion.div>

        <motion.div 
          ref={questionsRef}
          initial="hidden"
          animate={questionsInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="max-w-4xl mx-auto space-y-6"
        >
          {questions.map((question, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-full px-8 py-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <p className="text-black text-lg lg:text-xl font-medium leading-relaxed">
                {question}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}