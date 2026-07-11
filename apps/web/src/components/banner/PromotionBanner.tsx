"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, TrendingUp, Zap, Gift } from "lucide-react";
import { motion } from "framer-motion";

const PROMOTIONS = [
  {
    id: "1",
    badge: "Giảm đến 25%",
    title: "Laptop Workstation",
    description: "MacBook, Dell XPS, ThinkPad - Cao cấp",
    cta: "Mua ngay",
    link: "/categories/laptop",
    icon: TrendingUp,
    iconColor: "text-blue-400",
    gradient: "from-slate-900/95 via-blue-900/80 to-purple-900/85",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&q=80",
  },
  {
    id: "2",
    badge: "Hot Deal",
    title: "Phụ kiện Gaming",
    description: "Chuột, bàn phím, tai nghe - LED RGB",
    cta: "Khám phá",
    link: "/categories/gaming",
    icon: Zap,
    iconColor: "text-yellow-400",
    gradient: "from-slate-900/95 via-purple-900/80 to-pink-900/85",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=900&q=80",
  },
  {
    id: "3",
    badge: "Quà tặng hấp dẫn",
    title: "Tai nghe cao cấp",
    description: "Sony, Bose, AirPods - Trả góp 0%",
    cta: "Xem chi tiết",
    link: "/categories/tai-nghe",
    icon: Gift,
    iconColor: "text-emerald-400",
    gradient: "from-slate-900/95 via-teal-900/80 to-emerald-900/85",
    image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=900&q=80",
  },
];

export function PromotionBanner() {
  return (
    <section className="py-10 md:py-14 bg-muted/30" aria-label="Khuyến mãi đặc biệt">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-8">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
            Ưu đãi giới hạn
          </span>
          <h2 className="text-xl md:text-2xl font-black text-foreground">
            Khuyến mãi <span className="text-primary">đặc biệt</span>
          </h2>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            Cơ hội vàng - Giá hời chốt đơn nhanh
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {PROMOTIONS.map((promo, index) => {
            const Icon = promo.icon;
            return (
              <motion.div
                key={promo.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  href={promo.link}
                  className="group relative block h-56 md:h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all"
                  aria-label={`${promo.title} - ${promo.description}`}
                >
                  {/* Real background image */}
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    unoptimized
                  />

                  {/* Color overlay - using solid colors that contrast with white text */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${promo.gradient} mix-blend-multiply`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-between p-5 md:p-6 text-white">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-xs font-bold mb-3">
                        <Icon className={`h-3 w-3 ${promo.iconColor}`} aria-hidden="true" />
                        {promo.badge}
                      </div>
                      <h3 className="text-xl md:text-2xl font-black leading-tight drop-shadow-lg">
                        {promo.title}
                      </h3>
                      <p className="text-sm text-white/85 mt-2 line-clamp-2">
                        {promo.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-sm font-bold group-hover:gap-2.5 transition-all">
                      <span>{promo.cta}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}