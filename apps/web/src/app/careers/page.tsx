"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Clock,
  Users,
  Heart,
  TrendingUp,
  GraduationCap,
  Coffee,
  ArrowRight,
  Search,
  Filter,
  Building2,
  Wallet,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils";

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  level: "Fresher" | "Junior" | "Middle" | "Senior" | "Lead";
  salary: string;
  description: string;
  requirements: string[];
  posted: string;
}

const DEPARTMENTS = [
  { id: "all", label: "Tất cả" },
  { id: "tech", label: "Công nghệ" },
  { id: "marketing", label: "Marketing" },
  { id: "sales", label: "Kinh doanh" },
  { id: "design", label: "Thiết kế" },
  { id: "ops", label: "Vận hành" },
  { id: "hr", label: "Nhân sự" },
];

const JOBS: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Developer (Next.js)",
    department: "tech",
    location: "TP.HCM",
    type: "Full-time",
    level: "Senior",
    salary: "35 - 60 triệu",
    description:
      "Tham gia phát triển hệ thống e-commerce quy mô lớn sử dụng Next.js, TypeScript và Tailwind CSS.",
    requirements: [
      "3+ năm kinh nghiệm với React/Next.js",
      "Thành thạo TypeScript, Tailwind CSS",
      "Hiểu biết về SSR, ISR và App Router",
      "Có kinh nghiệm với GraphQL/REST API",
    ],
    posted: "2 ngày trước",
  },
  {
    id: "2",
    title: "Backend Engineer (Node.js / Go)",
    department: "tech",
    location: "TP.HCM",
    type: "Full-time",
    level: "Middle",
    salary: "30 - 50 triệu",
    description:
      "Xây dựng và vận hành hệ thống backend cho nền tảng thương mại điện tử với 500K+ người dùng.",
    requirements: [
      "2+ năm với Node.js hoặc Go",
      "Kinh nghiệm với PostgreSQL, Redis",
      "Hiểu về microservice và message queue",
      "Có kinh nghiệm với AWS/GCP là lợi thế",
    ],
    posted: "5 ngày trước",
  },
  {
    id: "3",
    title: "Mobile Developer (React Native)",
    department: "tech",
    location: "Hà Nội / Remote",
    type: "Full-time",
    level: "Middle",
    salary: "25 - 45 triệu",
    description:
      "Phát triển ứng dụng di động TechShop cho 1 triệu+ người dùng trên iOS và Android.",
    requirements: [
      "2+ năm React Native",
      "Biết TypeScript, Redux/Zustand",
      "Đã publish app lên App Store/Play Store",
      "Hiểu về performance optimization",
    ],
    posted: "1 tuần trước",
  },
  {
    id: "4",
    title: "Performance Marketing Manager",
    department: "marketing",
    location: "TP.HCM",
    type: "Full-time",
    level: "Senior",
    salary: "30 - 50 triệu",
    description:
      "Lên kế hoạch và triển khai các chiến dịch marketing trên Google Ads, Facebook, TikTok.",
    requirements: [
      "4+ năm Performance Marketing",
      "Quản lý budget trên 1 tỷ/tháng",
      "Thành thạo Google Analytics, GTM",
      "Có kinh nghiệm trong e-commerce",
    ],
    posted: "3 ngày trước",
  },
  {
    id: "5",
    title: "Content Creator (Video)",
    department: "marketing",
    location: "TP.HCM",
    type: "Full-time",
    level: "Junior",
    salary: "12 - 20 triệu",
    description:
      "Sáng tạo nội dung video ngắn cho TikTok, Reels, YouTube Shorts về công nghệ.",
    requirements: [
      "Có kinh nghiệm quay dựng video",
      "Hiểu biết về công nghệ, gadget",
      "Sáng tạo, nắm bắt trend nhanh",
      "Có portfolio video là lợi thế",
    ],
    posted: "1 ngày trước",
  },
  {
    id: "6",
    title: "Sales Admin",
    department: "sales",
    location: "TP.HCM",
    type: "Full-time",
    level: "Fresher",
    salary: "9 - 12 triệu",
    description:
      "Hỗ trợ đội ngũ kinh doanh xử lý đơn hàng, báo giá và chăm sóc khách hàng B2B.",
    requirements: [
      "Tốt nghiệp CĐ/ĐH ngành Kinh tế",
      "Kỹ năng Excel tốt",
      "Tiếng Anh giao tiếp cơ bản",
      "Nhanh nhẹn, cẩn thận",
    ],
    posted: "4 ngày trước",
  },
  {
    id: "7",
    title: "Senior UX/UI Designer",
    department: "design",
    location: "TP.HCM / Hybrid",
    type: "Full-time",
    level: "Senior",
    salary: "30 - 50 triệu",
    description:
      "Thiết kế trải nghiệm người dùng cho website và ứng dụng di động TechShop.",
    requirements: [
      "4+ năm UX/UI Design",
      "Thành thạo Figma, Prototyping",
      "Có portfolio sản phẩm e-commerce",
      "Hiểu về design system",
    ],
    posted: "6 ngày trước",
  },
  {
    id: "8",
    title: "Warehouse Manager",
    department: "ops",
    location: "Bình Dương",
    type: "Full-time",
    level: "Middle",
    salary: "20 - 30 triệu",
    description:
      "Quản lý kho hàng 5000m2, tối ưu quy trình xuất nhập và đội ngũ 30 nhân viên.",
    requirements: [
      "3+ năm quản lý kho",
      "Biết về WMS, ERP",
      "Kỹ năng lãnh đạo đội nhóm",
      "Chịu được áp lực cao",
    ],
    posted: "1 tuần trước",
  },
  {
    id: "9",
    title: "HR Business Partner",
    department: "hr",
    location: "TP.HCM",
    type: "Full-time",
    level: "Middle",
    salary: "20 - 35 triệu",
    description:
      "Đồng hành cùng các phòng ban trong tuyển dụng, đào tạo và phát triển nhân viên.",
    requirements: [
      "3+ năm HRBP hoặc tương đương",
      "Hiểu biết luật lao động",
      "Kỹ năng giao tiếp tốt",
      "Tiếng Anh là lợi thế",
    ],
    posted: "3 ngày trước",
  },
];

