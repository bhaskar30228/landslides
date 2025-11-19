'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, MapPin, Zap, Leaf, Globe, ArrowRight, Sparkles } from 'lucide-react';
import { caseStudies, energyTypes, degradationProcesses } from '@/lib/data';
import { Filters } from '@/types';

export default function CaseStudies() {
  const [filters, setFilters] = useState<Filters>({
    energyType: '',
    degradationType: '',
    country: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredStudies = useMemo(() => {
    return caseStudies.filter(study => {
      const matchesFilters = (
        (!filters.energyType || study.energyType === parseInt(filters.energyType)) &&
        (!filters.degradationType || study.degradationType === filters.degradationType) &&
        (!filters.country || study.country.toLowerCase().includes(filters.country.toLowerCase()))
      );
      
      const matchesSearch = !searchTerm || 
        study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        study.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        study.country.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesFilters && matchesSearch;
    });
  }, [filters, searchTerm]);

  const uniqueCountries = [...new Set(caseStudies.map(study => study.country))].sort();

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearAllFilters = () => {
    setFilters({ energyType: '', degradationType: '', country: '' });
    setSearchTerm('');
  };

  const hasActiveFilters = filters.energyType || filters.degradationType || filters.country || searchTerm;

  const getEnergyTypeGradient = (typeId: number) => {
    const type = energyTypes.find(et => et.id === typeId);
    const gradients: { [key: string]: string } = {
      'solar': 'from-amber-500/20 to-orange-500/20',
      'wind': 'from-cyan-500/20 to-blue-500/20',
      'hydro': 'from-blue-500/20 to-indigo-500/20',
      'geothermal': 'from-red-500/20 to-pink-500/20',
      'biomass': 'from-green-500/20 to-emerald-500/20',
      'fossil': 'from-gray-500/20 to-slate-600/20',
      'nuclear': 'from-purple-500/20 to-violet-500/20'
    };
    return gradients[type?.name.toLowerCase() || ''] || 'from-gray-500/20 to-slate-500/20';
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
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3 mb-6 border border-white/30"
          >
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span className="font-semibold text-white">Case Studies Database</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-6 leading-tight">
            Energy & Land Impact
          </h1>
          <p className="text-xl text-cyan-200/90 max-w-3xl mx-auto leading-relaxed">
            Explore real-world case studies documenting the complex relationship between 
            energy projects and land degradation events across the globe.
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          variants={itemVariants}
          className="bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 p-6 mb-8 hover:border-cyan-400/30 transition-all duration-500"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search case studies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-400/50 text-white placeholder-cyan-200/50 transition-all duration-200"
              />
            </div>

            {/* Filter Toggle Button - Mobile */}
            <motion.button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="lg:hidden flex items-center justify-center space-x-3 px-6 py-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white rounded-2xl hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-400/30 backdrop-blur-sm transition-all duration-200"
            >
              <Filter className="w-5 h-5" />
              <span>Filters</span>
              {hasActiveFilters && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-2 h-2 bg-cyan-400 rounded-full"
                />
              )}
            </motion.button>

            {/* Clear Filters Button */}
            {hasActiveFilters && (
              <motion.button
                onClick={clearAllFilters}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center space-x-3 px-6 py-4 bg-white/5 backdrop-blur-sm text-gray-300 rounded-2xl hover:bg-white/10 hover:text-white border border-white/10 transition-all duration-200"
              >
                <X className="w-5 h-5" />
                <span>Clear All</span>
              </motion.button>
            )}
          </div>

          {/* Filter Panel */}
          <AnimatePresence>
            {(isFilterOpen || window.innerWidth >= 1024) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-6 border-t border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Energy Type Filter */}
                  <div>
                    <label className="flex items-center space-x-3 text-sm font-semibold text-cyan-200 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-400/30">
                        <Zap className="w-5 h-5 text-cyan-400" />
                      </div>
                      <span>Energy Type</span>
                    </label>
                    <select
                      value={filters.energyType}
                      onChange={(e) => handleFilterChange('energyType', e.target.value)}
                      className="w-full p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-400/50 text-white transition-all duration-200"
                    >
                      <option value="" className="bg-slate-900">All Energy Types</option>
                      {energyTypes.map(type => (
                        <option key={type.id} value={type.id} className="bg-slate-900">
                          {type.icon} {type.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Degradation Type Filter */}
                  <div>
                    <label className="flex items-center space-x-3 text-sm font-semibold text-amber-200 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl flex items-center justify-center border border-amber-400/30">
                        <Leaf className="w-5 h-5 text-amber-400" />
                      </div>
                      <span>Degradation Type</span>
                    </label>
                    <select
                      value={filters.degradationType}
                      onChange={(e) => handleFilterChange('degradationType', e.target.value)}
                      className="w-full p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400/50 text-white transition-all duration-200"
                    >
                      <option value="" className="bg-slate-900">All Degradation Types</option>
                      {degradationProcesses.map(process => (
                        <option key={process.id} value={process.id} className="bg-slate-900">
                          {process.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Country Filter */}
                  <div>
                    <label className="flex items-center space-x-3 text-sm font-semibold text-blue-200 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-xl flex items-center justify-center border border-blue-400/30">
                        <Globe className="w-5 h-5 text-blue-400" />
                      </div>
                      <span>Country</span>
                    </label>
                    <select
                      value={filters.country}
                      onChange={(e) => handleFilterChange('country', e.target.value)}
                      className="w-full p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400/50 text-white transition-all duration-200"
                    >
                      <option value="" className="bg-slate-900">All Countries</option>
                      {uniqueCountries.map(country => (
                        <option key={country} value={country} className="bg-slate-900">
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results Count */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center justify-between">
            <p className="text-cyan-200/90">
              Showing <span className="font-semibold text-cyan-400">{filteredStudies.length}</span> 
              {' '}of{' '}<span className="font-semibold text-cyan-400">{caseStudies.length}</span> case studies
            </p>
            
            {hasActiveFilters && (
              <motion.button
                onClick={clearAllFilters}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Clear filters</span>
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Case Studies Grid */}
        <AnimatePresence mode="wait">
          {filteredStudies.length > 0 ? (
            <motion.div
              key="studies-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredStudies.map((study) => {
                const energyType = energyTypes.find(et => et.id === study.energyType);
                const degradationProcess = degradationProcesses.find(dp => dp.id === study.degradationType);

                return (
                  <motion.div
                    key={study.id}
                    variants={itemVariants}
                    layout
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="group cursor-pointer"
                  >
                    <Link href={`/case-studies/${study.id}`}>
                      <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden hover:border-cyan-400/30 transition-all duration-500 h-full flex flex-col relative">
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        {/* Header with Gradient */}
                        <div className={`relative h-32 bg-gradient-to-br ${getEnergyTypeGradient(study.energyType)} overflow-hidden`}>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <motion.span 
                              className="text-8xl opacity-10"
                              whileHover={{ scale: 1.2, rotate: 10 }}
                              transition={{ duration: 1 }}
                            >
                              {energyType?.icon}
                            </motion.span>
                          </div>
                          
                          {/* Year Badge */}
                          <div className="absolute top-4 right-4">
                            <span className="bg-black/30 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium border border-white/10">
                              {study.year}
                            </span>
                          </div>
                          
                          {/* Country */}
                          <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-white" />
                            <span className="text-white font-semibold text-sm">{study.country}</span>
                          </div>
                          
                          {/* Energy Type Icon */}
                          <div className="absolute top-4 left-4">
                            <div className="w-12 h-12 bg-black/30 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10">
                              <span className="text-2xl">{energyType?.icon}</span>
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 flex-1 flex flex-col relative z-10">
                          <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-cyan-300 transition-colors">
                            {study.title}
                          </h3>
                          
                          <p className="text-cyan-200/70 mb-6 line-clamp-3 flex-1 leading-relaxed">
                            {study.description}
                          </p>
                          
                          {/* Metadata */}
                          <div className="space-y-3 mb-6">
                            <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/5 group-hover:border-cyan-400/20 transition-all duration-300">
                              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-cyan-400/30">
                                <span className="text-lg">{energyType?.icon}</span>
                              </div>
                              <div>
                                <p className="text-xs text-cyan-200/50">Energy Type</p>
                                <p className="text-sm font-medium text-white">{energyType?.name}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/5 group-hover:border-amber-400/20 transition-all duration-300">
                              <div className="w-10 h-10 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg flex items-center justify-center border border-amber-400/30">
                                <Leaf className="w-5 h-5 text-amber-400" />
                              </div>
                              <div>
                                <p className="text-xs text-amber-200/50">Impact Type</p>
                                <p className="text-sm font-medium text-white">{degradationProcess?.name}</p>
                              </div>
                            </div>
                          </div>

                          {/* CTA Button */}
                          <div className="mt-auto">
                            <div className="flex items-center justify-between text-cyan-400 group-hover:text-cyan-300 transition-colors">
                              <span className="font-semibold">View Case Study</span>
                              <motion.div 
                                className="transform group-hover:translate-x-1 transition-transform"
                                whileHover={{ x: 5 }}
                              >
                                <ArrowRight className="w-5 h-5" />
                              </motion.div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-20"
            >
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-cyan-400/30"
              >
                <Search className="w-12 h-12 text-cyan-400" />
              </motion.div>
              <h3 className="text-3xl font-bold text-white mb-4">No case studies found</h3>
              <p className="text-cyan-200/70 mb-8 max-w-md mx-auto">
                Try adjusting your filters or search terms to find relevant case studies
              </p>
              <motion.button
                onClick={clearAllFilters}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white rounded-2xl hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-400/30 backdrop-blur-sm transition-all duration-200"
              >
                <X className="w-5 h-5" />
                <span className="font-semibold">Clear All Filters</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}