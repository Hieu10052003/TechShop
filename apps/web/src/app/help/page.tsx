"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  ChevronRight,
  ShoppingBag,
  Truck,
  CreditCard,
  RotateCcw,
  User,
  Shield,
  HelpCircle,
  Mail,
  Phone,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { HELP_CATEGORIES, HELP_ARTICLES, getArticlesByCategory } from "@/data/help";
import { cn } from "@/utils";

const ICON_MAP = {
  ShoppingBag,
  Truck,
  CreditCard,
  RotateCcw,
  User,
  Shield,
};

export default function HelpPage() {
  const [search, setSearch] = React.useState("");

  const filteredArticles = React.useMemo(() => {
    if (!search) return [];
    const q = search.toLowerCase();
    return HELP_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-zinc-900 to-zinc-800 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        </div>
        <Container className="relative py-12 md:py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-bold uppercase tracking-[0.12em] mb-3">
              <HelpCircle className="h-3 w-3 text-primary" />
              Trung tâm hỗ trợ
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight">
              Chúng tôi có thể <span className="text-primary">giúp gì?</span>
            </h1>
            <p className="text-zinc-300 mt-3">
              Tìm câu trả lời nhanh chóng hoặc liên hệ đội ngũ hỗ trợ 24/7
            </p>

            {/* Search */}
            <div className="relative mt-6 max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400 pointer-events-none" />
              <input
                type="search"
                placeholder="Tìm kiếm câu hỏi, ví dụ: 'cách đặt hàng'..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-zinc-400 focus:bg-white/20 focus:border-primary/40 focus:outline-none text-sm"
              />
            </div>
          </motion.div>
        </Container>
      </section>

      <Container className="py-8 md:py-12">
        {/* Search results */}
        {search && (
          <div className="mb-8">
            <p className="text-sm text-zinc-500 mb-3">
              {filteredArticles.length} kết quả cho "{search}"
            </p>
            {filteredArticles.length === 0 ? (
              <div className="rounded-2xl bg-white border border-zinc-100 p-8 text-center">
                <p className="text-base font-bold text-zinc-900">
                  Không tìm thấy kết quả
                </p>
                <p className="text-sm text-zinc-500 mt-1">
                  Thử từ khoá khác hoặc liên hệ trực tiếp với chúng tôi
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredArticles.map((article, i) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      href={`/help/${article.slug}`}
                      className="group flex items-center gap-3 p-4 rounded-2xl bg-white border border-zinc-100 hover:border-primary/40 hover:shadow-sm transition-all"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-zinc-900 group-hover:text-primary transition-colors">
                          {article.title}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">
                          {article.summary}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-primary" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Categories */}
        {!search && (
          <>
            <h2 className="text-xl md:text-2xl font-black text-zinc-900 tracking-tight mb-5">
              Khám phá theo danh mục
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
              {HELP_CATEGORIES.map((cat, i) => {
                const Icon = ICON_MAP[cat.icon];
                const articles = getArticlesByCategory(cat.id);
                return (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ delay: Math.min(i * 0.05, 0.3) }}
                  >
                    <Link
                      href={`/help?category=${cat.id}`}
                      className="group block h-full rounded-2xl bg-white border border-zinc-100 hover:border-primary/40 hover:shadow-md transition-all p-5"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="shrink-0 h-11 w-11 rounded-xl bg-primary/10 inline-flex items-center justify-center group-hover:scale-105 transition-transform">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-black text-zinc-900 group-hover:text-primary transition-colors">
                            {cat.title}
                          </h3>
                          <p className="text-xs text-zinc-500 mt-0.5">
                            {cat.description}
                          </p>
                        </div>
                      </div>
                      <ul className="space-y-1.5">
                        {articles.slice(0, 3).map((a) => (
                          <li
                            key={a.id}
                            className="flex items-center gap-1.5 text-xs text-zinc-600 group-hover:text-zinc-900"
                          >
                            <ChevronRight className="h-3 w-3 text-zinc-400" />
                            <span className="truncate">{a.title}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                        <span className="text-zinc-500">
                          {articles.length} bài viết
                        </span>
                        <span className="font-bold text-primary inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
                          Xem thêm <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Contact */}
            <div className="rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 text-white p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
                <div>
                  <h2 className="text-xl md:text-2xl font-black tracking-tight">
                    Vẫn cần hỗ trợ?
                  </h2>
                  <p className="text-zinc-300 mt-2 text-sm">
                    Đội ngũ CSKH của TechShop luôn sẵn sàng hỗ trợ bạn 24/7
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href="tel:18006868"
                    className="group flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/40 transition-all"
                  >
                    <Phone className="h-5 w-5 text-primary" />
                    <span className="text-xs font-bold">Gọi điện</span>
                  </a>
                  <a
                    href="mailto:support@techshop.vn"
                    className="group flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/40 transition-all"
                  >
                    <Mail className="h-5 w-5 text-primary" />
                    <span className="text-xs font-bold">Email</span>
                  </a>
                  <a
                    href="/contact"
                    className="group flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/40 transition-all"
                  >
                    <MessageCircle className="h-5 w-5 text-primary" />
                    <span className="text-xs font-bold">Chat</span>
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </Container>
    </div>
  );
}