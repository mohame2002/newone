"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import HeroScene from "./HeroScene";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <HeroScene />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-sm"
        >
          <Sparkles size={16} className="text-yellow-400" />
          <span className="text-sm font-medium text-white/80">تشكيلة شتاء 2024 وصلت الآن</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8"
        >
          THREE A <span className="text-yellow-400">BRAND</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold italic text-white/90">
            صنع بكل حب
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          أرقى الإكسسوارات والهدايا المخصصة التي تجمع بين الفخامة والعصرية.
          ننفرد بنقش ذكرياتكم بالليزر على أفضل الخامات.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="#products"
            className="group bg-yellow-400 text-black px-10 py-5 rounded-2xl text-xl font-black hover:bg-white transition-all flex items-center gap-3"
          >
            استعرض المنتجات
            <ArrowLeft className="group-hover:-translate-x-2 transition-transform" />
          </a>
          <a
            href="#about"
            className="px-10 py-5 rounded-2xl text-xl font-bold border border-white/10 hover:bg-white/5 transition-all"
          >
            اكتشف قصتنا
          </a>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black to-transparent z-0"></div>
    </section>
  );
};

export default Hero;
