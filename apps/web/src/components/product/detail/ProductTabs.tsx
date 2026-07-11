"use client";

import * as React from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ThumbsUp,
  CheckCircle2,
  MessageCircle,
  Plus,
  Minus,
  Camera,
  Wifi,
  Bluetooth,
  Cpu,
  Battery,
  Smartphone,
  Package,
  ChevronDown,
  Award,
  ShieldCheck,
} from "lucide-react";
import { Rating, Skeleton, EmptyState } from "@/components/shared";
import { formatDate, cn } from "@/utils";
import type { Product } from "@/types";
import type { ProductFAQ } from "@/types/product";
import type { Review } from "@/types";

interface ProductTabsProps {
  product: Product;
  reviews?: Review[];
  faqs?: ProductFAQ[];
  accessories?: Product[];
  isLoadingReviews?: boolean;
  isLoadingFAQs?: boolean;
}

const TAB_DEFS = [
  { id: "description", label: "Mô tả sản phẩm" },
  { id: "specs", label: "Thông số kỹ thuật" },
  { id: "reviews", label: "Đánh giá" },
  { id: "faq", label: "Hỏi đáp" },
  { id: "accessories", label: "Phụ kiện" },
] as const;

type TabId = (typeof TAB_DEFS)[number]["id"];

const RATING_BREAKDOWN = [
  { star: 5, percent: 78 },
  { star: 4, percent: 15 },
  { star: 3, percent: 4 },
  { star: 2, percent: 2 },
  { star: 1, percent: 1 },
];

const SPEC_ICONS: Record<string, React.ElementType> = {
  "Màn hình": Camera,
  "Chip": Cpu,
  "RAM": Package,
  "ROM": Package,
  "Bộ nhớ": Package,
  "Pin": Battery,
  "Camera": Camera,
  "Sạc": Battery,
  "Kháng nước": Smartphone,
  "WiFi": Wifi,
  "Bluetooth": Bluetooth,
  "CPU": Cpu,
  "GPU": Cpu,
  "Video": Camera,
  "Cảm biến": Camera,
};

const SAMPLE_REVIEWS: Review[] = [
  {
    id: "r1",
    productId: "1",
    user: { id: "u1", email: "a@a.com", name: "Minh Hoàng", role: "user", createdAt: "" },
    rating: 5,
    comment:
      "Dùng được 3 tuần. Pin thực tế đạt ~7 tiếng on-screen, đủ cho 1 ngày làm việc. Camera chụp đêm cải thiện rõ so với bản cũ.",
    createdAt: "2026-05-12T00:00:00Z",
    helpful: 24,
  },
  {
    id: "r2",
    productId: "1",
    user: { id: "u2", email: "b@b.com", name: "Phương Trinh", role: "user", createdAt: "" },
    rating: 4,
    comment:
      "Máy ok, chỉ tiếc là giá hơi cao. Đợi thêm 1 tháng sale chắc mua được rẻ hơn 2-3 triệu.",
    createdAt: "2026-05-08T00:00:00Z",
    helpful: 12,
  },
  {
    id: "r3",
    productId: "1",
    user: { id: "u3", email: "c@c.com", name: "Đức Anh", role: "user", createdAt: "" },
    rating: 5,
    comment:
      "Chuyển từ Android sang, mất 2 ngày để quen. Giờ thì không muốn quay lại nữa. iCloud đồng bộ ảnh tiện thật.",
    createdAt: "2026-05-02T00:00:00Z",
    helpful: 8,
  },
];

