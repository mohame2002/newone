import Hero from "@/components/sections/Hero";
import LaserEngraving from "@/components/sections/LaserEngraving";
import ProductGrid from "@/components/sections/ProductGrid";
import { Sparkles, Heart, Shield, Truck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />

      {/* Features Bar */}
      <section className="bg-yellow-400 py-10 relative z-20">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: <Shield />, title: "جودة مضمونة", desc: "خامات أصلية 100%" },
            { icon: <Truck />, title: "شحن سريع", desc: "لجميع محافظات مصر" },
            { icon: <Heart />, title: "صنع بكل حب", desc: "اهتمام بأدق التفاصيل" },
            { icon: <Sparkles />, title: "نقش مخصص", desc: "تصميمك كما تحب" },
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center text-black">
              <div className="mb-4">{feature.icon}</div>
              <h4 className="font-black text-lg mb-1">{feature.title}</h4>
              <p className="text-sm font-medium opacity-70">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <LaserEngraving />

      <ProductGrid />

      {/* About Section */}
      <section id="about" className="py-40 bg-neutral-950 border-y border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <h2 className="text-5xl md:text-8xl font-black mb-12 tracking-tighter uppercase italic">
            قـصـتـنـا <span className="text-yellow-400">/</span> STORY
          </h2>
          <p className="text-2xl md:text-4xl font-bold leading-relaxed mb-12 text-white/90">
            بدأنا بشغف كبير لتحويل الأشياء العادية إلى ذكريات استثنائية.
            في <span className="text-yellow-400">Three A</span>، نؤمن أن كل قطعة تروي حكاية، ومهمتنا هي مساعدتك على رواية حكايتك بأجمل طريقة ممكنة.
          </p>
          <div className="flex justify-center gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-20 h-1 bg-yellow-400 rounded-full" />
            ))}
          </div>
        </div>

        {/* Background Decorative Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/[0.02] whitespace-nowrap pointer-events-none uppercase italic">
          HANDMADE WITH LOVE
        </div>
      </section>
    </div>
  );
}
