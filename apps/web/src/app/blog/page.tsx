"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/data/blog";
import { cn } from "@/utils";

export default function BlogPage() {
  const [search, setSearch] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState("Tất cả");

  const filtered = React.useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchCat =
        activeCategory === "Tất cả" || post.category === activeCategory;
      const matchSearch =
        !search ||
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  const featuredPost = BLOG_POSTS.find((p) => p.featured);
  const recentPosts = BLOG_POSTS.filter((p) => !p.featured).slice(0, 6);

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
              <Sparkles className="h-3 w-3 text-primary" />
              Blog công nghệ
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight">
              Tin tức & <span className="text-primary">Đánh giá</span>
            </h1>
            <p className="text-zinc-300 mt-3">
              Cập nhật tin tức công nghệ mới nhất, đánh giá chi tiết và hướng dẫn
              hữu ích từ đội ngũ TechShop.
            </p>
          </motion.div>
        </Container>
      </section>

      <Container className="py-8 md:py-12">
        {/* Search + categories */}
        <div className="rounded-2xl bg-white border border-zinc-100 p-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
              <input
                type="search"
                placeholder="Tìm bài viết..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
              />
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "shrink-0 h-9 px-4 rounded-full text-xs font-bold transition-colors",
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured */}
        {featuredPost && activeCategory === "Tất cả" && !search && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block rounded-2xl bg-white border border-zinc-100 overflow-hidden hover:shadow-xl transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative aspect-[16/9] lg:aspect-auto">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-extrabold uppercase tracking-wider">
                    Nổi bật
                  </div>
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <span className="inline-flex items-center gap-1 self-start px-2.5 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-wider mb-3">
                    {featuredPost.category}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-zinc-900 leading-tight group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-sm text-zinc-600 mt-3 leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-3 mt-5 text-xs text-zinc-500">
                    <div className="flex items-center gap-1.5">
                      <Image
                        src={featuredPost.author.avatar}
                        alt={featuredPost.author.name}
                        width={24}
                        height={24}
                        className="rounded-full"
                        unoptimized
                      />
                      <span className="font-bold text-zinc-700">
                        {featuredPost.author.name}
                      </span>
                    </div>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(featuredPost.publishedAt).toLocaleDateString(
                        "vi-VN"
                      )}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {featuredPost.readTime} phút
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white border border-zinc-100 p-12 text-center">
            <p className="text-base font-bold text-zinc-900">
              Không tìm thấy bài viết
            </p>
            <p className="text-sm text-zinc-500 mt-1">
              Thử từ khoá khác hoặc chọn danh mục khác
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(activeCategory === "Tất cả" && !search
              ? recentPosts
              : filtered
            ).map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}
              >
                <PostCard post={post} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Trending tags */}
        <div className="mt-12 rounded-2xl bg-white border border-zinc-100 p-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-900">
              Chủ đề hot
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {Array.from(new Set(BLOG_POSTS.flatMap((p) => p.tags))).map(
              (tag) => (
                <Link
                  key={tag}
                  href={`/blog?tag=${tag}`}
                  className="inline-flex items-center h-8 px-3.5 rounded-full bg-zinc-100 hover:bg-primary hover:text-primary-foreground text-xs font-bold text-zinc-700 transition-colors"
                >
                  #{tag}
                </Link>
              )
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

function PostCard({ post }: { post: (typeof BLOG_POSTS)[number] }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block h-full rounded-2xl bg-white border border-zinc-100 hover:border-primary/40 hover:shadow-lg transition-all overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          unoptimized
        />
        <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-zinc-900 text-[10px] font-extrabold uppercase tracking-wider">
          {post.category}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-base font-black text-zinc-900 leading-tight line-clamp-2 group-hover:text-primary transition-colors min-h-[40px]">
          {post.title}
        </h3>
        <p className="text-xs text-zinc-500 mt-2 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-2 mt-3 text-[11px] text-zinc-500">
          <Image
            src={post.author.avatar}
            alt={post.author.name}
            width={20}
            height={20}
            className="rounded-full"
            unoptimized
          />
          <span className="font-bold text-zinc-700">{post.author.name}</span>
          <span>·</span>
          <span>{post.readTime} phút</span>
        </div>
      </div>
    </Link>
  );
}