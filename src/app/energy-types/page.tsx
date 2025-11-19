'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Remove Filter and Sun if not needed
import { Search, Zap, Leaf, ArrowRight, Info, Sparkles, Globe, Mountain, Flame, Wind, Droplets, Atom } from 'lucide-react';
import { energyTypes, degradationProcesses } from '@/lib/data';
import { EnergyType, DegradationProcess } from '@/types';
import { cn } from '@/lib/utils';

export default function EnergyTypes() {
  const [selectedType, setSelectedType] = useState<EnergyType | null>(energyTypes[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const filteredEnergyTypes = energyTypes.filter(energyType =>
    energyType.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    energyType.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAssociatedProcesses = (energyType: EnergyType): DegradationProcess[] => {
    return degradationProcesses.filter(process => 
      energyType.degradationTypes.includes(process.id)
    );
  };

  const getEnergyTypeGradient = (type: string) => {
    const gradients: { [key: string]: string } = {
      'solar': 'from-amber-400 to-orange-500',
      'wind': 'from-cyan-400 to-blue-500',
      'hydro': 'from-blue-400 to-indigo-500',
      'geothermal': 'from-red-400 to-pink-500',
      'biomass': 'from-green-400 to-emerald-500',
      'fossil': 'from-gray-400 to-slate-600',
      'nuclear': 'from-purple-400 to-violet-500'
    };
    return gradients[type.toLowerCase()] || 'from-gray-400 to-slate-500';
  };

  const getProcessIcon = (processName: string) => {
    const icons: { [key: string]: React.ReactNode} = {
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
        ease: "easeOut" as const
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950/50 to-purple-950/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-slate-950/80 to-slate-950" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 pt-24">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 backdrop-blur-xl border border-cyan-400/30 text-cyan-400 px-6 py-3 rounded-full mb-6 shadow-2xl shadow-cyan-500/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="w-6 h-6" />
            <span className="font-semibold">Energy Resource Types</span>
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-7xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Energy & Land Impact
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Explore how different energy resource projects interact with the environment 
            and their specific land-degrading activities through immersive visualization.
          </motion.p>
        </motion.div>

        {/* Search and Controls */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search energy types..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border border-cyan-400/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-400/40 transition-all duration-300 text-white placeholder-gray-400"
              />
            </div>
            
            <motion.div 
              className="flex items-center space-x-1 bg-slate-900/50 backdrop-blur-sm rounded-2xl p-1 border border-white/5"
              whileHover={{ scale: 1.02 }}
            >
              {['all', 'renewable', 'non-renewable'].map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={cn(
                    "px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 capitalize",
                    activeFilter === filter 
                      ? filter === 'renewable' 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg' 
                        : filter === 'non-renewable'
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
                        : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  )}
                >
                  {filter.replace('-', ' ')}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Energy Types List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl font-bold text-white mb-6 flex items-center space-x-3"
            >
              <div className="p-2 bg-cyan-500/20 rounded-2xl backdrop-blur-sm border border-cyan-400/30">
                <Zap className="w-6 h-6 text-cyan-400" />
              </div>
              <span>Energy Resource Types</span>
              <motion.span 
                className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm font-semibold border border-cyan-400/30"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {filteredEnergyTypes.length}
              </motion.span>
            </motion.h2>
            
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                {filteredEnergyTypes.map((energyType) => (
                  <motion.div
                    key={energyType.id}
                    variants={itemVariants}
                    layout
                    whileHover={{ 
                      scale: 1.02,
                      y: -2
                    }}
                    whileTap={{ scale: 0.98 }}
                    onHoverStart={() => setHoveredCard(energyType.id.toString())}
                    onHoverEnd={() => setHoveredCard(null)}
                    className={cn(
                      "group cursor-pointer transition-all duration-500",
                      selectedType?.id === energyType.id && "transform scale-[1.02]"
                    )}
                    onClick={() => setSelectedType(energyType)}
                  >
                    <div className={cn(
                      "relative overflow-hidden rounded-3xl border-2 transition-all duration-500 backdrop-blur-xl",
                      selectedType?.id === energyType.id
                        ? "border-cyan-500 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 shadow-2xl shadow-cyan-500/20"
                        : "border-white/10 bg-white/5 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10"
                    )}>
                      {/* Animated background gradient */}
                      <motion.div 
                        className={cn(
                          "absolute inset-0 bg-gradient-to-r rounded-3xl opacity-0 transition-opacity duration-500",
                          getEnergyTypeGradient(energyType.name)
                        )}
                        animate={{ 
                          opacity: hoveredCard === energyType.id.toString() || selectedType?.id === energyType.id ? 0.1 : 0 
                        }}
                      />
                      
                      <div className="relative p-6">
                        <div className="flex items-start space-x-4">
                          <motion.div 
                            className={cn(
                              "flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl backdrop-blur-sm border transition-all duration-500",
                              selectedType?.id === energyType.id
                                ? "bg-white/20 border-white/30 scale-110"
                                : "bg-white/10 border-white/10 group-hover:bg-white/20 group-hover:border-white/20"
                            )}
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.8 }}
                          >
                            {energyType.icon}
                          </motion.div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-3">
                              <motion.h3 
                                className={cn(
                                  "text-xl font-bold transition-colors duration-300",
                                  selectedType?.id === energyType.id
                                    ? "text-cyan-400"
                                    : "text-white group-hover:text-cyan-300"
                                )}
                                whileHover={{ x: 5 }}
                              >
                                {energyType.name}
                              </motion.h3>
                              <motion.div
                                animate={{ 
                                  x: selectedType?.id === energyType.id ? 5 : 0,
                                  rotate: selectedType?.id === energyType.id ? 90 : 0
                                }}
                                transition={{ duration: 0.3 }}
                              >
                                <ArrowRight className={cn(
                                  "w-5 h-5 transition-all duration-300",
                                  selectedType?.id === energyType.id
                                    ? "text-cyan-400"
                                    : "text-gray-400 group-hover:text-cyan-400 group-hover:translate-x-1"
                                )} />
                              </motion.div>
                            </div>
                            
                            <motion.p 
                              className={cn(
                                "text-sm leading-relaxed transition-colors duration-300 mb-3",
                                selectedType?.id === energyType.id
                                  ? "text-cyan-200"
                                  : "text-gray-300 group-hover:text-gray-200"
                              )}
                              whileHover={{ x: 2 }}
                            >
                              {energyType.description}
                            </motion.p>
                            
                            <div className="flex items-center space-x-3">
                              <Leaf className="w-4 h-4 text-cyan-400/80" />
                              <span className="text-xs font-medium text-cyan-300/80">
                                {getAssociatedProcesses(energyType).length} associated degradation processes
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Active indicator */}
                      {selectedType?.id === energyType.id && (
                        <motion.div 
                          className="absolute top-0 right-0 w-3 h-3 bg-cyan-500 rounded-bl-lg rounded-tr-lg shadow-lg shadow-cyan-500"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Detailed Information Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="sticky top-24 h-fit"
          >
            <div className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
              {selectedType ? (
                <motion.div
                  key={selectedType.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Header */}
                  <div className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 p-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-cyan-400/10 via-transparent to-transparent" />
                    <div className="relative z-10">
                      <div className="flex items-center space-x-6 mb-6">
                        <motion.div 
                          className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center text-5xl border border-white/30 shadow-2xl"
                          whileHover={{ scale: 1.05, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {selectedType.icon}
                        </motion.div>
                        <div>
                          <motion.h2 
                            className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            {selectedType.name}
                          </motion.h2>
                          <motion.p 
                            className="text-cyan-200/90 mt-2 text-lg"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                          >
                            {selectedType.description}
                          </motion.p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <motion.div 
                      className="flex items-center space-x-3 mb-8"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="p-2 bg-cyan-500/20 rounded-xl backdrop-blur-sm border border-cyan-400/30">
                        <Info className="w-6 h-6 text-cyan-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Associated Degradation Processes</h3>
                    </motion.div>
                    
                    <div className="space-y-4">
                      {getAssociatedProcesses(selectedType).map((process, index) => (
                        <motion.div
                          key={process.id}
                          initial={{ opacity: 0, y: 20, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          whileHover={{ scale: 1.02, y: -2 }}
                          className="group bg-gradient-to-r from-white/5 to-white/10 rounded-2xl p-5 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-500/10"
                        >
                          <div className="flex items-start space-x-4">
                            <motion.div 
                              className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl flex items-center justify-center border border-orange-400/30 backdrop-blur-sm"
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.6 }}
                            >
                              <div className="text-orange-400">
                                {getProcessIcon(process.name)}
                              </div>
                            </motion.div>
                            <div className="flex-1">
                              <h4 className="font-bold text-white group-hover:text-cyan-300 transition-colors duration-300 text-lg mb-2">
                                {process.name}
                              </h4>
                              <p className="text-gray-300 text-sm leading-relaxed">
                                {process.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {getAssociatedProcesses(selectedType).length === 0 && (
                      <motion.div 
                        className="text-center py-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                      >
                        <div className="w-20 h-20 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-gray-400/30">
                          <Leaf className="w-10 h-10 text-gray-400" />
                        </div>
                        <p className="text-gray-400">No associated degradation processes found</p>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-gray-500/20 to-gray-600/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-gray-400/30">
                    <Zap className="w-12 h-12 text-gray-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Select an Energy Type</h3>
                  <p className="text-gray-400">Choose an energy resource type from the list to view detailed information</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}