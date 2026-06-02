"use client";

import { Product } from "@/data/products";
import { motion } from "framer-motion";
import { MessageCircle, ShoppingCart } from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const whatsappNumber = "201112030977";
  const message = encodeURIComponent(`مرحباً Three A، أرغب في طلب ${product.name} (كود: ${product.id})`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10 }}
      className="group relative bg-neutral-900 rounded-3xl overflow-hidden border border-white/5 flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute bottom-4 left-4 right-4 translate-y-10 group-hover:translate-y-0 transition-transform duration-300">
           <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-yellow-400 text-black py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white transition-colors"
          >
            <MessageCircle size={18} />
            اطلب عبر واتساب
          </a>
        </div>

        <div className="absolute top-4 right-4">
          <span className="bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/10 uppercase tracking-widest">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold">{product.name}</h3>
          <span className="text-yellow-400 font-black text-lg">{product.price} ج.م</span>
        </div>
        <p className="text-white/50 text-sm leading-relaxed mb-6 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between">
            <span className="text-xs text-white/30 font-mono tracking-widest">3A-CORE-STK</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className="w-1 h-1 rounded-full bg-yellow-400/30" />
              ))}
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
