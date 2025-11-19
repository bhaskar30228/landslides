'use client';

import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { caseStudies, energyTypes, degradationProcesses } from '@/lib/data';
import { AnimatedSection } from '@/components/AnimationSection';
import { Button } from '@/components/Button';
import { 
  ArrowRight, TrendingUp, Shield, Globe, MapPin, Users, 
  Play, Download, Search, Zap, Mountain, BarChart3, 
  Lightbulb, Database, Target, Clock, Award, ChevronRight,
  Sparkles, Leaf, Cloud, Waves, MountainSnow, Telescope
} from 'lucide-react';
import { useState, useRef } from 'react';

export default function Home() {
  const featuredCaseStudies = caseStudies.slice(0, 3);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  
  const stats = [
    { value: '50+', label: 'Case Studies', icon: MapPin, description: 'Detailed environmental impact analyses', color: 'from-blue-500 to-cyan-500' },
    { value: '15', label: 'Countries', icon: Globe, description: 'Global coverage across continents', color: 'from-green-500 to-emerald-500' },
    { value: '4', label: 'Energy Types', icon: Zap, description: 'Comprehensive energy source analysis', color: 'from-orange-500 to-red-500' },
    { value: '3', label: 'Processes', icon: Mountain, description: 'Degradation mechanisms studied', color: 'from-purple-500 to-pink-500' },
  ];

  const researchAreas = [
    {
      icon: '⚡',
      title: 'Energy Types',
      description: 'Comprehensive analysis of different energy sources and their environmental footprint',
      features: ['Fossil Fuels', 'Renewable Energy', 'Hydropower', 'Nuclear'],
      gradient: 'from-yellow-400 to-orange-500',
      count: '4 Types',
      iconComponent: Zap
    },
    {
      icon: '🌋',
      title: 'Degradation Processes',
      description: 'Scientific mechanisms behind land degradation caused by energy projects',
      features: ['Landslides', 'Soil Erosion', 'Desertification', 'Habitat Loss'],
      gradient: 'from-red-400 to-pink-500',
      count: '3 Processes',
      iconComponent: MountainSnow
    },
    {
      icon: '📊',
      title: 'Case Studies',
      description: 'Real-world examples and data-driven analysis of environmental impacts',
      features: ['Global Coverage', 'Historical Data', 'Mitigation Strategies', 'Policy Impact'],
      gradient: 'from-blue-400 to-cyan-500',
      count: '50+ Studies',
      iconComponent: BarChart3
    }
  ];

  // Interactive background elements
  const InteractiveBackground = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    
    const springConfig = { damping: 25, stiffness: 300 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);
    
    const rotateX = useTransform(cursorY, [0, 800], [15, -15]);
    const rotateY = useTransform(cursorX, [0, 1200], [-15, 15]);

    const handleMouseMove = (event: React.MouseEvent) => {
      const { clientX, clientY } = event;
      mouseX.set(clientX);
      mouseY.set(clientY);
    };

    return (
      <div 
        className="fixed inset-0 overflow-hidden"
        onMouseMove={handleMouseMove}
      >
        {/* Animated gradient orbs */}
        <motion.div
          style={{ rotateX, rotateY }}
          className="absolute inset-0"
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-float-slow" />
        </motion.div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
      </div>
    );
  };

  // Floating particles component
  const FloatingParticles = () => {
    const particles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 3 + 1,
    }));

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-white/10"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950/80 to-emerald-950/60 text-white overflow-hidden">
      <InteractiveBackground />
      <FloatingParticles />

      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        <div className="relative z-10 container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto"
          >
            {/* Animated badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl mb-8 group hover:bg-white/15 transition-all duration-300"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-3 h-3 bg-gradient-to-r from-green-400 to-cyan-400 rounded-full"
              />
              <span className="text-sm font-medium bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Live Research Platform • Updated in Real-time
              </span>
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </motion.div>

            {/* Main heading with gradient text and animation */}
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-none"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                ENERGY
              </span>
              <br />
              <motion.span 
                className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                IMPACT
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              Advanced analytical platform studying the environmental impact of energy projects 
              through <span className="text-cyan-400 font-semibold">interactive visualizations</span>, 
              <span className="text-emerald-400 font-semibold"> real-time data</span>, and 
              <span className="text-purple-400 font-semibold"> comprehensive case studies</span>.
            </motion.p>
            
            {/* Enhanced CTA buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="group relative overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-600 shadow-2xl hover:shadow-cyan-500/25 border-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <Play className="w-5 h-5 mr-3" />
                  Explore Platform
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="lg" className="border-2 border-white/30 bg-white/5 backdrop-blur-xl hover:bg-white/10 hover:border-white/50">
                  <Telescope className="w-5 h-5 mr-3" />
                  View Research
                </Button>
              </motion.div>
            </motion.div>

            {/* Enhanced Quick Stats */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
            >
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group text-center p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-gray-400 text-sm mt-2">{stat.label}</div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-gray-400"
          >
            <span className="text-sm mb-3 font-light">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-gray-400/50 rounded-full flex justify-center backdrop-blur-sm">
              <motion.div
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-3 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Enhanced Stats Section with parallax */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-950" />
        <div className="relative z-10 container mx-auto px-4">
          <AnimatedSection className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Global Impact
                </span>
                <br />
                <span className="text-white">Analysis</span>
              </h2>
              <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
                Comprehensive data collection from energy projects worldwide, tracking their environmental footprint 
                across multiple dimensions and timeframes.
              </p>
            </motion.div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <AnimatedSection key={stat.label} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onHoverStart={() => setHoveredCard(index)}
                    onHoverEnd={() => setHoveredCard(null)}
                    className="group relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500"
                  >
                    {/* Hover glow effect */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                    
                    <div className="relative">
                      <div className={`w-20 h-20 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <IconComponent className="w-10 h-10 text-white" />
                      </div>
                      <div className="text-4xl font-bold text-white mb-3">{stat.value}</div>
                      <div className="text-lg font-semibold text-gray-200 mb-3">{stat.label}</div>
                      <div className="text-gray-400 text-sm leading-relaxed">{stat.description}</div>
                    </div>

                    {/* Animated border on hover */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100"
                      style={{
                        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        maskComposite: 'exclude',
                        WebkitMaskComposite: 'xor',
                        padding: '2px',
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enhanced Research Areas Section with 3D effect */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/20 to-cyan-950/20" />
        <div className="relative z-10 container mx-auto px-4">
          <AnimatedSection className="text-center mb-20">
            <motion.h2 
              className="text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Key Research
              </span>
              <br />
              <span className="text-white">Areas</span>
            </motion.h2>
            <p className="text-gray-300 text-xl max-w-3xl mx-auto">
              Explore the interconnected aspects of energy production and environmental impact through our comprehensive research framework.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {researchAreas.map((item, index) => {
              const IconComponent = item.iconComponent;
              return (
                <AnimatedSection key={item.title} delay={index * 0.2}>
                  <motion.div
                    whileHover={{ y: -10, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 shadow-2xl hover:shadow-purple-500/10 transition-all duration-500"
                  >
                    {/* Animated background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                    
                    <div className="relative p-8">
                      {/* Header with animated icon */}
                      <div className="flex items-start justify-between mb-8">
                        <motion.div 
                          className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <IconComponent className="w-8 h-8 text-white" />
                        </motion.div>
                        <span className="px-4 py-2 bg-white/10 text-white rounded-full text-sm font-medium backdrop-blur-sm">
                          {item.count}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                      <p className="text-gray-300 mb-6 leading-relaxed">{item.description}</p>

                      <ul className="space-y-3 mb-8">
                        {item.features.map((feature, featureIndex) => (
                          <motion.li 
                            key={feature}
                            className="flex items-center text-gray-200"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: featureIndex * 0.1 }}
                          >
                            <motion.div 
                              className={`w-2 h-2 bg-gradient-to-r ${item.gradient} rounded-full mr-3`}
                              whileHover={{ scale: 1.5 }}
                            />
                            {feature}
                          </motion.li>
                        ))}
                      </ul>

                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button variant="outline" className="w-full bg-white/5 border-white/20 hover:bg-white/10 hover:border-white/30 group">
                          Explore {item.title}
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </motion.div>
                    </div>

                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enhanced Case Studies Section with interactive cards */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-950/50 to-gray-900" />
        <div className="relative z-10 container mx-auto px-4">
          <AnimatedSection className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-sm text-sm mb-6"
            >
              <MapPin className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-medium">Global Coverage</span>
            </motion.div>
            <h2 className="text-5xl font-bold text-white mb-6">Featured Case Studies</h2>
            <p className="text-gray-300 text-xl">In-depth analysis of real-world environmental impacts across diverse ecosystems</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCaseStudies.map((study, index) => (
              <AnimatedSection key={study.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -15, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/10 hover:border-cyan-400/30 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500"
                >
                  {/* Background image effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-4 py-2 bg-cyan-400/20 text-cyan-400 rounded-full text-sm font-medium backdrop-blur-sm">
                        {study.country}
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        className="text-3xl"
                      >
                        {study.energyType === 1 ? '⛏️' : study.energyType === 2 ? '💧' : '🛢️'}
                      </motion.div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-cyan-200 transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-6 line-clamp-3 leading-relaxed">
                      {study.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <motion.span 
                        className="text-cyan-400 font-semibold text-sm group-hover:underline cursor-pointer"
                        whileHover={{ x: 5 }}
                      >
                        Read Full Study →
                      </motion.span>
                      <span className="text-gray-400 text-sm">{study.year}</span>
                    </div>
                  </div>

                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-16">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-600 border-0 shadow-2xl hover:shadow-cyan-500/25">
                <Users className="w-5 h-5 mr-3" />
                Explore All Case Studies
                <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Enhanced CTA Section with floating elements */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/30 via-transparent to-blue-950/30" />
        <FloatingParticles />
        
        <div className="relative z-10 container mx-auto px-4">
          <AnimatedSection className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-sm text-gray-300 mb-8"
              >
                <Download className="w-5 h-5 text-green-400" />
                <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent font-medium">
                  Free Research Access
                </span>
                <Sparkles className="w-4 h-4 text-yellow-400" />
              </motion.div>
              
              <h2 className="text-5xl font-bold text-white mb-8">
                Start Your Research Journey
              </h2>
              
              <p className="text-gray-300 text-xl mb-12 leading-relaxed">
                Join researchers, policymakers, and environmentalists in understanding and mitigating 
                the impact of energy projects on our planets fragile ecosystems. Access real-time data, 
                advanced analytics, and collaborative tools.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-gradient-to-r from-green-500 to-cyan-600 border-0 shadow-2xl hover:shadow-green-500/25">
                    Get Started Free
                    <ArrowRight className="ml-3 w-5 h-5" />
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="outline" size="lg" className="border-2 border-white/30 bg-white/5 backdrop-blur-xl hover:bg-white/10">
                    <Download className="w-5 h-5 mr-3" />
                    Download Dataset
                  </Button>
                </motion.div>
              </div>
              
              <p className="text-gray-400 text-sm">
                No credit card required • Free forever for researchers and academic institutions
              </p>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}