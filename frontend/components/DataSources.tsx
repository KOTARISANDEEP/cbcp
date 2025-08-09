import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer, staggerItem } from '@/hooks/use-scroll-animation';

export default function DataSources() {
  const { ref: sectionRef, isInView: sectionInView } = useScrollAnimation(0.2);
  const { ref: cardsRef, isInView: cardsInView } = useScrollAnimation(0.3);

  const dataSources = [
    {
      name: "AQI dataset",
      file: "/aqi.csv"
    },
    {
      name: "Health (IDSP) data", 
      file: "/idsp.csv"
    },
    {
      name: "Vehicle registrations",
      file: "/vahan.csv"
    },
    {
      name: "Population projections",
      file: "/population_projection.csv"
    }
  ];

  return (
    <section id="data" className="bg-black text-white py-20 lg:py-32">
      <motion.div 
        ref={sectionRef}
        initial="hidden"
        animate={sectionInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="container mx-auto px-6 lg:px-12"
      >
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-5xl lg:text-6xl font-light text-center mb-16"
        >
          Data Sources
        </motion.h2>
        
        <motion.div 
          ref={cardsRef}
          initial="hidden"
          animate={cardsInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {dataSources.map((source, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                whileHover={{ cursor: 'pointer' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = source.file;
                  link.download = source.file.split('/').pop() || 'download.csv';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8 text-center">
                    <h3 className="text-lg font-medium text-black leading-relaxed">
                      {source.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-2">Click to download</p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}