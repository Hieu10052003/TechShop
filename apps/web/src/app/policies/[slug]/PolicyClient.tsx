"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Clock, Printer } from "lucide-react";
import { Container, Breadcrumb } from "@/components/shared";
import { POLICIES } from "@/data/policies";
import { cn } from "@/utils";

export default function PolicyDetailClient({ slug }: { slug: string }) {
  const policy = POLICIES.find((p) => p.slug === slug);

  if (!policy) {
    return (
      <Container className="py-20 text-center">
        <p className="text-2xl font-black mb-2">Không tìm thấy chính sách</p>
        <Link href="/policies" className="text-primary hover:underline">
          Quay lại danh sách
        </Link>
      </Container>
    );
  }

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 max-w-6xl mx-auto">
          {/* Sidebar nav */}
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-2xl bg-white border border-zinc-100 overflow-hidden">
              <div className="p-4 border-b border-zinc-100">
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-700">
                  Chính sách
                </h3>
              </div>
              <nav className="p-1">
                {POLICIES.map((p) => {
                  const isActive = p.slug === slug;
                  return (
                    <Link
                      key={p.slug}
                      href={`/policies/${p.slug}`}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-zinc-700 hover:bg-zinc-50"
                      )}
                    >
                      <span className="flex-1 line-clamp-1">{p.title}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <article className="rounded-2xl bg-white border border-zinc-100 p-6 md:p-8">
            <Breadcrumb
            items={[
              { label: "Chính sách", href: "/policies" },
              { label: policy.title },
            ]}
            className="mb-4"
          />

            <div className="flex items-start justify-between gap-3 mb-6 pb-6 border-b border-zinc-100">
              <div>
                <h1 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight">
                  {policy.title}
                </h1>
                <p className="text-xs text-zinc-500 mt-2 inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Cập nhật lần cuối: {policy.lastUpdated}
                </p>
              </div>
              <button
                onClick={() => window.print()}
                className="hidden md:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-zinc-200 hover:border-primary hover:text-primary text-xs font-bold transition-colors"
                aria-label="In"
              >
                <Printer className="h-3.5 w-3.5" />
                In
              </button>
            </div>

            <p className="text-base text-zinc-700 leading-relaxed mb-8 italic">
              {policy.intro}
            </p>

            <div className="space-y-6">
              {policy.sections.map((section, i) => (
                <motion.section
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <h2 className="text-lg font-black text-zinc-900 tracking-tight mb-3">
                    {section.heading}
                  </h2>
                  {Array.isArray(section.content) ? (
                    <ul className="space-y-2 text-sm text-zinc-700 leading-relaxed">
                      {section.content.map((item, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-zinc-700 leading-relaxed">
                      {section.content}
                    </p>
                  )}
                </motion.section>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-zinc-100 flex items-center justify-between gap-3">
              <p className="text-xs text-zinc-500">
                Có thắc mắc? Liên hệ CSKH 24/7
              </p>
              <Link
                href="/contact"
                className="text-sm font-bold text-primary hover:underline"
              >
                Liên hệ ngay →
              </Link>
            </div>
          </article>
        </div>
      </Container>
    </div>
  );
}