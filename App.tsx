
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Solutions from './components/Solutions';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-black text-white selection:bg-purple-500 selection:text-white w-full overflow-x-hidden">
      {/* Global Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-blue-500 z-[2000] origin-left"
        style={{ scaleX } as any}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Statistics Section - Bento Grid Style with 3D Hover */}
        <section className="py-8 sm:py-12 px-4 sm:px-6 relative z-20 -mt-6 sm:-mt-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: 'Trades Logged', value: '50K+', color: 'from-purple-400 to-blue-400', shadow: 'hover:shadow-purple-500/20' },
                { label: 'Satisfaction', value: '98%', color: 'from-blue-400 to-cyan-400', shadow: 'hover:shadow-blue-500/20' },
                { label: 'AI Insights', value: '10k+', color: 'from-cyan-400 to-green-400', shadow: 'hover:shadow-cyan-500/20' },
                { label: 'Pro Users', value: '2.5k+', color: 'from-green-400 to-purple-400', shadow: 'hover:shadow-green-500/20' }
              ].map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`bg-neutral-900/80 backdrop-blur-md border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center text-center hover:bg-neutral-800/90 transition-all duration-300 shadow-lg hover:-translate-y-2 ${stat.shadow}`}
                >
                  <div className={`text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${stat.color} mb-1 sm:mb-2`}>
                    {stat.value}
                  </div>
                  <div className="text-[10px] md:text-xs text-gray-400 font-bold tracking-widest uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Features />
        <Solutions />
        <Pricing />
        <FAQ />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
