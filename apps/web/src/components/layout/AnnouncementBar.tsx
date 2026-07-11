"use client";

import { Phone, Mail, Truck, Tag, Zap, Shield, CreditCard, Gift, BadgePercent, RotateCcw } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";

interface AnnouncementItem {
  text: string;
  icon: LucideIcon;
  tone: string;
}

const ANNOUNCEMENT_ITEMS: AnnouncementItem[] = [
  { text: "Giảm đến 50% phụ kiện công nghệ", icon: Tag, tone: "text-amber-500" },
  { text: "Miễn phí giao hàng toàn quốc", icon: Truck, tone: "text-emerald-500" },
  { text: "Flash Sale mỗi ngày lúc 12:00", icon: Zap, tone: "text-violet-500" },
  { text: "Trả góp 0% qua thẻ tín dụng", icon: CreditCard, tone: "text-blue-500" },
  { text: "Quà tặng hấp dẫn khi mua sắm", icon: Gift, tone: "text-pink-500" },
  { text: "Cam kết 100% chính hãng", icon: Shield, tone: "text-cyan-500" },
  { text: "Bảo hành toàn quốc", icon: BadgePercent, tone: "text-orange-500" },
  { text: "Đổi trả trong 30 ngày", icon: RotateCcw, tone: "text-rose-500" },
];

export function AnnouncementBar() {
  // Lặp đủ nhiều để fill width + 1 lần nữa để loop liền mạch
  const repeated: AnnouncementItem[] = [
    ...ANNOUNCEMENT_ITEMS,
    ...ANNOUNCEMENT_ITEMS,
    ...ANNOUNCEMENT_ITEMS,
  ];

  return (
    <div
      className="relative w-full bg-primary/5 border-b border-primary/10"
      role="banner"
      aria-label="Thông báo ưu đãi và liên hệ"
    >
      <div className="container mx-auto h-10 flex items-stretch">
        {/* Hotline + Email - góc phải */}
        <div className="hidden md:flex items-center gap-3 pr-4 mr-3 border-r border-violet-200/60 shrink-0 order-2">
          <a
            href={`tel:${siteConfig.contact.hotline.replace(/\s/g, "")}`}
            className="flex items-center gap-1.5 text-xs transition-colors group"
            aria-label={`Gọi hotline: ${siteConfig.contact.hotline}`}
          >
            <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
            <span className="hidden lg:inline text-zinc-700 font-bold group-hover:text-emerald-600 transition-colors">
              {siteConfig.contact.hotline}
            </span>
          </a>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-1.5 text-xs transition-colors group"
            aria-label={`Email: ${siteConfig.contact.email}`}
          >
            <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
            <span className="hidden xl:inline text-zinc-600 font-medium group-hover:text-blue-600 transition-colors truncate max-w-[160px]">
              {siteConfig.contact.email}
            </span>
          </a>
        </div>

        {/* Marquee - chiếm phần lớn */}
        <div className="flex-1 overflow-hidden relative flex items-center order-1">
          <div className="flex items-center whitespace-nowrap animate-marquee motion-safe">
            {repeated.map((item, i) => {
              const Icon = item.icon;
              return (
                <span
                  key={i}
                  className="inline-flex items-center text-xs font-bold text-zinc-700 px-6"
                >
                  <Icon
                    className={`h-3.5 w-3.5 mr-2 shrink-0 ${item.tone}`}
                    aria-hidden="true"
                  />
                  {item.text}
                  <span className="text-primary/40 mx-5" aria-hidden="true">
                    ✦
                  </span>
                </span>
              );
            })}
          </div>
          {/* Edge fades - tone gradient sáng */}
          <div
            className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none z-10"
            aria-hidden="true"
          />
          <div
            className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-primary/5 to-transparent pointer-events-none z-10"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}