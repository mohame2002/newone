"use client";

import { useState } from "react";
import { products } from "@/data/products";
import ProductCard from "../ProductCard";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["الكل", ...Array.from(new Set(products.map((p) => p.category)))];

const ProductGrid = () => {
  const [activeCategory, setActiveCategory] = useState("الكل");

  const filteredProducts = activeCategory === "الكل"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <h2 className="text-4xl md:text-7xl font-black mb-6 tracking-tighter uppercase">
              كتالوج <span className="text-yellow-400">المنتجات</span>
            </h2>
            <p className="text-white/50 text-xl max-w-xl leading-relaxed">
              تصفح مجموعتنا المختارة من الهدايا والإكسسوارات المصممة لتناسب أسلوب حياتك.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-yellow-400 text-black shadow-[0_0_20px_rgba(250,204,21,0.3)]"
                    : "bg-white/5 text-white/60 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-white/30 text-2xl italic">قريباً... المزيد من المنتجات</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