const PERKS = [
  { icon: Wallet, title: "Lương thưởng hấp dẫn", description: "Cạnh tranh + review 2 lần/năm" },
  { icon: Heart, title: "Bảo hiểm sức khoẻ", description: "PVI Premium cho nhân viên" },
  { icon: GraduationCap, title: "Đào tạo & phát triển", description: "Budget 5 triệu/năm cho mỗi người" },
  { icon: Coffee, title: "Snack & cà phê miễn phí", description: "Không gian làm việc thoải mái" },
  { icon: TrendingUp, title: "Lộ trình thăng tiến", description: "Rõ ràng, cơ hội lên lead" },
  { icon: Users, title: "Team building", description: "4 lần/năm + company trip" },
];

export default function CareersPage() {
  const [search, setSearch] = React.useState("");
  const [dept, setDept] = React.useState("all");

  const filtered = React.useMemo(() => {
    return JOBS.filter((job) => {
      const matchDept = dept === "all" || job.department === dept;
      const matchSearch =
        !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.description.toLowerCase().includes(search.toLowerCase());
      return matchDept && matchSearch;
    });
  }, [search, dept]);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      {/* Hero */}
      <section className="relative bg-zinc-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl" />
        </div>
        <Container className="relative py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-bold uppercase tracking-wider mb-4">
              <Briefcase className="h-3 w-3 text-primary" />
              Tuyển dụng
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]">
              Cùng TechShop
              <br />
              <span className="bg-gradient-to-r from-primary to-pink-400 bg-clip-text text-transparent">
                xây dựng tương lai
              </span>
            </h1>
            <p className="text-base md:text-lg text-zinc-300 mt-5 leading-relaxed max-w-xl">
              Chúng tôi đang tìm kiếm những người đam mê, sáng tạo và dám thách thức.
              Tham gia đội ngũ TechShop để tạo nên những sản phẩm công nghệ thay đổi
              cuộc sống.
            </p>
            <div className="flex flex-wrap gap-6 mt-7">
              <Stat label="Vị trí đang mở" value={JOBS.length.toString()} />
              <Stat label="Đội ngũ" value="500+" />
              <Stat label="Văn phòng" value="3" />
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Perks */}
      <section className="py-10 md:py-12 bg-white border-b border-zinc-100">
        <Container>
          <h2 className="text-center text-xs font-black uppercase tracking-[0.12em] text-zinc-500 mb-6">
            Phúc lợi hấp dẫn
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {PERKS.map((perk, i) => {
              const Icon = perk.icon;
              return (
                <motion.div
                  key={perk.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="text-center p-4"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 mb-2">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm font-black text-zinc-900 leading-tight">
                    {perk.title}
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-1 leading-tight">
                    {perk.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Job list */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight">
                Vị trí đang tuyển
              </h2>
              <p className="text-sm text-zinc-500 mt-1">
                {filtered.length} vị trí đang mở · Cập nhật mới nhất
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/contact" className="hidden sm:inline-flex text-sm font-bold text-primary hover:underline">
                Liên hệ HR
              </Link>
            </div>
          </div>

          {/* Filters */}
          <div className="rounded-2xl bg-white border border-zinc-100 p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
                <input
                  type="search"
                  placeholder="Tìm vị trí, kỹ năng..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
                />
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
                {DEPARTMENTS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDept(d.id)}
                    className={cn(
                      "shrink-0 h-9 px-4 rounded-full text-xs font-bold transition-colors",
                      dept === d.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* List */}
          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white border border-zinc-100 p-12 text-center">
              <p className="text-base font-bold text-zinc-900">
                Chưa có vị trí phù hợp
              </p>
              <p className="text-sm text-zinc-500 mt-1">
                Thử thay đổi bộ lọc hoặc gửi CV của bạn về hr@techshop.vn
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ delay: Math.min(i * 0.04, 0.3) }}
                >
                  <JobCard job={job} />
                </motion.div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* CTA */}
      <section className="py-12 bg-zinc-900 text-white">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <Sparkles className="h-8 w-8 text-primary mx-auto mb-3" />
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">
              Không tìm thấy vị trí phù hợp?
            </h2>
            <p className="text-zinc-400 mt-3">
              Gửi CV của bạn về hr@techshop.vn — Chúng tôi sẽ liên hệ khi có vị trí
              phù hợp.
            </p>
            <div className="flex flex-wrap gap-2 justify-center mt-6">
              <Button asChild size="lg" className="rounded-xl font-bold">
                <a href="mailto:hr@techshop.vn">
                  Gửi CV ngay
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl font-bold bg-transparent border-white/20 text-white hover:bg-white/10"
              >
                <Link href="/about">Tìm hiểu TechShop</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-3xl font-black text-white tabular-nums">{value}</p>
      <p className="text-xs text-zinc-400 mt-1 font-semibold uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
}

function JobCard({ job }: { job: Job }) {
  return (
    <div className="group rounded-2xl bg-white border border-zinc-100 p-5 hover:border-primary/40 hover:shadow-md transition-all">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <h3 className="text-base font-black text-zinc-900 group-hover:text-primary transition-colors">
              {job.title}
            </h3>
            <span
              className={cn(
                "shrink-0 px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider",
                job.level === "Senior" || job.level === "Lead"
                  ? "bg-rose-50 text-rose-600"
                  : job.level === "Middle"
                  ? "bg-blue-50 text-blue-600"
                  : job.level === "Junior"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-zinc-100 text-zinc-600"
              )}
            >
              {job.level}
            </span>
          </div>
          <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
            {job.description}
          </p>
          <div className="flex items-center gap-3 mt-3 text-xs text-zinc-500 flex-wrap">
            <span className="inline-flex items-center gap-1">
              <Building2 className="h-3 w-3" />
              {DEPARTMENTS.find((d) => d.id === job.department)?.label}
            </span>
            <span className="w-px h-3 bg-zinc-300" />
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {job.location}
            </span>
            <span className="w-px h-3 bg-zinc-300" />
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {job.type}
            </span>
            <span className="w-px h-3 bg-zinc-300" />
            <span className="inline-flex items-center gap-1 font-bold text-emerald-600">
              <Wallet className="h-3 w-3" />
              {job.salary}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          <Button asChild className="rounded-xl font-bold">
            <a href={`mailto:hr@techshop.vn?subject=Apply: ${encodeURIComponent(job.title)}`}>
              Ứng tuyển
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </Button>
          <span className="text-[10px] text-zinc-400">{job.posted}</span>
        </div>
      </div>
    </div>
  );
}