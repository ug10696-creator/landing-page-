
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Shield, BarChart3, Layers, Activity } from 'lucide-react';

const Solutions: React.FC = () => {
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
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 60, damping: 15 }
    }
  };

  return (
    <section id="solutions" className="py-16 sm:py-24 bg-black relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-blue-900/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-10 sm:mb-16 text-center max-w-3xl mx-auto">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-blue-500 font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 sm:mb-4"
            >
                Use Cases
            </motion.h2>
            <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
            >
                Built for Every Trading Style
            </motion.h3>
        </div>
        
        <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 auto-rows-auto md:auto-rows-[300px]"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
        >
            {/* Main Feature - Large Card */}
            <motion.div 
                variants={itemVariants}
                className="md:col-span-2 md:row-span-2 bg-neutral-900/40 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden group hover:bg-neutral-900/60 transition-colors flex flex-col min-h-[400px] sm:min-h-[500px] md:min-h-0"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex flex-col h-full">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 border border-blue-500/30 shrink-0">
                        <TrendingUp className="text-blue-500 w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h4 className="text-xl sm:text-3xl font-bold mb-3 sm:mb-4">Institutional Analytics</h4>
                    <p className="text-gray-400 text-sm sm:text-lg mb-6 sm:mb-8 max-w-md leading-relaxed">Bring hedge-fund grade tools to your retail setup. Analyze session volatility, correlation matrices, and liquidity voids with professional precision.</p>
                    
                    <div className="mt-auto relative w-full h-40 sm:h-64 md:h-auto md:flex-grow rounded-xl overflow-hidden border border-white/10 shadow-2xl group-hover:shadow-blue-900/20 transition-all duration-500">
                        <img src="https://picsum.photos/seed/trading1/800/500" alt="Analytics" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    </div>
                </div>
            </motion.div>

            {/* Risk Management - Small Card */}
            <motion.div 
                variants={itemVariants}
                className="bg-neutral-900/40 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden group hover:border-red-500/30 transition-colors flex flex-col min-h-[250px] sm:min-h-[300px]"
            >
                 <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Shield className="w-24 h-24 sm:w-32 sm:h-32 text-red-500 rotate-12" />
                 </div>
                 <div className="relative z-10">
                    <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center mb-4 sm:mb-6 border border-red-500/30">
                        <Shield className="w-5 h-5 text-red-500" />
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Risk Guard</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">Automated drawdown stops and position sizing calculator based on your live equity.</p>
                 </div>
                 <div className="mt-auto pt-6 sm:pt-8">
                    <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 w-3/4 animate-pulse" />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                        <span>Risk Usage</span>
                        <span>75%</span>
                    </div>
                 </div>
            </motion.div>

            {/* Performance - Small Card */}
            <motion.div 
                variants={itemVariants}
                className="bg-neutral-900/40 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden group hover:border-green-500/30 transition-colors flex flex-col min-h-[250px] sm:min-h-[300px]"
            >
                <div className="absolute -bottom-8 -right-8 bg-green-500/10 w-32 h-32 sm:w-40 sm:h-40 rounded-full blur-3xl group-hover:bg-green-500/20 transition-colors" />
                <div className="relative z-10">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 sm:mb-6 border border-green-500/30">
                        <BarChart3 className="w-5 h-5 text-green-500" />
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Win Rate Opt.</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">Identify your best hours. Stop trading when your edge diminishes.</p>
                </div>
                <div className="mt-auto flex items-end gap-2 h-16 sm:h-20">
                    {[40, 65, 45, 80, 55, 90].map((h, i) => (
                        <div key={i} className="flex-1 bg-neutral-800 rounded-t-sm group-hover:bg-green-500/40 transition-colors duration-500" style={{ height: `${h}%` }} />
                    ))}
                </div>
            </motion.div>

             {/* 3D Multi-Layer Interface - Wide Short Card */}
             <motion.div 
                variants={itemVariants}
                className="md:col-span-3 bg-neutral-900/40 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8 group overflow-hidden md:overflow-visible hover:bg-neutral-900/60 transition-colors relative"
            >
                <div className="flex-1 relative z-10 w-full text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                        <div className="p-2 bg-purple-500/20 rounded-lg border border-purple-500/30">
                            <Layers className="text-purple-500 w-5 h-5" />
                        </div>
                        <h4 className="text-lg sm:text-2xl font-bold">Multi-Layered Interface</h4>
                    </div>
                    <p className="text-gray-400 leading-relaxed max-w-lg mx-auto md:mx-0 text-sm sm:text-base">
                        Experience true depth in your data. Our 3D visualization engine allows you to stack timeframes, indicators, and execution data for a complete market view.
                    </p>
                </div>
                
                {/* 3D Widget Container */}
                <div className="flex-1 w-full h-[220px] sm:h-[250px] relative [perspective:1000px] flex items-center justify-center shrink-0">
                    <div className="relative w-full max-w-[260px] sm:max-w-xs h-4/5 [transform-style:preserve-3d] transition-transform duration-700 group-hover:[transform:rotateX(20deg)_rotateY(-20deg)_rotateZ(5deg)] scale-90 sm:scale-100">
                        
                        {/* Base Layer */}
                        <div className="absolute inset-0 bg-neutral-900/90 border border-white/10 rounded-xl shadow-2xl [transform:translateZ(0px)] flex flex-col p-4 gap-2">
                             <div className="h-4 w-1/3 bg-neutral-800 rounded mb-2" />
                             <div className="flex-1 bg-neutral-800/50 rounded border border-dashed border-white/5" />
                        </div>

                        {/* Middle Floating Layer - Charts */}
                        <div className="absolute top-4 right-4 w-20 h-20 sm:w-32 sm:h-32 bg-blue-600/10 backdrop-blur-md border border-blue-500/30 rounded-lg shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] [transform:translateZ(40px)] flex flex-col items-center justify-center group-hover:[transform:translateZ(60px)_translateY(-10px)] transition-transform duration-700 delay-75">
                             <Activity className="text-blue-400 w-6 h-6 sm:w-8 sm:h-8 mb-2" />
                             <div className="text-[8px] sm:text-[10px] text-blue-200 font-mono">ACTIVITY</div>
                        </div>

                        {/* Top Floating Layer - Alerts */}
                        <div className="absolute bottom-4 left-4 w-36 sm:w-48 h-12 sm:h-16 bg-purple-600/10 backdrop-blur-md border border-purple-500/30 rounded-lg shadow-xl [transform:translateZ(80px)] flex items-center gap-3 px-3 group-hover:[transform:translateZ(100px)_translateX(10px)] transition-transform duration-700 delay-150">
                             <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                             <div className="flex-1">
                                <div className="h-1.5 sm:h-2 w-16 bg-purple-400/30 rounded mb-1" />
                                <div className="h-1 sm:h-1.5 w-24 bg-purple-400/10 rounded" />
                             </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Solutions;
