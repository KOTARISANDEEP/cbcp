import { Card, CardContent } from '@/components/ui/card';
import { Database, TrendingUp, Users, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer, staggerItem } from '@/hooks/use-scroll-animation';

export default function Methodology() {
  const { ref: sectionRef, isInView: sectionInView } = useScrollAnimation(0.2);
  const { ref: headerRef, isInView: headerInView } = useScrollAnimation(0.3);
  const { ref: cardsRef, isInView: cardsInView } = useScrollAnimation(0.4);

  const steps = [
    {
      icon: <Database className="w-12 h-12" />,
      title: "Data Collection",
      description: "Gather comprehensive datasets from AQI monitors, health records, vehicle registrations, and population statistics across major Indian cities."
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Pattern Analysis", 
      description: "Apply advanced analytics to identify correlations between pollution levels, health impacts, and consumer behavior patterns."
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Market Segmentation",
      description: "Segment potential customers based on pollution exposure, health concerns, and purchasing power to identify target markets."
    },
    {
      icon: <MapPin className="w-12 h-12" />,
      title: "Strategic Positioning",
      description: "Develop data-driven recommendations for product features, pricing, and market entry strategies based on regional insights."
    }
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
          ref={headerRef}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            Our Methodology
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A systematic approach to transform raw data into actionable business intelligence for strategic decision making.
          </p>
        </motion.div>

        <motion.div 
          ref={cardsRef}
          initial="hidden"
          animate={cardsInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="group border border-gray-800 bg-gray-900 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                      className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-gray-700 transition-colors"
                    >
                      <div className="text-white">
                        {step.icon}
                      </div>
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-4">
                        {step.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed text-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}