
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 60, damping: 15 }
    }
  };

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-blue-500 font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 sm:mb-4"
          >
            Pricing
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8"
          >
            Simple, Transparent Pricing
          </motion.h3>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-4 select-none" 
            onClick={() => setIsAnnual(!isAnnual)}
          >
            <span className={`text-sm font-medium cursor-pointer ${!isAnnual ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
            <button 
              className="w-14 h-8 bg-neutral-800 rounded-full relative p-1 transition-colors border border-white/10"
              aria-label="Toggle Annual Pricing"
            >
              <div className={`w-6 h-6 bg-purple-600 rounded-full transition-transform duration-300 shadow-lg ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm font-medium cursor-pointer ${isAnnual ? 'text-white' : 'text-gray-500'}`}>
              Annual <span className="text-green-500 text-xs ml-1 font-bold bg-green-500/10 px-2 py-1 rounded-full">-17%</span>
            </span>
          </motion.div>
        </div>

        <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-md md:max-w-none mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
        >
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div 
              key={plan.name}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className={`relative bg-neutral-900/40 border rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col transition-colors duration-300 hover:bg-neutral-900/60 ${
                plan.recommended 
                    ? 'border-purple-600/50 shadow-[0_0_50px_rgba(139,92,246,0.1)] md:scale-[1.05] z-10' 
                    : 'border-white/10 hover:border-white/20'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-2 whitespace-nowrap">
                  <Zap className="w-3 h-3 fill-current" /> Most Popular
                </div>
              )}

              <div className="mb-6 sm:mb-8">
                <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                <p className="text-gray-400 text-sm mb-4 sm:mb-6 h-auto sm:h-10 leading-snug">{plan.description}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">${isAnnual ? (plan.annualPrice / 12).toFixed(0) : plan.price}</span>
                  <span className="text-gray-500 mb-1.5 font-medium">/mo</span>
                </div>
              </div>

              <div className="space-y-4 mb-8 sm:mb-10 flex-grow">
                <div className="h-px w-full bg-white/5 mb-6" />
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0 text-green-500">
                        <Check className="w-3 h-3" />
                    </div>
                    <span className="text-sm text-gray-300 leading-tight">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-3 sm:py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 text-sm sm:text-base ${
                plan.recommended 
                  ? 'bg-purple-600 hover:bg-purple-700 shadow-lg hover:shadow-purple-600/25 text-white' 
                  : 'bg-white text-black hover:bg-gray-200'
              }`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
