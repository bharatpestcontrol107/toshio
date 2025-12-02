"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight, Zap, Shield, Award } from "lucide-react";
import { useMemo } from "react";

// Animated pipe/flow lines
function FlowLines() {
  const lines = useMemo(() => [
    { id: 1, path: "M-100,200 Q200,180 400,220 T800,200", delay: 0 },
    { id: 2, path: "M-100,300 Q300,280 500,320 T900,300", delay: 0.5 },
    { id: 3, path: "M-100,400 Q250,420 450,380 T850,400", delay: 1 },
  ], []);

  return (
    <svg className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none">
      {lines.map((line) => (
        <motion.path
          key={line.id}
          d={line.path}
          stroke="url(#flowGradientLight)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: line.delay, ease: "easeInOut" }}
        />
      ))}
      <defs>
        <linearGradient id="flowGradientLight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0891b2" stopOpacity="0" />
          <stop offset="50%" stopColor="#0891b2" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Floating particles
function FloatingParticles() {
  const particles = useMemo(() => 
    [...Array(20)].map((_, i) => ({
      id: i,
      size: 4 + (i % 3) * 2,
      left: `${(i * 5) % 100}%`,
      top: `${(i * 7) % 100}%`,
      duration: 3 + (i % 3),
      delay: i * 0.2,
    })), []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-sky-500/20"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}



export default function Hero() {
  const features = [
    { icon: Zap, text: "High Efficiency Motors" },
    { icon: Shield, text: "Corrosion Resistant" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-linear-to-br from-slate-50 via-sky-50 to-cyan-50"
    >
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-sky-100/60 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,var(--tw-gradient-stops))] from-cyan-100/40 via-transparent to-transparent" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.4]" style={{
        backgroundImage: `linear-gradient(rgba(14,165,233,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.08) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <FlowLines />
      <FloatingParticles />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Company badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <div className="h-px w-8 bg-linear-to-r from-transparent to-sky-500" />
              <span className="text-sky-600 font-semibold tracking-wider text-sm uppercase">
                Toshio Technology Pvt. Ltd.
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-800 mb-6 leading-[1.1]"
            >
              Pumps That
              <br />
              <span className="relative">
                <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-500 via-cyan-500 to-blue-600">
                  Never Clog
                </span>
                <motion.span
                  className="absolute -bottom-2 left-0 h-1 bg-linear-to-r from-sky-500 to-cyan-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                />
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg sm:text-xl text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Specialized in heavy-duty submersible pumps for{" "}
              <span className="text-slate-800 font-semibold">sewage</span>,{" "}
              <span className="text-slate-800 font-semibold">effluent</span>, and{" "}
              <span className="text-slate-800 font-semibold">dewatering</span>—engineered 
              to handle solid-laden wastewater that destroys ordinary pumps.
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(14, 165, 233, 0.1)" }}
                  className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-sm rounded-full border border-sky-200 shadow-sm"
                >
                  <feature.icon className="w-4 h-4 text-sky-600" />
                  <span className="text-sm text-slate-700">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#products"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-8 py-4 bg-linear-to-r from-sky-500 to-cyan-500 text-white font-semibold rounded-xl overflow-hidden shadow-lg shadow-sky-500/25"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  View Our Pumps
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-cyan-500 to-sky-600"
                  initial={{ x: "100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
              
              <motion.a
                href="tel:+919167202692"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-sm text-slate-800 font-semibold rounded-xl border border-slate-200 hover:bg-white hover:border-sky-300 shadow-sm transition-all"
              >
                <Phone className="w-5 h-5 text-sky-600" />
                +91 9167202692
              </motion.a>
            </motion.div>
          </div>

          {/* Right Content - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Background glows */}
            <div className="absolute w-[500px] h-[500px] bg-sky-200/30 rounded-full blur-3xl" />
            <div className="absolute w-[300px] h-[300px] bg-cyan-200/40 rounded-full blur-2xl translate-x-20" />
            
            {/* 3D Isometric Pump Illustration */}
            <div className="relative w-full max-w-md">
              {/* Main pump body - isometric style */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="relative"
              >
                {/* Pump housing */}
                <div className="relative mx-auto w-64 h-72">
                  {/* Motor housing top */}
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-40 bg-linear-to-b from-slate-400 to-slate-500 rounded-t-2xl border border-slate-300 shadow-2xl"
                  >
                    {/* Ventilation lines */}
                    <div className="absolute top-6 left-3 right-3 space-y-2">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-1 bg-slate-600/40 rounded-full" />
                      ))}
                    </div>
                    {/* Brand plate */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-sky-500/30 border border-sky-400/50 rounded">
                      <span className="text-[10px] font-bold text-sky-700 tracking-widest">TOSHIO</span>
                    </div>
                  </motion.div>
                  
                  {/* Pump body middle */}
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
                    className="absolute top-36 left-1/2 -translate-x-1/2 w-44 h-24 bg-linear-to-b from-slate-300 to-slate-400 rounded-xl border border-slate-200 shadow-xl"
                  >
                    {/* Connection flange */}
                    <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-8 h-12 bg-slate-400 rounded-r-lg border-r border-t border-b border-slate-300">
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-8 bg-slate-500 rounded-r" />
                    </div>
                    {/* Impeller housing indicator */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-4 border-slate-400/50 bg-slate-200/50 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-10 h-10 rounded-full border-2 border-dashed border-sky-500/50"
                      />
                    </div>
                  </motion.div>
                  
                  {/* Base/suction */}
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-52 h-16 bg-linear-to-b from-slate-400 to-slate-500 rounded-b-3xl border border-slate-300 shadow-2xl"
                  >
                    {/* Suction grill */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-600 rounded-lg overflow-hidden">
                      <div className="flex gap-1 h-full items-center justify-center px-2">
                        {[...Array(8)].map((_, i) => (
                          <div key={i} className="w-1 h-4 bg-slate-400 rounded-full" />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Water flow effect */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-40">
                  <motion.div
                    animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-20 bg-linear-to-b from-sky-400/30 to-transparent rounded-full blur-xl"
                  />
                </div>

                {/* Floating labels */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                  className="absolute top-8 -left-8 flex items-center gap-2"
                >
                  <div className="w-16 h-px bg-linear-to-r from-sky-500 to-transparent" />
                  <div className="px-3 py-1.5 bg-white/90 backdrop-blur rounded-lg border border-slate-200 shadow-md">
                    <span className="text-xs text-slate-700">High-Efficiency<br/>Motor</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 }}
                  className="absolute top-44 -right-4 flex items-center gap-2"
                >
                  <div className="px-3 py-1.5 bg-white/90 backdrop-blur rounded-lg border border-slate-200 shadow-md">
                    <span className="text-xs text-slate-700">Non-Clog<br/>Impeller</span>
                  </div>
                  <div className="w-12 h-px bg-linear-to-l from-sky-500 to-transparent" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 }}
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                  <div className="h-8 w-px bg-linear-to-b from-sky-500 to-transparent" />
                  <div className="px-4 py-2 bg-sky-50 backdrop-blur rounded-xl border border-sky-200 shadow-md">
                    <span className="text-xs text-sky-700 font-medium">Heavy-Duty Construction</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Ambient particles around pump */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-sky-500/50 rounded-full"
                  style={{
                    left: `${20 + (i * 12)}%`,
                    top: `${30 + (i * 8) % 40}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.2, 0.6, 0.2],
                  }}
                  transition={{
                    duration: 2 + i * 0.3,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-sky-600 transition-colors"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="w-5 h-8 rounded-full border-2 border-current flex items-start justify-center p-1">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-2 bg-current rounded-full"
              />
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
