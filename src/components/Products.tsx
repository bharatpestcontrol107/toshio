"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Droplets, 
  Waves, 
  Trash2, 
  Factory, 
  Home, 
  Cog,
  ArrowRight,
  Filter,
  Zap
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Submersible Pumps",
    description: "High-efficiency submersible pumps for deep well and borehole applications with advanced motor protection.",
    icon: Droplets,
    category: "Industrial",
    features: ["Non-clog design", "Stainless steel construction", "Energy efficient"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    name: "Sewage Pumps",
    description: "Heavy-duty sewage pumps designed to handle solid-laden wastewater and tough conditions.",
    icon: Trash2,
    category: "Sewage",
    features: ["Cutter & grinder", "Anti-clog impeller", "Corrosion resistant"],
    color: "from-slate-600 to-slate-800",
  },
  {
    id: 3,
    name: "Dewatering Pumps",
    description: "Portable and stationary dewatering solutions for construction sites and mining operations.",
    icon: Waves,
    category: "Construction",
    features: ["High flow rate", "Portable design", "Sand handling"],
    color: "from-amber-500 to-orange-500",
  },
  {
    id: 4,
    name: "Industrial Effluent Pumps",
    description: "Heavy-duty effluent transfer pumps for industrial and commercial applications.",
    icon: Factory,
    category: "Industrial",
    features: ["Chemical resistant", "High head", "Continuous duty"],
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: 5,
    name: "Domestic Water Pumps",
    description: "Reliable household water pumps for pressure boosting and water supply systems.",
    icon: Home,
    category: "Domestic",
    features: ["Quiet operation", "Auto pressure", "Compact size"],
    color: "from-sky-400 to-blue-500",
  },
  {
    id: 6,
    name: "Submersible Aerators",
    description: "Noiseless submersible aerators for wastewater treatment and aquaculture applications.",
    icon: Zap,
    category: "Treatment",
    features: ["High oxygen transfer", "Low noise", "Energy saving"],
    color: "from-violet-500 to-purple-500",
  },
  {
    id: 7,
    name: "Submersible Mixers",
    description: "Efficient submersible mixers for homogenization and suspension in treatment plants.",
    icon: Cog,
    category: "Treatment",
    features: ["Adjustable thrust", "Low maintenance", "Robust design"],
    color: "from-pink-500 to-rose-500",
  },
  {
    id: 8,
    name: "Surface Mud Pumps",
    description: "Non-clog surface mud pumps for slurry and high-viscosity fluid handling.",
    icon: Filter,
    category: "Industrial",
    features: ["Self-priming", "Abrasion resistant", "Heavy slurry"],
    color: "from-gray-600 to-zinc-700",
  },
];



export default function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const filteredProducts = products;

  return (
    <section id="products" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-sky-100 rounded-full blur-3xl opacity-50 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 bg-sky-100 text-sky-700 rounded-full text-sm font-medium mb-4"
          >
            Our Products
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Complete Pumping
            <br />
            <span className="text-sky-600">Solutions Range</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600">
            From domestic water supply to large-scale industrial applications, 
            we offer comprehensive pumping solutions for every need.
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              className="group relative"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-slate-100 hover:border-sky-200 overflow-hidden">
                {/* Gradient overlay on hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredProduct === product.id ? 0.05 : 0 }}
                  className={`absolute inset-0 bg-linear-to-br ${product.color}`}
                />

                {/* Icon */}
                <motion.div
                  animate={{ 
                    scale: hoveredProduct === product.id ? 1.1 : 1,
                    rotate: hoveredProduct === product.id ? 5 : 0
                  }}
                  className={`w-14 h-14 rounded-2xl bg-linear-to-br ${product.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <product.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Category badge */}
                <span className="text-xs font-medium text-sky-600 bg-sky-50 px-2 py-1 rounded-full">
                  {product.category}
                </span>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-800 mt-3 mb-2 group-hover:text-sky-700 transition-colors">
                  {product.name}
                </h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="space-y-1.5 mb-4">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-slate-500">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Action */}
                <motion.a
                  href="#contact"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center text-sm font-medium text-sky-600 hover:text-sky-700"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-slate-600 mb-4">
            Need help choosing the right pump for your application?
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-4 bg-sky-600 text-white font-semibold rounded-full shadow-lg shadow-sky-200 hover:bg-sky-700 transition-colors"
          >
            Consult Our Experts
            <ArrowRight className="w-5 h-5 ml-2" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
