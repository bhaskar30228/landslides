'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Zap, Globe, Menu, X, Sparkles, Mountain, BarChart3, Home, Flashlight, Flame, ChartBar } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { 
      href: '/', 
      label: 'Home', 
      icon: Home,
      gradient: 'from-cyan-400 to-blue-500'
    },
    { 
      href: '/energy-types', 
      label: 'Energy Types', 
      icon: Flashlight,
      gradient: 'from-green-400 to-emerald-500'
    },
    { 
      href: '/process', 
      label: 'Processes', 
      icon: Flame,   // 🔥 replaced Volcano with Flame
      gradient: 'from-orange-400 to-red-500'
    },
    { 
      href: '/case-studies', 
      label: 'Case Studies', 
      icon: ChartBar,
      gradient: 'from-purple-400 to-pink-500'
    },
  ];

  const getIconComponent = (item: typeof navItems[0]) => {
    const IconComponent = item.icon;
    return <IconComponent className="w-4 h-4 text-white" />;
  };

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 backdrop-blur-xl",
        isScrolled 
          ? "bg-slate-950/80 border-b border-white/10 shadow-2xl shadow-cyan-500/10 py-2" 
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <Link 
            href="/" 
            className="flex items-center space-x-3 group relative"
          >
            <motion.div 
              whileHover={{ scale: 1.05, rotateY: 10 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <div className="relative">
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center backdrop-blur-xl border border-cyan-400/30 shadow-2xl group-hover:shadow-cyan-500/25 transition-all duration-500"
                  whileHover={{ scale: 1.1 }}
                >
                  <motion.div
                    animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                    transition={{ 
                      rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                      scale: { duration: 3, repeat: Infinity }
                    }}
                    className="absolute inset-0 rounded-2xl border border-cyan-400/20"
                  />
                  
                  <div className="relative z-10">
                    <Globe className="w-6 h-6 text-cyan-400" />
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-1 -right-1"
                    >
                      <Leaf className="w-3 h-3 text-emerald-400" />
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-1 -right-1 w-6 h-6"
                >
                  <div className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                    <Zap className="w-2 h-2 text-white" />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0, 0.5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 bg-cyan-400/20 rounded-2xl blur-sm"
                />
              </div>
            </motion.div>
            
            <div className="flex flex-col space-y-1">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
              >
                TerraVolt
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xs font-medium bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-yellow-400" />
                Sustainable Energy Analytics
              </motion.p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-3xl p-2 border border-white/10 shadow-2xl">
            {navItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-6 py-3 rounded-2xl font-semibold transition-all duration-500 group min-w-[140px] text-center overflow-hidden",
                    pathname === item.href
                      ? "text-white"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  )}
                >
                  {pathname === item.href && (
                    <motion.div
                      layoutId="activeTab"
                      className={cn(
                        "absolute inset-0 bg-gradient-to-r rounded-2xl -z-10 shadow-lg",
                        item.gradient
                      )}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    >
                      <div className="absolute inset-0 bg-black/20 rounded-2xl" />
                    </motion.div>
                  )}
                  
                  <motion.span 
                    className="flex items-center justify-center space-x-3 relative z-10"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div 
                      className={cn(
                        "w-8 h-8 rounded-xl flex items-center justify-center backdrop-blur-sm",
                        pathname === item.href 
                          ? "bg-white/20" 
                          : "bg-white/5 group-hover:bg-white/10"
                      )}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <IconComponent className={cn(
                        "w-4 h-4",
                        pathname === item.href ? "text-white" : "text-gray-400 group-hover:text-white"
                      )} />
                    </motion.div>
                    <span className="text-sm font-medium">{item.label}</span>
                  </motion.span>
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <motion.div 
            className="hidden md:flex"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/explore"
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl font-semibold text-white shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 group relative overflow-hidden border border-cyan-400/30"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>Explore Data</span>
              </span>
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="lg:hidden p-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/30 shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 group relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  className="relative z-10"
                >
                  <X className="w-5 h-5 text-cyan-400" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  className="relative z-10"
                >
                  <Menu className="w-5 h-5 text-cyan-400" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, height: 'auto', scale: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="lg:hidden mt-4 space-y-2 bg-slate-950/90 backdrop-blur-2xl rounded-3xl p-4 border border-white/10 shadow-2xl"
            >
              {navItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "flex items-center space-x-4 px-4 py-4 rounded-2xl font-semibold transition-all duration-300 group relative overflow-hidden",
                        pathname === item.href
                          ? "text-white"
                          : "text-gray-300 hover:text-white hover:bg-white/5"
                      )}
                    >
                      {pathname === item.href && (
                        <motion.div
                          layoutId="mobileActiveTab"
                          className={cn(
                            "absolute inset-0 bg-gradient-to-r rounded-2xl -z-10",
                            item.gradient
                          )}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        >
                          <div className="absolute inset-0 bg-black/30 rounded-2xl" />
                        </motion.div>
                      )}
                      
                      <motion.div 
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-sm",
                          pathname === item.href 
                            ? "bg-white/20" 
                            : "bg-white/5 group-hover:bg-white/10"
                        )}
                      >
                        <IconComponent className={cn(
                          "w-5 h-5",
                          pathname === item.href ? "text-white" : "text-gray-400 group-hover:text-white"
                        )} />
                      </motion.div>
                      
                      <span className="text-base font-medium flex-1">{item.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
