"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Send, Mail, Sparkles, Gift, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PERKS = [
  {
    icon: Gift,
    title: "Voucher 200K cho đơn đầu tiên",
    description: "Áp dụng tự động khi đăng ký tài khoản thành viên.",
    href: "/help/voucher",
  },
  {
    icon: Zap,
    title: "Vào flash sale sớm 24h",
    description: "Nhận email trước khi deal mở bán cho mọi người.",
    href: "/flash-sale",
    featured: true,
  },
  {
    icon: Sparkles,
    title: "Mã giảm giá riêng",
    description: "Mã giảm giá theo danh mục bạn quan tâm, mỗi tuần.",
    href: "/help/promo-codes",
  },
];

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    setIsSubmitted(true);
    setEmail("");
  };

  const [featuredPerk, ...restPerks] = PERKS;

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-background to-muted/20" aria-label="Đăng ký nhận tin">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch"
        >
          {/* Left: Form — 2 cols */}
          <div className="relative rounded-3xl overflow-hidden bg-primary p-8 md:p-10 shadow-xl shadow-primary/15 lg:col-span-3">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary to-primary/85" aria-hidden="true" />
            <div className="absolute inset-0 opacity-30" aria-hidden="true">
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary-foreground/20 rounded-full blur-3xl animate-float" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary-foreground/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
            </div>
            <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <pattern id="newsletter-grid-2" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#newsletter-grid-2)" />
            </svg>

            <div className="relative z-10 text-primary-foreground">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-foreground/20 backdrop-blur-sm border border-primary-foreground/30 text-xs font-bold mb-4 uppercase tracking-wider">
                <Sparkles className="h-3 w-3 text-yellow-300" aria-hidden="true" />
                Chỉ dành cho thành viên
              </div>

              <h2 className="text-2xl md:text-4xl font-black mb-3 leading-[1.05] tracking-tight max-w-md">
                Nhận ngay <span className="text-yellow-300">200K</span> voucher cho đơn đầu tiên
              </h2>
              <p className="text-sm md:text-base text-primary-foreground/85 mb-6 leading-relaxed max-w-md">
                Đăng ký email để nhận deal hot mỗi ngày và flash sale sớm hơn 24 giờ.
              </p>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md">
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-foreground/60" aria-hidden="true" />
                    <input
                      type="email"
                      placeholder="Email của bạn..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full h-12 pl-11 pr-4 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm border border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/60 text-sm focus:outline-none focus:bg-primary-foreground/30 focus:border-primary-foreground/50 transition-colors"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 px-6 font-bold bg-primary-foreground text-primary hover:bg-primary-foreground/95 shadow-xl border-0"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                        Đang gửi
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Đăng ký
                      </span>
                    )}
                  </Button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-primary-foreground/15 border border-primary-foreground/30 max-w-md"
                >
                  <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold">Đăng ký thành công</p>
                    <p className="text-xs text-primary-foreground/80">Voucher 200K đã được gửi tới email của bạn</p>
                  </div>
                </motion.div>
              )}

              <p className="mt-3 text-[11px] text-primary-foreground/60">
                Bằng việc đăng ký, bạn đồng ý với{" "}
                <Link href="/privacy" className="underline hover:text-primary-foreground">chính sách bảo mật</Link>
              </p>
            </div>
          </div>

          {/* Right: Perks — 2 cols asymmetric */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
                  Quyền lợi
                </span>
                <h3 className="text-xl md:text-2xl font-black text-foreground tracking-tight">
                  Trở thành <span className="text-primary">thành viên</span>
                </h3>
              </div>
              <Link
                href="/help/membership"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-primary hover:gap-1.5 transition-all"
              >
                Tất cả quyền lợi <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Featured perk — lớn hơn */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              <Link
                href={featuredPerk.href}
                className="group flex items-start gap-4 p-5 rounded-2xl bg-card border border-primary/20 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <featuredPerk.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-black text-foreground text-base tracking-tight leading-tight">
                    {featuredPerk.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-snug mt-1">
                    {featuredPerk.description}
                  </p>
                  <span className="inline-flex items-center gap-0.5 text-xs font-bold text-primary mt-2 group-hover:gap-1 transition-all">
                    Khám phá →
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Smaller perks — stacked */}
            <div className="space-y-2">
              {restPerks.map((perk, i) => {
                const Icon = perk.icon;
                return (
                  <motion.div
                    key={perk.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: (i + 1) * 0.1 }}
                  >
                    <Link
                      href={perk.href}
                      className="group flex items-center gap-3 p-3 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-sm transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-sm text-foreground leading-tight">
                          {perk.title}
                        </h4>
                        <p className="text-[11px] text-muted-foreground leading-tight mt-0.5 line-clamp-2">
                          {perk.description}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
