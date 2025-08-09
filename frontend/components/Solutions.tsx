import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BarChart3, Shield, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeInUp, staggerContainer, staggerItem } from '@/hooks/use-scroll-animation';

export default function Solutions() {
  const { ref: sectionRef, isInView: sectionInView } = useScrollAnimation(0.2);
  const { ref: headerRef, isInView: headerInView } = useScrollAnimation(0.3);
  const { ref: cardsRef, isInView: cardsInView } = useScrollAnimation(0.4);

  const solutions = [
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Real-time Analytics",
      description: "Monitor air quality data across multiple cities with live AQI tracking and predictive modeling."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Health Impact Assessment",
      description: "Analyze health data correlation with pollution levels to understand market demand drivers."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Smart Purification",
      description: "AI-powered air purifiers that adapt to local pollution patterns and user behavior."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Market Positioning",
      description: "Data-driven insights for optimal product placement and R&D investment decisions."
    }
  ];

  return (
    <section id="solutions" className="bg-black py-20 lg:py-32">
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
            Our Solutions
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive data-driven approach to tackle India's air pollution crisis with innovative technology and strategic insights.
          </p>
        </motion.div>

        <motion.div 
          ref={cardsRef}
          initial="hidden"
          animate={cardsInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="group border border-gray-800 bg-gray-900 shadow-lg">
                <CardContent className="p-8 text-center">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gray-700 transition-colors"
                  >
                    <div className="text-white">
                      {solution.icon}
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {solution.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {solution.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={cardsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 px-8 py-4 text-lg">
              Learn More About Our Solutions
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}