export function ProductTabs({
  product,
  reviews = SAMPLE_REVIEWS,
  faqs = [],
  accessories = [],
  isLoadingFAQs,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = React.useState<TabId>("description");

  return (
    <Tabs.Root value={activeTab} onValueChange={(v) => setActiveTab(v as TabId)}>
      {/* Sticky tab list */}
      <Tabs.List
        aria-label="Thông tin sản phẩm"
        className="sticky top-[72px] z-30 -mx-4 px-4 md:mx-0 md:px-0 bg-white/90 backdrop-blur-lg border-b border-zinc-100 flex items-center gap-1 overflow-x-auto scrollbar-hide"
      >
        {TAB_DEFS.map((tab) => (
          <Tabs.Trigger
            key={tab.id}
            value={tab.id}
            className={cn(
              "relative px-4 py-4 text-sm font-bold whitespace-nowrap transition-colors duration-300",
              activeTab === tab.id
                ? "text-zinc-900"
                : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.span
                layoutId="active-tab-underline"
                className="absolute bottom-0 left-3 right-3 h-[3px] rounded-full bg-gradient-to-r from-primary/60 via-primary to-primary/60"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {/* Tab content */}
      <div className="pt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Tabs.Content value="description">
              <DescriptionTab product={product} />
            </Tabs.Content>
            <Tabs.Content value="specs">
              <SpecsTab product={product} />
            </Tabs.Content>
            <Tabs.Content value="reviews">
              <ReviewsTab
                rating={product.rating}
                totalReviews={product.reviewCount}
                reviews={reviews}
              />
            </Tabs.Content>
            <Tabs.Content value="faq">
              <FAQTab faqs={faqs} isLoading={isLoadingFAQs} />
            </Tabs.Content>
            <Tabs.Content value="accessories">
              <AccessoriesTab accessories={accessories} />
            </Tabs.Content>
          </motion.div>
        </AnimatePresence>
      </div>
    </Tabs.Root>
  );
}

function DescriptionTab({ product }: { product: Product }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <SectionHeader title="Mô tả chi tiết" subtitle="Về sản phẩm" />
        <p className="text-zinc-700 leading-relaxed mb-4">{product.description}</p>
        <p className="text-zinc-700 leading-relaxed mb-6">
          Sản phẩm được nhập chính hãng, có đầy đủ tem mác và giấy tờ từ nhà sản xuất.
          Nếu phát hiện hàng giả, TechShop bồi thường gấp đôi giá trị đơn hàng.
        </p>

        <ul className="space-y-3">
          {[
            "Thiết kế nguyên khối, hoàn thiện tinh xảo",
            "Hiệu năng đủ dùng cho công việc và giải trí",
            "Pin dùng cả ngày, sạc nhanh 30W đi kèm",
            "Bảo hành chính hãng 12 tháng tại các trung tâm trên toàn quốc",
          ].map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 p-3 rounded-xl bg-zinc-50/70 hover:bg-zinc-50 ring-1 ring-transparent hover:ring-zinc-200/60 transition-all"
            >
              <div className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary shrink-0 mt-0.5">
                <CheckCircle2 className="h-3.5 w-3.5" />
              </div>
              <span className="text-sm text-zinc-700 leading-relaxed">{item}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <aside className="space-y-3">
        <SectionHeader title="Điểm nổi bật" small />
        {[
          { icon: Cpu, label: "Chip xử lý mạnh mẽ" },
          { icon: Camera, label: "Camera chất lượng cao" },
          { icon: Battery, label: "Pin dung lượng lớn" },
          { icon: Smartphone, label: "Thiết kế nguyên khối" },
        ].map(({ icon: Icon, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ x: -2 }}
            className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-zinc-100 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all group"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-primary group-hover:scale-110 transition-transform">
              <Icon className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold text-zinc-900">{label}</span>
          </motion.div>
        ))}
      </aside>
    </div>
  );
}

function SpecsTab({ product }: { product: Product }) {
  return (
    <div className="max-w-4xl">
      <SectionHeader title="Thông số kỹ thuật" subtitle="Chi tiết cấu hình" />
      <div className="rounded-3xl border border-zinc-100 overflow-hidden bg-white shadow-sm">
        {product.specs.map((spec, i) => {
          const Icon = SPEC_ICONS[spec.label] ?? Package;
          return (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className={cn(
                "grid grid-cols-[44px_140px_1fr] md:grid-cols-[44px_180px_1fr] items-center gap-4 px-5 py-4 transition-colors hover:bg-primary/3 group",
                i !== product.specs.length - 1 && "border-b border-zinc-100"
              )}
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-50 group-hover:bg-primary/10 transition-colors">
                <Icon className="h-4 w-4 text-zinc-400 group-hover:text-primary transition-colors" />
              </div>
              <span className="text-sm text-zinc-500 font-medium">{spec.label}</span>
              <span className="text-sm font-bold text-zinc-900 tabular-nums">
                {spec.value}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Trust mini row under specs */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: ShieldCheck, label: "Bảo hành 12 tháng" },
          { icon: Award, label: "Chính hãng 100%" },
          { icon: Package, label: "Đổi trả 7 ngày" },
          { icon: Smartphone, label: "Hỗ trợ 24/7" },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2 p-3 rounded-xl bg-zinc-50/60 ring-1 ring-zinc-100"
          >
            <Icon className="h-4 w-4 text-primary shrink-0" />
            <span className="text-xs font-semibold text-zinc-700">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewsTab({
  rating,
  totalReviews,
  reviews,
}: {
  rating: number;
  totalReviews: number;
  reviews: Review[];
  isLoading?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
      {/* Summary */}
      <div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/15 p-6 text-center"
        >
          <div
            className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="text-5xl font-black text-zinc-900 tabular-nums tracking-tight">
              {rating.toFixed(1)}
            </div>
            <div className="flex items-center justify-center gap-0.5 my-2">
              <Rating value={rating} size="sm" />
            </div>
            <div className="text-xs text-zinc-500 tabular-nums font-medium">
              {totalReviews.toLocaleString("vi-VN")} đánh giá
            </div>
          </div>
        </motion.div>

        <div className="mt-4 space-y-2">
          {RATING_BREAKDOWN.map((r, i) => (
            <motion.div
              key={r.star}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2.5 text-xs"
            >
              <span className="w-4 text-zinc-500 font-bold tabular-nums">
                {r.star}
              </span>
              <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
              <div className="flex-1 h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${r.percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary/70 to-primary"
                />
              </div>
              <span className="w-10 text-right text-zinc-500 tabular-nums font-medium">
                {r.percent}%
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Review list */}
      <div className="lg:col-span-2 space-y-4">
        {reviews.length === 0 ? (
          <EmptyState
            icon={<MessageCircle className="h-8 w-8" />}
            title="Chưa có đánh giá"
            description="Hãy là người đầu tiên đánh giá sản phẩm này"
          />
        ) : (
          reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-zinc-100 p-5 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground font-black flex items-center justify-center shrink-0 shadow-md shadow-primary/20">
                  {review.user.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-zinc-900">
                      {review.user.name}
                    </span>
                    <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded-full ring-1 ring-primary/20">
                      ✓ Đã mua hàng
                    </span>
                    <span className="text-xs text-zinc-500 ml-auto">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <Rating value={review.rating} size="sm" />
                  </div>
                  <p className="text-sm text-zinc-700 leading-relaxed mt-2.5">
                    {review.comment}
                  </p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-primary mt-3 transition-colors"
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    Hữu ích ({review.helpful})
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

function FAQTab({
  faqs,
  isLoading,
}: {
  faqs: ProductFAQ[];
  isLoading?: boolean;
}) {
  const [openId, setOpenId] = React.useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="space-y-3 max-w-3xl">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} variant="rectangle" className="h-16" />
        ))}
      </div>
    );
  }

  if (faqs.length === 0) {
    return (
      <EmptyState
        icon={<MessageCircle className="h-8 w-8" />}
        title="Chưa có hỏi đáp"
        description="Hãy đặt câu hỏi để được hỗ trợ"
      />
    );
  }

  return (
    <div className="max-w-3xl space-y-2.5">
      {faqs.map((faq, i) => {
        const isOpen = openId === faq.id;
        return (
          <motion.div
            key={faq.id}
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className={cn(
              "rounded-2xl border overflow-hidden transition-all",
              isOpen
                ? "border-primary/40 shadow-md shadow-primary/5 bg-primary/3"
                : "border-zinc-100 hover:border-zinc-200"
            )}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full flex items-center justify-between gap-3 p-5 text-left"
            >
              <span className="font-bold text-sm text-zinc-900">{faq.question}</span>
              <motion.div
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors",
                  isOpen
                    ? "bg-primary text-primary-foreground"
                    : "bg-zinc-100 text-zinc-500"
                )}
              >
                <Plus className="h-3.5 w-3.5" />
              </motion.div>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 text-sm text-zinc-700 leading-relaxed border-t border-zinc-100 pt-4">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

function AccessoriesTab({ accessories }: { accessories: Product[] }) {
  if (accessories.length === 0) {
    return (
      <EmptyState
        icon={<Package className="h-8 w-8" />}
        title="Chưa có phụ kiện"
        description="Sẽ sớm cập nhật"
      />
    );
  }
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {accessories.map((p, i) => (
        <motion.a
          key={p.id}
          href={`/products/${p.slug}`}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04 }}
          whileHover={{ y: -4 }}
          className="group rounded-2xl border border-zinc-100 p-3 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all bg-white"
        >
          <div className="aspect-square relative rounded-xl overflow-hidden bg-gradient-to-br from-zinc-50 to-white mb-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.images[0]}
              alt={p.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="text-xs font-bold text-zinc-900 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
            {p.name}
          </div>
          <div className="text-sm font-black text-primary mt-1 tabular-nums">
            {new Intl.NumberFormat("vi-VN").format(p.price)}đ
          </div>
        </motion.a>
      ))}
    </div>
  );
}

/* ── Section header — small label + title pattern */
function SectionHeader({
  title,
  subtitle,
  small,
}: {
  title: string;
  subtitle?: string;
  small?: boolean;
}) {
  return (
    <div className={cn("mb-5", small && "mb-3")}>
      {subtitle && !small && (
        <span className="text-xs font-black uppercase tracking-[0.12em] text-primary">
          {subtitle}
        </span>
      )}
      <h3
        className={cn(
          "font-black text-zinc-900 tracking-tight",
          small ? "text-base" : "text-xl md:text-2xl mt-1"
        )}
      >
        {title}
      </h3>
    </div>
  );
}