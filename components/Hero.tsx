
import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Play, ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';
import Background3D from './Background3D';

const TICKER_ITEMS = [
  { symbol: 'BTC/USD', price: '64,230.50', change: '+2.4%', up: true },
  { symbol: 'ETH/USD', price: '3,450.20', change: '-1.2%', up: false },
  { symbol: 'XAU/USD', price: '2,340.10', change: '+0.5%', up: true },
  { symbol: 'EUR/USD', price: '1.0850', change: '+0.1%', up: true },
  { symbol: 'GBP/JPY', price: '192.40', change: '-0.3%', up: false },
  { symbol: 'NDX100', price: '18,100.00', change: '+1.1%', up: true },
  { symbol: 'SPX500', price: '5,100.00', change: '+0.8%', up: true },
];

const Hero: React.FC = () => {
  // Mouse tracking for parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  return (
    <section 
      className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-24 pb-12 sm:pt-32 sm:pb-24 overflow-hidden [perspective:2000px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
    >
      {/* Background with controlled opacity */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Background3D />
      </div>
      
      {/* Depth Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(139,92,246,0.1)_0%,_transparent_50%)] z-[1] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-[1] pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center w-full justify-center">
        {/* Trusted Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs sm:text-sm font-medium mb-8 sm:mb-12 hover:border-purple-500/50 transition-colors cursor-default"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-gray-300">Trusted by <span className="text-white font-bold">2,500+</span> active traders</span>
        </motion.div>

        {/* 3D SLAB STACK */}
        <motion.div 
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative w-full flex flex-col items-center justify-center mb-8 sm:mb-16 pointer-events-none select-none [perspective:1000px] z-20"
        >
            {/* Slab 1: Matte Gray (Concrete/Textured Material) */}
            <motion.div
                initial={{ rotateX: 20, y: 50, opacity: 0 }}
                animate={{ rotateX: 10, y: 0, opacity: 1 }}
                whileHover={{ rotateX: 5, y: -15, scale: 1.05, transition: { duration: 0.3 } }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="relative group bg-neutral-200 rounded-xl sm:rounded-3xl px-6 py-4 sm:px-16 sm:py-8 shadow-[0_4px_0_#a3a3a3,0_10px_20px_rgba(0,0,0,0.3)] sm:shadow-[0_8px_0_#a3a3a3,0_20px_40px_rgba(0,0,0,0.3)] [transform-style:preserve-3d] cursor-pointer w-fit max-w-[95%] mx-auto border border-white/50"
            >
                {/* Texture Overlay (Dot Pattern for Matte feel) */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:8px_8px] pointer-events-none rounded-xl sm:rounded-3xl" />
                
                {/* Content */}
                <span className="relative z-10 font-black text-neutral-800 tracking-tighter break-words leading-none sm:leading-tight drop-shadow-sm whitespace-nowrap text-[min(12vw,3.5rem)] sm:text-[min(10vw,5rem)] md:text-7xl lg:text-8xl">
                    Build Your
                </span>
                
                {/* Depth Edge Highlight */}
                <div className="absolute inset-0 rounded-xl sm:rounded-3xl ring-1 ring-white/50 pointer-events-none" />
            </motion.div>

             {/* Slab 2: Glossy Gradient (Glass/Holographic Material) */}
             <motion.div
                initial={{ rotateX: 20, y: 50, opacity: 0 }}
                animate={{ rotateX: 10, y: -15, opacity: 1 }}
                whileHover={{ rotateX: 5, y: -30, scale: 1.05, zIndex: 50, transition: { duration: 0.3 } }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
                className="relative group bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-500 rounded-xl sm:rounded-3xl px-6 py-5 sm:px-16 sm:py-10 shadow-[0_6px_0_#4338ca,0_15px_30px_rgba(79,70,229,0.5)] sm:shadow-[0_10px_0_#4338ca,0_30px_60px_rgba(79,70,229,0.5)] [transform-style:preserve-3d] cursor-pointer z-30 w-fit max-w-[95%] mx-auto border-t border-white/40 -mt-5 sm:-mt-8"
            >
                {/* Glossy Sheen Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-transparent opacity-80 rounded-xl sm:rounded-3xl pointer-events-none" />
                <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.2)_25%,transparent_30%)] bg-[length:200%_100%] animate-shine rounded-xl sm:rounded-3xl pointer-events-none" />

                <span className="relative z-10 font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] block tracking-tighter break-words leading-none sm:leading-tight whitespace-nowrap text-[min(11vw,3.5rem)] sm:text-[min(9vw,4.5rem)] md:text-6xl lg:text-8xl">
                    Trading Empire
                </span>
                
                <div className="relative z-10 flex items-center justify-center gap-3 mt-3 sm:mt-4">
                     <div className="h-px w-6 sm:w-16 bg-blue-200/50" />
                     <span className="text-[10px] sm:text-sm font-bold text-blue-100 uppercase tracking-[0.2em] drop-shadow-md">With AI Precision</span>
                     <div className="h-px w-6 sm:w-16 bg-blue-200/50" />
                </div>
            </motion.div>
        </motion.div>

        {/* Subtitle & Actions */}
        <div className="relative z-[50] pointer-events-auto w-full px-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-sm sm:text-xl max-w-lg sm:max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light text-center"
          >
            Analyze <span className="text-white font-semibold">10,000+ trades</span> in seconds. Get AI coaching that actually works. 
            Stop guessing and start logging.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full sm:w-auto"
          >
            <button className="group relative w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-white text-black rounded-full font-bold text-base sm:text-lg flex items-center justify-center gap-2 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-full font-bold text-base sm:text-lg flex items-center justify-center gap-3 hover:bg-white/10 transition-all group">
              <div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center border border-purple-500/30 group-hover:scale-110 transition-transform">
                <Play className="w-4 h-4 fill-purple-500 text-purple-500 ml-0.5" />
              </div>
              Watch Demo
            </button>
          </motion.div>
        </div>

        {/* Real-time Ticker */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 sm:mt-24 w-screen relative left-1/2 -translate-x-1/2 overflow-hidden"
        >
             <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-r from-black to-transparent z-10" />
             <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-l from-black to-transparent z-10" />
             
             <div className="flex gap-8 sm:gap-12 whitespace-nowrap animate-marquee px-4">
                 {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                     <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                         <span className="text-gray-400">{item.symbol}</span>
                         <span className="text-white">{item.price}</span>
                         <span className={`flex items-center ${item.up ? 'text-green-500' : 'text-red-500'}`}>
                             {item.up ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                             {item.change}
                         </span>
                     </div>
                 ))}
             </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
        @keyframes shine {
            to {
                background-position: 200% center;
            }
        }
        .animate-shine {
            animation: shine 8s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
