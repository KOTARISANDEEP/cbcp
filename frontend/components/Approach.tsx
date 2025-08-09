import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp } from '@/hooks/use-scroll-animation';
import { BarChart3 } from 'lucide-react';

export default function Approach() {
  const { ref: sectionRef, isInView: sectionInView } = useScrollAnimation(0.3);

  return (
    <section id="approach" className="bg-black text-white py-20 lg:py-32">
      <motion.div 
        ref={sectionRef}
        initial="hidden"
        animate={sectionInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="container mx-auto px-6 lg:px-12 text-center"
      >
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl lg:text-8xl font-light mb-12"
        >
          Approach
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={() => window.open('https://www.canva.com/design/DAGurXiNLg0/ZvJVrWrNJWh41YZpowmW2g/view?utm_content=DAGurXiNLg0&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h466983a088', '_blank')}
              className="bg-white text-black hover:bg-gray-100 px-12 py-6 text-xl rounded-full font-medium"
            >
              View PPt
            </Button>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={() => window.open('https://www.canva.com/design/DAGura6Czio/fMP72796ThDKGb3bnGrHog/view?utm_content=DAGura6Czio&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h40321b3730', '_blank')}
              className="bg-yellow-500 text-white hover:bg-yellow-600 px-12 py-6 text-xl rounded-full font-medium flex items-center gap-3"
            >
              <BarChart3 className="w-6 h-6" />
              View Power BI Ppt
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}