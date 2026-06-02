import Link from "next/link";
import { MessageCircle, Globe, Share2 } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black text-2xl">
              3A
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">
              THREE A BRAND
            </span>
          </Link>
          <p className="text-white/50 max-w-sm leading-relaxed mb-8">
            وجهتك الأولى للهدايا المخصصة والإكسسوارات العصرية في مصر. نصنع كل قطعة بكل حب لتناسب ذوقك الرفيع وتخلد أجمل ذكرياتك.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/three_a_brand"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-black transition-all"
            >
              <Share2 size={20} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-black transition-all"
            >
              <Globe size={20} />
            </a>
            <a
              href="https://wa.me/201112030977"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-black transition-all"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">روابط سريعة</h4>
          <ul className="space-y-4">
            <li>
              <Link href="#hero" className="text-white/50 hover:text-yellow-400 transition-colors">
                الرئيسية
              </Link>
            </li>
            <li>
              <Link href="#products" className="text-white/50 hover:text-yellow-400 transition-colors">
                المنتجات
              </Link>
            </li>
            <li>
              <Link href="#about" className="text-white/50 hover:text-yellow-400 transition-colors">
                عن البراند
              </Link>
            </li>
            <li>
              <Link href="#contact" className="text-white/50 hover:text-yellow-400 transition-colors">
                تواصل معنا
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">منتجاتنا</h4>
          <ul className="space-y-4">
            <li className="text-white/50">مجات حرارية</li>
            <li className="text-white/50">محافظ جلدية</li>
            <li className="text-white/50">ساعات عصرية</li>
            <li className="text-white/50">هدايا محفورة بالليزر</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
        <p className="text-white/30">
          © {currentYear} THREE A BRAND. جميع الحقوق محفوظة.
        </p>
        <p className="text-white/50 font-medium">
          تصميم وتطوير: <span className="text-yellow-400">أماني</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
