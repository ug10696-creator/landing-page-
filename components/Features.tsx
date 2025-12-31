
import React from 'react';
import { motion } from 'framer-motion';
import { Brain, LineChart, Trophy, Zap, Puzzle, TrendingUp } from 'lucide-react';
import { FEATURES } from '../constants';

const IconMap: Record<string, any> = {
  Brain, LineChart, Trophy, Zap, Puzzle, TrendingUp
};

const Features: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 70, damping: 15 }
    }
  };

  return (
    <section id="features" className="py-16 sm:py-24 bg-black relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-0 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-purple-600/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-blue-600/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-purple-500 font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 sm:mb-4"
          >
            Core Features
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 tracking-tight"
          >
            Master Your Edge
          </motion.h3>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 auto-rows-fr"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {FEATURES.map((feature, idx) => {
            const Icon = IconMap[feature.icon];
            // Adjust col-span for responsive layouts: reset to col-span-1 on mobile if needed, or keep provided size
            const gridClass = feature.gridSize ? `md:${feature.gridSize}` : 'md:col-span-1';
            
            return (
              <motion.div
                key={feature.id}
                variants={itemVariants}
                className={`${gridClass} col-span-1 group relative bg-neutral-900/40 border border-white/10 hover:border-white/20 rounded-2xl sm:rounded-3xl p-5 sm:p-8 hover:bg-neutral-900/60 transition-colors duration-300 flex flex-col`}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                {/* Accent Background Glow */}
                <div 
                  className="absolute -right-20 -top-20 w-48 h-48 sm:w-64 sm:h-64 rounded-full blur-[60px] sm:blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none"
                  style={{ backgroundColor: feature.color }}
                />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="mb-4 sm:mb-6">
                    <div 
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110"
                      style={{ 
                        backgroundColor: `${feature.color}15`, 
                        border: `1px solid ${feature.color}30`
                      }}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: feature.color }} />
                    </div>
                  </div>

                  <h4 className="text-lg sm:text-2xl font-bold mb-3 sm:mb-4 group-hover:text-white transition-colors">
                    {feature.title}
                  </h4>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 flex-grow">
                    {feature.description}
                  </p>
                  
                  <div className="mt-auto">
                    <button 
                        className="text-xs sm:text-sm font-bold flex items-center gap-2 transition-all duration-300 group-hover:gap-3 group/btn"
                        style={{ color: feature.color }}
                    >
                        Learn more 
                        <Zap className="w-3 h-3 fill-current transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
