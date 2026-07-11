"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Headphones,
  Award,
  Recycle,
  Sparkles,
  BadgePercent,
} from "lucide-react";
import { Container } from "@/components/shared";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Chính hãng 100%",
    description:
      "Tất cả sản phẩm đều có hoá đơn và được bảo hành chính hãng từ nhà sản xuất.",
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
    stat: "100%",
    statLabel: "Chính hãng",
  },
  {
    icon: Truck,
    title: "Giao hàng siêu tốc",
    description:
      "Giao hàng trong 2h nội thành TP.HCM & Hà Nội. Miễn phí ship cho đơn từ 500K.",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    stat: "2h",
    statLabel: "Giao nội thành",
  },
  {
    icon: BadgePercent,
    title: "Giá luôn tốt nhất",
    description:
      "Cam kết hoàn tiền nếu tìm thấy giá rẻ hơn tại các đại lý uy tín trong vòng 7 ngày.",
    color: "from-rose-500 to-pink-500",
    bg: "bg-rose-50",
    iconColor: "text-rose-600",
    stat: "-50%",
    statLabel: "Flash sale",
  },
  {
    icon: CreditCard,
    title: "Trả góp 0% lãi suất",
    description:
      "Trả góp qua thẻ tín dụng với kỳ hạn 6-12 tháng. Không phí chuyển đổi, không phí ẩn.",
    color: "from-purple-500 to-violet-500",
    bg: "bg-purple-50",
    iconColor: "text-purple-600",
    stat: "0%",
    statLabel: "Lãi suất",
  },
  {
    icon: Recycle,
    title: "Đổi trả 30 ngày",
    description:
      "Đổi trả miễn phí trong 30 ngày nếu sản phẩm lỗi. Hoàn tiền 100% nhanh chóng.",
    color: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
    iconColor: "text-amber-600",
    stat: "30",
    statLabel: "Ngày đổi trả",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ 24/7",
    description:
      "Đội ngũ CSKH chuyên nghiệp sẵn sàng hỗ trợ bạn mọi lúc qua hotline, chat và email.",
    color: "from-indigo-500 to-blue-500",
    bg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    stat: "24/7",
    statLabel: "Hỗ trợ",
  },
];

const STATS = [
  { value: "10+", label: "Năm kinh nghiệm", icon: Award },
  { value: "500K+", label: "Khách hàng", icon: Sparkles },
  { value: "30+", label: "Cửa hàng", icon: Truck },
  { value: "98%", label: "Hài lòng", icon: ShieldCheck },
];

export function WhyUsSection() {
  return (
    <section
      className="py-12 md:py-16 bg-gradient-to-b from-muted/20 to-background"
      aria-label="Lý do chọn TechShop"
    >
      <Container>
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-[0.12em] mb-3">
            <Award className="h-3 w-3" />
            Tại sao chọn TechShop
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-foreground tracking-tight">
            6 lý do bạn nên chọn <span className="text-primary">chúng tôi</span>
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-xl mx-auto">
            Không chỉ bán sản phẩm — chúng tôi xây dựng trải nghiệm mua sắm đáng
            tin cậy cho hàng triệu khách hàng.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-12">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group relative rounded-2xl bg-card border border-border/60 hover:border-primary/40 p-5 md:p-6 transition-all hover:shadow-lg"
              >
                {/* Hover gradient overlay */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-[0.04] transition-opacity`}
                />

                <div className="relative flex items-start gap-4">
                  <div
                    className={`shrink-0 h-12 w-12 rounded-xl ${reason.bg} inline-flex items-center justify-center group-hover:scale-105 transition-transform`}
                  >
                    <Icon className={`h-6 w-6 ${reason.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1.5">
                      <h3 className="text-base font-black text-foreground tracking-tight">
                        {reason.title}
                      </h3>
                      <span
                        className={`text-sm font-black ${reason.iconColor} tabular-nums`}
                      >
                        {reason.stat}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-zinc-900 text-white p-6 md:p-8 relative overflow-hidden"
        >
          {/* Decorative shapes */}
          <div
            className="absolute -top-20 -right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-20 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <Icon className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl md:text-4xl font-black tabular-nums tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-xs text-white/60 mt-1 uppercase tracking-wider font-semibold">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}