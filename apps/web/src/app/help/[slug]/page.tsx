"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ChevronRight,
  ArrowLeft,
  Calendar,
  ThumbsUp,
  ThumbsDown,
  HelpCircle,
  Phone,
  Mail,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { getArticleBySlug, HELP_ARTICLES } from "@/data/help";
import { cn } from "@/utils";

export default function HelpArticlePage() {
  const params = useParams();
  const slug = params?.slug as string;
  const article = getArticleBySlug(slug);
  const [vote, setVote] = React.useState<"up" | "down" | null>(null);

  if (!article) {
    return (
      <Container className="py-20 text-center">
        <p className="text-base font-bold text-zinc-900">Bài viết không tồn tại</p>
        <Link
          href="/help"
          className="inline-flex items-center gap-1 text-sm font-bold text-primary mt-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại trợ giúp
        </Link>
      </Container>
    );
  }

  const related = HELP_ARTICLES.filter(
    (a) => a.category === article.category && a.id !== article.id
  ).slice(0, 4);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-zinc-500 mb-5">
          <Link href="/" className="hover:text-primary">
            Trang chủ
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/help" className="hover:text-primary">
            Trợ giúp
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-zinc-700 font-bold truncate">{article.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 max-w-5xl mx-auto">
          {/* Main */}
          <article className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-white border border-zinc-100 p-6 md:p-8"
            >
              <h1 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight leading-tight">
                {article.title}
              </h1>
              <p className="text-sm text-zinc-600 mt-3">{article.summary}</p>
              <div className="flex items-center gap-2 mt-4 text-[11px] text-zinc-500">
                <Calendar className="h-3 w-3" />
                Cập nhật:{" "}
                {new Date(article.updatedAt).toLocaleDateString("vi-VN")}
              </div>

              <div className="mt-6 prose prose-zinc max-w-none">
                {article.content.split("\n\n").map((para, i) => {
                  if (para.startsWith("**") && para.endsWith("**")) {
                    return (
                      <h2
                        key={i}
                        className="text-base md:text-lg font-black text-zinc-900 mt-6 mb-3"
                      >
                        {para.replace(/\*\*/g, "")}
                      </h2>
                    );
                  }
                  if (para.match(/^\d+\./m)) {
                    const items = para.split("\n").filter(Boolean);
                    return (
                      <ol key={i} className="space-y-2 my-3 pl-5 list-decimal">
                        {items.map((item, j) => {
                          const clean = item.replace(/^\d+\.\s*/, "").replace(/\*\*/g, "");
                          return (
                            <li
                              key={j}
                              className="text-sm text-zinc-700 leading-relaxed"
                              dangerouslySetInnerHTML={{ __html: boldify(clean) }}
                            />
                          );
                        })}
                      </ol>
                    );
                  }
                  return (
                    <p
                      key={i}
                      className="text-sm md:text-[15px] text-zinc-700 leading-relaxed mb-3"
                      dangerouslySetInnerHTML={{ __html: boldify(para) }}
                    />
                  );
                })}
              </div>

              {/* Feedback */}
              <div className="mt-8 pt-6 border-t border-zinc-200">
                <p className="text-sm font-black text-zinc-900 mb-3">
                  Bài viết này có hữu ích?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setVote("up")}
                    className={cn(
                      "inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-bold transition-colors",
                      vote === "up"
                        ? "bg-emerald-500 text-white"
                        : "bg-zinc-100 text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700"
                    )}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    Có ích
                  </button>
                  <button
                    onClick={() => setVote("down")}
                    className={cn(
                      "inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-bold transition-colors",
                      vote === "down"
                        ? "bg-rose-500 text-white"
                        : "bg-zinc-100 text-zinc-700 hover:bg-rose-50 hover:text-rose-700"
                    )}
                  >
                    <ThumbsDown className="h-3.5 w-3.5" />
                    Chưa rõ
                  </button>
                  {vote && (
                    <motion.span
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-xs text-zinc-500"
                    >
                      Cảm ơn bạn đã phản hồi!
                    </motion.span>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Related */}
            {related.length > 0 && (
              <div className="mt-6 rounded-2xl bg-white border border-zinc-100 p-5">
                <h3 className="text-sm font-black uppercase tracking-wider text-zinc-500 mb-3">
                  Bài viết liên quan
                </h3>
                <div className="space-y-1.5">
                  {related.map((a) => (
                    <Link
                      key={a.id}
                      href={`/help/${a.slug}`}
                      className="group flex items-center gap-2 p-2.5 rounded-lg hover:bg-zinc-50 transition-colors"
                    >
                      <ChevronRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-primary" />
                      <span className="text-sm text-zinc-700 group-hover:text-primary font-semibold">
                        {a.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 text-white p-5">
              <HelpCircle className="h-6 w-6 text-primary mb-3" />
              <h3 className="text-base font-black mb-1">Vẫn cần hỗ trợ?</h3>
              <p className="text-xs text-zinc-300 mb-4">
                Liên hệ với chúng tôi qua các kênh sau
              </p>
              <div className="space-y-2">
                <a
                  href="tel:18006868"
                  className="flex items-center gap-2 text-xs font-bold hover:text-primary transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  1800 6868
                </a>
                <a
                  href="mailto:support@techshop.vn"
                  className="flex items-center gap-2 text-xs font-bold hover:text-primary transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  support@techshop.vn
                </a>
              </div>
              <Button asChild className="w-full rounded-xl mt-4">
                <Link href="/contact">Liên hệ ngay</Link>
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

function boldify(text: string) {
  return text.replace(
    /\*\*(.+?)\*\*/g,
    '<strong class="font-bold text-zinc-900">$1</strong>'
  );
}