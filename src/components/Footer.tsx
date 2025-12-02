"use client";

import { motion } from "framer-motion";
import { 
  Droplets, 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Linkedin, 
  Twitter, 
  Youtube,
  ArrowUp
} from "lucide-react";

const footerLinks = {
  products: [
    { name: "Submersible Pumps", href: "#products" },
    { name: "Sewage Pumps", href: "#products" },
    { name: "Dewatering Pumps", href: "#products" },
    { name: "Industrial Pumps", href: "#products" },
    { name: "Domestic Pumps", href: "#products" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Quality Assurance", href: "#about" },
    { name: "Certifications", href: "#about" },
  ],
  support: [
    { name: "Technical Support", href: "#contact" },
    { name: "Product Enquiry", href: "#contact" },
    { name: "Request Callback", href: "#contact" },
    { name: "Downloads", href: "#" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-sky-500 via-cyan-500 to-sky-500" />
      <div className="absolute top-20 right-10 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.a
              href="#home"
              className="flex items-center gap-2 mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Droplets className="w-10 h-10 text-cyan-400" />
              </motion.div>
              <div>
                <span className="text-2xl font-bold text-white">TOSHIO</span>
                <span className="block text-xs tracking-widest text-cyan-400">TECHNOLOGY</span>
              </div>
            </motion.a>
            
            <p className="text-slate-400 mb-6 max-w-md">
              Leading manufacturer and solutions provider in the pump and water-handling 
              industry. Over a decade of excellence in fluid dynamics and engineering.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:+919167202692" className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors">
                <Phone className="w-5 h-5" />
                +91 9167202692 / +91 9167226980
              </a>
              <a href="mailto:sales@toshiotechnology.com" className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors">
                <Mail className="w-5 h-5" />
                sales@toshiotechnology.com
              </a>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-5 h-5" />
                Mumbai, Maharashtra, India
              </div>
            </div>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Products</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-slate-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Toshio Technology Pvt. Ltd. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-sky-600 hover:text-white transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-sky-600 rounded-full flex items-center justify-center text-white hover:bg-sky-500 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
