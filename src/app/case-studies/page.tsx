'use client';

import React from 'react'; // ✅ Add this
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Zap, Leaf, TrendingUp, Shield, Mountain, Flame, Wind, Droplets, Atom, Sparkles, Globe, Info } from 'lucide-react';
import { caseStudies, energyTypes, degradationProcesses } from '@/lib/data';
import { CaseStudy } from '@/types';

interface PageProps {
  params: {
    id: string;
  };
}

export default function CaseStudyDetail({ params }: PageProps) {
  const router = useRouter();
  const study: CaseStudy | undefined = caseStudies.find(
    (s) => s.id === parseInt(params.id)
  );

  if (!study) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950/50 to-purple-950/30 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-slate-950/80 to-slate-950" />
        </div>
        
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Case Study Not Found</h1>
          <Link href="/case-studies" className="text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Case Studies</span>
          </Link>
        </div>
      </div>
    );
  }

  const energyType = energyTypes.find((et) => et.id === study.energyType);
  const degradationProcess = degradationProcesses.find(
    (dp) => dp.id === study.degradationType
  );

   const getProcessIcon = (processName: string): React.ReactNode => {
  const icons: Record<string, React.ReactNode> = {
    'Erosion': <Mountain className="w-5 h-5" />,
    'Deforestation': <Leaf className="w-5 h-5" />,
    'Pollution': <Flame className="w-5 h-5" />,
    'Desertification': <Globe className="w-5 h-5" />,
    'Soil Degradation': <Sparkles className="w-5 h-5" />,
    'Water Depletion': <Droplets className="w-5 h-5" />,
    'Biodiversity Loss': <Atom className="w-5 h-5" />,
    'Habitat Fragmentation': <Wind className="w-5 h-5" />,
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
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <motion.button
            onClick={() => router.back()}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-xl border border-white/10 text-gray-300 hover:text-white px-6 py-3 rounded-2xl hover:border-cyan-400/30 hover:bg-cyan-500/10 transition-all duration-300 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold">Back to Case Studies</span>
          </motion.button>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Header Card */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 backdrop-blur-2xl rounded-3xl shadow-2xl border border-cyan-400/30 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-cyan-400/10 via-transparent to-transparent" />
            <div className="relative z-10 p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="flex-1">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2 mb-6 border border-white/30"
                  >
                    <span className="text-2xl">{energyType?.icon}</span>
                    <span className="font-semibold text-white">{energyType?.name}</span>
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-2 h-2 bg-cyan-400 rounded-full"
                    />
                  </motion.div>
                  
                  <motion.h1 
                    className="text-4xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-6 leading-tight"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {study.title}
                  </motion.h1>
                  
                  <motion.div 
                    className="flex flex-wrap items-center gap-6 text-cyan-200/90"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/10">
                      <MapPin className="w-5 h-5 text-cyan-400" />
                      <span className="font-medium">{study.country}</span>
                    </div>
                    <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/10">
                      <Calendar className="w-5 h-5 text-cyan-400" />
                      <span className="font-medium">{study.year}</span>
                    </div>
                    <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/10">
                      <Leaf className="w-5 h-5 text-cyan-400" />
                      <span className="font-medium">{degradationProcess?.name}</span>
                    </div>
                  </motion.div>
                </div>
                
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className="text-8xl opacity-20 md:opacity-30 text-cyan-400"
                >
                  {energyType?.icon}
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Project Overview */}
              <motion.div variants={itemVariants}>
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 hover:border-cyan-400/30 transition-all duration-500">
                  <div className="flex items-center space-x-4 mb-6">
                    <motion.div 
                      className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-400/30 backdrop-blur-sm"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Zap className="w-7 h-7 text-cyan-400" />
                    </motion.div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      Project Overview
                    </h2>
                  </div>
                  <motion.p 
                    className="text-gray-300 leading-relaxed text-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {study.description}
                  </motion.p>
                </div>
              </motion.div>

              {/* Environmental Impact */}
              <motion.div variants={itemVariants}>
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 hover:border-red-400/30 transition-all duration-500">
                  <div className="flex items-center space-x-4 mb-6">
                    <motion.div 
                      className="w-14 h-14 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center border border-red-400/30 backdrop-blur-sm"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <TrendingUp className="w-7 h-7 text-red-400" />
                    </motion.div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                      Environmental Impact
                    </h2>
                  </div>
                  <motion.p 
                    className="text-gray-300 leading-relaxed text-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {study.impact}
                  </motion.p>
                </div>
              </motion.div>

              {/* Mitigation Strategies */}
              <motion.div variants={itemVariants}>
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 hover:border-green-400/30 transition-all duration-500">
                  <div className="flex items-center space-x-4 mb-6">
                    <motion.div 
                      className="w-14 h-14 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-green-400/30 backdrop-blur-sm"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Shield className="w-7 h-7 text-green-400" />
                    </motion.div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                      Mitigation Strategies
                    </h2>
                  </div>
                  <motion.p 
                    className="text-gray-300 leading-relaxed text-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    {study.mitigation}
                  </motion.p>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-8">
              {/* Key Information Card */}
              <motion.div variants={itemVariants}>
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 p-6 text-white">
                  <h3 className="text-xl font-bold mb-6 flex items-center space-x-3">
                    <motion.div 
                      className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-400/30"
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="text-lg">📊</span>
                    </motion.div>
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      Key Information
                    </span>
                  </h3>
                  
                  <div className="space-y-4">
                    <motion.div 
                      className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/5 hover:border-cyan-400/30 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                          <span className="text-xl">{energyType?.icon}</span>
                        </div>
                        <div>
                          <p className="text-cyan-200/70 text-sm">Energy Type</p>
                          <p className="font-semibold text-white">{energyType?.name}</p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/5 hover:border-amber-400/30 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                          {degradationProcess && getProcessIcon(degradationProcess.name)}
                        </div>
                        <div>
                          <p className="text-amber-200/70 text-sm">Degradation Process</p>
                          <p className="font-semibold text-white">{degradationProcess?.name}</p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/5 hover:border-blue-400/30 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                          <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-blue-200/70 text-sm">Location</p>
                          <p className="font-semibold text-white">{study.country}</p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div 
                      className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/5 hover:border-purple-400/30 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-purple-200/70 text-sm">Year Documented</p>
                          <p className="font-semibold text-white">{study.year}</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Related Actions */}
              <motion.div variants={itemVariants}>
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-6">
                  <h3 className="font-semibold text-white mb-4 flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                    <span>Explore More</span>
                  </h3>
                  <div className="space-y-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        href="/energy-types"
                        className="flex items-center space-x-3 p-3 rounded-2xl bg-white/5 hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-400/30 transition-all duration-300 group"
                      >
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-400/30 group-hover:border-cyan-400/50">
                          <Zap className="w-6 h-6 text-cyan-400" />
                        </div>
                        <span className="font-medium text-gray-300 group-hover:text-cyan-300">
                          Energy Types
                        </span>
                      </Link>
                    </motion.div>
                    
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        href="/processes"
                        className="flex items-center space-x-3 p-3 rounded-2xl bg-white/5 hover:bg-amber-500/10 border border-white/5 hover:border-amber-400/30 transition-all duration-300 group"
                      >
                        <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl flex items-center justify-center border border-amber-400/30 group-hover:border-amber-400/50">
                          <Leaf className="w-6 h-6 text-amber-400" />
                        </div>
                        <span className="font-medium text-gray-300 group-hover:text-amber-300">
                          Degradation Processes
                        </span>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}