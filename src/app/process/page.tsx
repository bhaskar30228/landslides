'use client';
import { easeOut } from 'framer-motion';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { degradationProcesses, energyTypes } from '@/lib/data';
import { DegradationProcess, EnergyType } from '@/types';
import { Leaf, Zap, ChevronRight, Search, Filter, Sparkles, Globe, Mountain, Flame, Wind, Droplets, Atom, Info } from 'lucide-react';

export default function Processes() {
  const [selectedProcess, setSelectedProcess] = useState<DegradationProcess | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProcesses = degradationProcesses.filter(process =>
    process.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    process.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAssociatedEnergyTypes = (process: DegradationProcess): EnergyType[] => {
    return energyTypes.filter(energyType => 
      process.energyTypes.includes(energyType.id)
    );
  };

  const getProcessIcon = (processName: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      'Erosion': <Mountain className="w-5 h-5" />,
      'Deforestation': <Leaf className="w-5 h-5" />,
      'Pollution': <Flame className="w-5 h-5" />,
      'Desertification': <Globe className="w-5 h-5" />,
      'Soil Degradation': <Sparkles className="w-5 h-5" />,
      'Water Depletion': <Droplets className="w-5 h-5" />,
      'Biodiversity Loss': <Atom className="w-5 h-5" />,
      'Habitat Fragmentation': <Wind className="w-5 h-5" />
    };
    return icons[processName] || <Info className="w-5 h-5" />;
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease:easeOut
      }
    }
  };

  const cardHoverVariants = {
    hover: {
      y: -5,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: easeOut
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950  from-cyan-500/20 to-blue-500/20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-slate-950/80 to-slate-950" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 pt-24">
        {/* Header Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-12"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500/20 to-cyan-500/20 backdrop-blur-xl rounded-3xl mb-6 border border-green-400/30"
          >
            <div className="text-3xl">🌱</div>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-black bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent mb-6"
          >
            Degradation Processes
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-cyan-200/90 max-w-4xl mx-auto leading-relaxed"
          >
            Understand the scientific mechanisms through which energy projects trigger{' '}
            <span className="font-semibold text-green-400">landslides, soil erosion, and desertification</span>.
          </motion.p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          variants={itemVariants}
          className="mb-8 max-w-2xl mx-auto"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search degradation processes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-cyan-200/50 focus:outline-none focus:border-cyan-400/30 transition-all duration-300"
            />
            <Filter className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cyan-400/50 w-5 h-5" />
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Processes List */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              variants={itemVariants}
              className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 p-6 hover:border-green-400/30 transition-all duration-500"
            >
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center space-x-3">
                <motion.div 
                  className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center border border-green-400/30"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Leaf className="w-6 h-6 text-green-400" />
                </motion.div>
                <span>Processes</span>
              </h2>
              <p className="text-cyan-200/70 text-sm mb-6">Select a process to explore its mechanisms</p>
              
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                <AnimatePresence>
                  {filteredProcesses.map((process) => (
                    <motion.div
                      key={process.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      variants={cardHoverVariants}
                      whileHover="hover"
                      className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border-2 backdrop-blur-sm ${
                        selectedProcess?.id === process.id
                          ? 'bg-gradient-to-r from-green-500/30 to-cyan-500/30 border-green-400/50 shadow-2xl'
                          : 'bg-white/5 border-white/5 hover:border-green-400/30 hover:bg-green-500/10'
                      }`}
                      onClick={() => setSelectedProcess(process)}
                    >
                      <div className="flex items-start space-x-4">
                        <motion.div 
                          className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${
                            selectedProcess?.id === process.id 
                              ? 'bg-white/20' 
                              : 'bg-green-500/20'
                          }`}
                          whileHover={{ scale: 1.1 }}
                        >
                          {getProcessIcon(process.name)}
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <h3 className={`font-bold text-lg leading-tight ${
                            selectedProcess?.id === process.id ? 'text-white' : 'text-cyan-100'
                          }`}>
                            {process.name}
                          </h3>
                          <p className={`text-sm mt-2 ${
                            selectedProcess?.id === process.id ? 'text-cyan-100' : 'text-cyan-200/70'
                          } leading-relaxed`}>
                            {process.description}
                          </p>
                        </div>
                        <motion.div
                          animate={{ x: selectedProcess?.id === process.id ? 5 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronRight className={`w-5 h-5 ${
                            selectedProcess?.id === process.id ? 'text-white' : 'text-cyan-400/50'
                          }`} />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Process Details */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {selectedProcess ? (
                <motion.div
                  key={selectedProcess.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 p-8 hover:border-cyan-400/30 transition-all duration-500"
                >
                  {/* Process Header */}
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex-1">
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-2 mb-4 border border-white/10"
                      >
                        <span className="text-green-400 font-semibold">Process {selectedProcess.id}</span>
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
                        />
                      </motion.div>
                      
                      <h2 className="text-4xl font-black bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                        {selectedProcess.name}
                      </h2>
                    </div>
                    
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 180 }}
                      transition={{ duration: 0.8 }}
                      className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center border border-green-400/30 text-3xl opacity-60"
                    >
                      {getProcessIcon(selectedProcess.name)}
                    </motion.div>
                  </div>

                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg text-cyan-200/90 mb-8 leading-relaxed bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/5"
                  >
                    {selectedProcess.description}
                  </motion.p>
                  
                  {/* Mechanisms Section */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mb-8"
                  >
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
                      <motion.div 
                        className="w-10 h-10 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center border border-amber-400/30"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Zap className="w-6 h-6 text-amber-400" />
                      </motion.div>
                      <span>Key Mechanisms</span>
                    </h3>
                    <div className="grid gap-4">
                      {selectedProcess.mechanisms.map((mechanism, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          className="flex items-start space-x-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-amber-400/30 transition-all duration-300 group"
                        >
                          <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                            {index + 1}
                          </div>
                          <span className="text-cyan-200/90 leading-relaxed group-hover:text-amber-100 transition-colors">
                            {mechanism}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Associated Energy Types */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
                      <motion.div 
                        className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center border border-blue-400/30"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Sparkles className="w-6 h-6 text-blue-400" />
                      </motion.div>
                      <span>Associated Energy Types</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {getAssociatedEnergyTypes(selectedProcess).map((energyType, index) => (
                        <motion.div 
                          key={energyType.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.7 + index * 0.1 }}
                          variants={cardHoverVariants}
                          whileHover="hover"
                          className="group relative"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition duration-300"></div>
                          <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/5 group-hover:border-blue-400/30 transition-all duration-300">
                            <div className="flex items-center space-x-4">
                              <motion.div 
                                className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center border border-blue-400/30 text-2xl"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                              >
                                {energyType.icon}
                              </motion.div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-bold text-white group-hover:text-blue-300 transition-colors truncate">
                                  {energyType.name}
                                </h4>
                                <p className="text-sm text-cyan-200/70 mt-1 leading-tight line-clamp-2">
                                  {energyType.description}
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                /* Empty State */
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 p-12 text-center hover:border-green-400/30 transition-all duration-500"
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-24 h-24 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-3xl flex items-center justify-center text-4xl mb-6 mx-auto border border-green-400/30"
                  >
                    🌍
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Explore Degradation Processes
                  </h3>
                  <p className="text-cyan-200/70 mb-6 leading-relaxed max-w-md mx-auto">
                    Select a degradation process from the list to view detailed information about its mechanisms and associated energy types.
                  </p>
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500/20 to-cyan-500/20 text-cyan-300 rounded-2xl border border-cyan-400/30 font-medium"
                  >
                    <span>👆 Click on a process to begin</span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <p className="text-cyan-200/50 text-sm">
            Scientific data curated by environmental researchers • Updated regularly
          </p>
        </motion.div>
      </div>
    </div>
  );
}