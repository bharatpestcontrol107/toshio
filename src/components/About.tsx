"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Award, Users, Target, TrendingUp } from "lucide-react";

function CountUpAnimation({ target, duration = 2 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * target));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    }
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    { icon: Award, value: 10, suffix: "+", label: "Years of Excellence" },
    { icon: Users, value: 5000, suffix: "+", label: "Happy Customers" },
    { icon: Target, value: 500, suffix: "+", label: "Products Delivered" },
    { icon: TrendingUp, value: 98, suffix: "%", label: "Customer Satisfaction" },
  ];

  const values = [
    {
      title: "Quality First",
      description: "Strict quality standards ensuring durable, reliable pumping solutions.",
    },
    {
      title: "Innovation",
      description: "Continuous R&D in fluid dynamics, motor efficiency, and metal alloys.",
    },
    {
      title: "Customer Focus",
      description: "Dedicated technical support from experienced Sales Engineers.",
    },
    {
      title: "Integrity",
      description: "Building long-term relationships through honesty and consistent service.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-sky-50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-100 rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 bg-sky-100 text-sky-700 rounded-full text-sm font-medium mb-4"
          >
            About Us
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Pioneering Water Solutions
            <br />
            <span className="text-sky-600">Since 2014</span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-slate-600">
            Toshio Technology Pvt. Ltd. is a leading manufacturer and solutions provider 
            in the pump and water-handling industry, delivering excellence through innovation.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Decorative element */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-6 -left-6 w-24 h-24 border-4 border-dashed border-cyan-200 rounded-full"
              />
              
              <div className="relative bg-linear-to-br from-slate-800 to-slate-900 rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Our Story</h3>
                <p className="text-slate-300 leading-relaxed mb-4">
                  With over a decade of experience, Toshio specializes in non-clog submersible 
                  pumps and continues to advance in fluid dynamic design, motor efficiency, 
                  and R&D of metal alloys.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  We deliver long-lasting products capable of handling tough conditions and 
                  solid-laden wastewater, from home use to large-scale industrial needs.
                </p>
                
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-6 -right-6 bg-cyan-500 text-white px-6 py-3 rounded-2xl shadow-lg"
                >
                  <span className="text-3xl font-bold">10+</span>
                  <span className="block text-sm">Years Strong</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right - Values */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 gap-4"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-100 border border-slate-100 hover:border-sky-200 transition-all"
              >
                <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center mb-3">
                  <div className="w-3 h-3 bg-sky-500 rounded-full" />
                </div>
                <h4 className="font-bold text-slate-800 mb-2">{value.title}</h4>
                <p className="text-sm text-slate-600">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-linear-to-r from-sky-600 to-cyan-500 rounded-3xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center text-white"
              >
                <item.icon className="w-8 h-8 mx-auto mb-3 opacity-80" />
                <div className="text-4xl md:text-5xl font-bold mb-1">
                  <CountUpAnimation target={item.value} />
                  {item.suffix}
                </div>
                <div className="text-white/80 text-sm">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
