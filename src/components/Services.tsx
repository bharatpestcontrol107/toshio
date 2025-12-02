"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Settings, 
  HeadphonesIcon, 
  Truck, 
  ClipboardCheck,
  Wrench,
  Shield,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Settings,
    title: "System Design",
    description: "Custom pumping system design tailored to your specific requirements and site conditions.",
    features: ["Hydraulic calculations", "Flow analysis", "System optimization"],
  },
  {
    icon: ClipboardCheck,
    title: "Pump Selection",
    description: "Expert guidance on selecting the right pump for your application from our wide product range.",
    features: ["Application analysis", "Performance matching", "Cost optimization"],
  },
  {
    icon: Wrench,
    title: "Installation Support",
    description: "Professional installation guidance and on-site technical support for complex installations.",
    features: ["Site assessment", "Installation guidance", "Commissioning"],
  },
  {
    icon: HeadphonesIcon,
    title: "After-Sales Service",
    description: "Dedicated after-sales support from experienced Technical Sales Engineers.",
    features: ["24/7 Support", "Troubleshooting", "Maintenance tips"],
  },
  {
    icon: Truck,
    title: "Quick Delivery",
    description: "Fast and reliable delivery across India with proper packaging and handling.",
    features: ["Pan-India delivery", "Track shipments", "Safe packaging"],
  },
  {
    icon: Shield,
    title: "Warranty & Support",
    description: "Comprehensive warranty coverage with genuine spare parts availability.",
    features: ["Extended warranty", "Genuine parts", "Quick resolution"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230369a1' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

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
            Our Services
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            End-to-End
            <br />
            <span className="text-sky-600">Support Solutions</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600">
            From pump selection to after-sales service, our experienced team 
            is dedicated to ensuring your complete satisfaction.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="bg-slate-50 rounded-3xl p-8 h-full border border-slate-100 hover:border-sky-200 hover:bg-white transition-all duration-300 hover:shadow-xl">
                {/* Icon with animated background */}
                <div className="relative mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.1, type: "spring" }}
                    className="w-16 h-16 bg-linear-to-br from-sky-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-200 group-hover:shadow-xl group-hover:shadow-sky-300 transition-shadow"
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  {/* Decorative ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-2 -left-2 w-20 h-20 border-2 border-dashed border-sky-200 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-sky-700 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-4">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 + i * 0.05 }}
                      className="flex items-center text-sm text-slate-500"
                    >
                      <motion.span
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        className="w-2 h-2 bg-cyan-400 rounded-full mr-3"
                      />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Support CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
          className="mt-20 bg-linear-to-r from-slate-800 to-slate-900 rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Need Technical Assistance?
              </h3>
              <p className="text-slate-400 max-w-lg">
                Our experienced Technical Sales Engineers are ready to assist you with 
                pump selection, system planning, and troubleshooting.
              </p>
            </div>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-4 bg-linear-to-r from-cyan-500 to-sky-500 text-white font-semibold rounded-full shadow-lg whitespace-nowrap"
            >
              Get Expert Help
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
