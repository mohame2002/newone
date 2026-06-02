"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const LaserEngraving = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0.3, 0.7], [0, 1]);
  const laserX = useTransform(scrollYProgress, [0.3, 0.7], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.3, 0.7, 0.8], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="py-40 bg-neutral-950 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              فن <span className="text-yellow-400">الحفر بالليزر</span> <br />
              بدقة لا تضاهى
            </h2>
            <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-10">
              نستخدم أحدث تقنيات الليزر لنقش تفاصيلك الخاصة على مختلف الخامات.
              سواء كان اسماً، تاريخاً، أو صورة غالية، نحن نحولها إلى قطعة فنية تدوم للأبد.
            </p>
            <div className="space-y-6">
              {[
                "دقة عالية في التفاصيل الصغيرة",
                "نقش لا يتغير بمرور الزمن",
                "متاح على الجلد، المعدن، والسيراميك",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400">
                    <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_10px_#facc15]" />
                  </div>
                  <span className="text-xl font-bold">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative aspect-square md:aspect-video bg-black rounded-3xl border border-white/5 overflow-hidden flex items-center justify-center p-12 group">
            {/* Background Texture/Product Image Placeholder */}
            <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1627123430984-705199f74d56?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />

            <div className="relative w-full h-full border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 400 200" className="w-full max-w-md drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">
                <motion.path
                  d="M 50 100 Q 100 50 200 100 T 350 100"
                  fill="transparent"
                  stroke="#facc15"
                  strokeWidth="4"
                  strokeLinecap="round"
                  style={{ pathLength }}
                />
                <motion.text
                   x="50%"
                   y="65%"
                   textAnchor="middle"
                   fill="transparent"
                   stroke="#facc15"
                   strokeWidth="1"
                   className="text-4xl font-black italic uppercase"
                   style={{ pathLength, strokeDasharray: "1000", strokeDashoffset: "1000" }}
                >
                  THREE A
                </motion.text>
              </svg>

              {/* Laser Pointer Animation */}
              <motion.div
                className="absolute top-1/2 left-0 -translate-y-1/2 w-8 h-8 pointer-events-none z-20"
                style={{ left: laserX, opacity }}
              >
                <div className="absolute inset-0 bg-yellow-400 blur-xl opacity-50 animate-pulse" />
                <div className="w-2 h-2 bg-white rounded-full mx-auto mt-3 shadow-[0_0_20px_4px_#facc15]" />
                <div className="h-40 w-[2px] bg-gradient-to-t from-yellow-400 to-transparent absolute bottom-full left-1/2 -translate-x-1/2" />
              </motion.div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-mono text-white/30 tracking-widest uppercase">
              <span>System: Laser Engraving Active</span>
              <span>Power: 100%</span>
              <span>Scanning...</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LaserEngraving;
