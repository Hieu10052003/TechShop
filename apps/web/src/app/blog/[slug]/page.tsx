"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Tag,
  Share2,
  Link as LinkIcon,
  ChevronRight,
  User,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { getBlogBySlug, getRelatedPosts, BLOG_POSTS } from "@/data/blog";
import { BlogPostJsonLd, BreadcrumbJsonLd } from "@/components/shared/JsonLd";
import { cn } from "@/utils";

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const post = getBlogBySlug(slug);
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  if (!post) {
    return (
      <Container className="py-20 text-center">
        <p className="text-base font-bold text-zinc-900">Bài viết không tồn tại</p>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm font-bold text-primary mt-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại blog
        </Link>
      </Container>
    );
  }

  const related = getRelatedPosts(slug, 3);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <BlogPostJsonLd
        post={{
          title: post.title,
          description: post.excerpt,
          image: post.image,
          publishedAt: post.publishedAt,
          author: post.author,
          slug: post.slug,
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Trang chủ", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: post.category, href: `/blog?category=${post.category}` },
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
      />
      {/* Header */}
      <section className="bg-white border-b border-zinc-100">
        <Container className="py-6 md:py-8">
          <nav className="flex items-center gap-1.5 text-xs text-zinc-500 mb-4">
            <Link href="/" className="hover:text-primary">
              Trang chủ
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/blog" className="hover:text-primary">
              Blog
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-zinc-700 font-bold truncate">{post.category}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-wider mb-3">
              {post.category}
            </span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-zinc-900 leading-tight tracking-tight">
              {post.title}
            </h1>
            <p className="text-base text-zinc-600 mt-3 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-5">
              <div className="flex items-center gap-2.5">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  width={40}
                  height={40}
                  className="rounded-full"
                  unoptimized
                />
                <div>
                  <p className="text-sm font-bold text-zinc-900">
                    {post.author.name}
                  </p>
                  <p className="text-[11px] text-zinc-500">{post.author.role}</p>
                </div>
              </div>
              <span className="w-px h-8 bg-zinc-200" />
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-600">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(post.publishedAt).toLocaleDateString("vi-VN", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                })}
              </span>
              <span className="w-px h-8 bg-zinc-200" />
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-600">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime} phút đọc
              </span>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 max-w-5xl mx-auto">
          {/* Main content */}
          <article className="min-w-0">
            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8"
            >
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="object-cover"
                unoptimized
              />
            </motion.div>

            {/* Content */}
            <div className="prose prose-zinc max-w-none">
              {post.content.split("\n\n").map((para, i) => {
                if (para.startsWith("**") && para.endsWith("**")) {
                  return (
                    <h2
                      key={i}
                      className="text-xl md:text-2xl font-black text-zinc-900 mt-8 mb-4 tracking-tight"
                    >
                      {para.replace(/\*\*/g, "")}
                    </h2>
                  );
                }
                if (para.match(/^\d+\./m) || para.startsWith("- ")) {
                  const items = para.split("\n").filter(Boolean);
                  return (
                    <ul
                      key={i}
                      className="space-y-2 my-4 pl-1"
                    >
                      {items.map((item, j) => {
                        const clean = item.replace(/^[\d\.\-]\s*/, "").replace(/\*\*/g, "");
                        return (
                          <li
                            key={j}
                            className="flex gap-2 text-[15px] text-zinc-700 leading-relaxed"
                          >
                            <span className="text-primary font-bold mt-1.5 shrink-0 w-1 h-1 rounded-full bg-primary" />
                            <span dangerouslySetInnerHTML={{ __html: boldify(clean) }} />
                          </li>
                        );
                      })}
                    </ul>
                  );
                }
                return (
                  <p
                    key={i}
                    className="text-[15px] md:text-base text-zinc-700 leading-relaxed mb-4"
                    dangerouslySetInnerHTML={{ __html: boldify(para) }}
                  />
                );
              })}
            </div>

            {/* Tags */}
            <div className="mt-10 pt-6 border-t border-zinc-200">
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="h-4 w-4 text-zinc-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Tags:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center h-7 px-3 rounded-full bg-zinc-100 text-xs font-bold text-zinc-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="mt-6 rounded-2xl bg-white border border-zinc-100 p-5">
              <p className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-3">
                Chia sẻ bài viết
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-zinc-100 hover:bg-zinc-900 hover:text-white text-xs font-bold text-zinc-700 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  Twitter
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-zinc-100 hover:bg-blue-600 hover:text-white text-xs font-bold text-zinc-700 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </a>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-zinc-100 hover:bg-primary hover:text-white text-xs font-bold text-zinc-700 transition-colors"
                >
                  <LinkIcon className="h-3.5 w-3.5" />
                  {copied ? "Đã sao chép" : "Sao chép link"}
                </button>
              </div>
            </div>

            {/* Author box */}
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-zinc-50 to-white border border-zinc-100 p-5 md:p-6">
              <div className="flex items-start gap-4">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  width={56}
                  height={56}
                  className="rounded-full shrink-0"
                  unoptimized
                />
                <div className="flex-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-primary mb-1">
                    Tác giả
                  </p>
                  <p className="text-base font-black text-zinc-900">
                    {post.author.name}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {post.author.role}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-2xl bg-white border border-zinc-100 p-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-3">
                Bài viết mới
              </h3>
              <div className="space-y-3">
                {BLOG_POSTS.slice(0, 4)
                  .filter((p) => p.id !== post.id)
                  .slice(0, 3)
                  .map((p) => (
                    <Link
                      key={p.id}
                      href={`/blog/${p.slug}`}
                      className="group block"
                    >
                      <div className="flex gap-2.5">
                        <div className="relative h-14 w-14 rounded-lg overflow-hidden shrink-0 bg-zinc-100">
                          <Image
                            src={p.image}
                            alt={p.title}
                            fill
                            sizes="56px"
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-zinc-900 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                            {p.title}
                          </p>
                          <p className="text-[10px] text-zinc-500 mt-1">
                            {p.readTime} phút
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="max-w-5xl mx-auto mt-12 pt-8 border-t border-zinc-200">
            <h2 className="text-xl md:text-2xl font-black text-zinc-900 mb-5">
              Bài viết cùng chủ đề
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  className="group block rounded-2xl bg-white border border-zinc-100 hover:border-primary/40 hover:shadow-lg transition-all overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <div className="p-3.5">
                    <h3 className="text-sm font-black text-zinc-900 line-clamp-2 group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-[11px] text-zinc-500 mt-2">
                      {p.readTime} phút đọc
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}

function boldify(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-zinc-900">$1</strong>');
}