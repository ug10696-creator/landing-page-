
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle, Mail, Globe } from 'lucide-react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const toggleQuestion = (question: string) => {
    setOpenQuestion(openQuestion === question ? null : question);
  };

  return (
    <section id="faq" className="py-12 sm:py-24 bg-neutral-950 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute bottom-1/4 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-purple-900/10 rounded-full blur-[80px] sm:blur-[100px]" />
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-10 sm:mb-16 text-center lg:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-500 font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 sm:mb-4"
          >
            Support
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold"
          >
            Frequently Asked Questions
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Support Box - Bento Style */}
            {/* Using order-last lg:order-first to ensure FAQs come first on mobile */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-1 bg-neutral-900/40 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-auto lg:h-full min-h-[280px] lg:min-h-[400px] order-last lg:order-first"
            >
                <div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-6 text-blue-500 border border-blue-500/30">
                        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h4 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Still have questions?</h4>
                    <p className="text-gray-400 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                        Can't find the answer you're looking for? Our team is here to help you get started.
                    </p>
                </div>
                
                <div className="space-y-3 sm:space-y-4">
                    <button className="w-full py-3 sm:py-4 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
                        <Mail className="w-4 h-4" /> Contact Support
                    </button>
                    <button className="w-full py-3 sm:py-4 bg-neutral-800 text-white rounded-xl font-bold hover:bg-neutral-700 transition-colors border border-white/5 flex items-center justify-center gap-2 text-sm sm:text-base">
                        <Globe className="w-4 h-4" /> Help Center
                    </button>
                </div>
            </motion.div>

            {/* Accordion Box - Bento Style */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-2 bg-neutral-900/40 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8"
            >
                <div className="space-y-1">
                    {FAQS.map((faq, idx) => {
                        const isOpen = openQuestion === faq.question;
                        return (
                        <div 
                            key={faq.question}
                            className={`border-b border-white/5 last:border-0 pb-1 sm:pb-0 ${idx !== 0 ? 'pt-1 sm:pt-0' : ''}`}
                        >
                            <button 
                                className="w-full py-4 sm:py-5 flex justify-between items-start text-left gap-4 group select-none"
                                onClick={() => toggleQuestion(faq.question)}
                            >
                                <span className={`text-base sm:text-lg font-medium transition-colors leading-snug ${isOpen ? 'text-purple-400' : 'text-gray-300 group-hover:text-white'}`}>
                                    {faq.question}
                                </span>
                                <span className={`mt-0.5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                                    <ChevronDown className={`w-5 h-5 ${isOpen ? 'text-purple-400' : 'text-gray-500'}`} />
                                </span>
                            </button>
                            
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    style={{ overflow: 'hidden' }}
                                >
                                    <div className="pb-5 sm:pb-6 text-gray-400 leading-relaxed text-sm sm:text-base pr-4 sm:pr-8">
                                        {faq.answer}
                                    </div>
                                </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )})}
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
