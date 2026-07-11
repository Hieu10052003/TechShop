"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  Users,
  Package,
  Heart,
  Target,
  Eye,
  Sparkles,
  ArrowRight,
  Shield,
  Truck,
  Headphones,
  RefreshCcw,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";

const STATS = [
  { value: "10+", label: "Năm kinh nghiệm", icon: Award },
  { value: "500K+", label: "Khách hàng", icon: Users },
  { value: "50K+", label: "Sản phẩm", icon: Package },
  { value: "98%", label: "Hài lòng", icon: Heart },
];

const VALUES = [
  {
    icon: Shield,
    title: "Chính hãng 100%",
    description: "Cam kết tất cả sản phẩm đều chính hãng, có hoá đơn và bảo hành từ nhà sản xuất.",
  },
  {
    icon: Truck,
    title: "Giao hàng nhanh",
    description: "Giao hàng trong 2h nội thành và 24-48h toàn quốc. Miễn phí ship cho đơn từ 500K.",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ 24/7",
    description: "Đội ngũ CSKH chuyên nghiệp sẵn sàng hỗ trợ bạn mọi lúc qua hotline, chat và email.",
  },
  {
    icon: RefreshCcw,
    title: "Đổi trả dễ dàng",
    description: "Đổi trả miễn phí trong 30 ngày. Hoàn tiền 100% nếu sản phẩm không đúng mô tả.",
  },
];

const TIMELINE = [
  { year: "2014", title: "Thành lập", description: "TechShop ra đời với cửa hàng đầu tiên tại TP.HCM" },
  { year: "2017", title: "Mở rộng online", description: "Ra mắt website thương mại điện tử, phục vụ toàn quốc" },
  { year: "2020", title: "Vượt mốc 100K khách", description: "Cột mốc 100.000 khách hàng trung thành" },
  { year: "2024", title: "Hệ thống 30+ cửa hàng", description: "Mở rộng chuỗi cửa hàng trên toàn quốc với 30+ chi nhánh" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-zinc-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80"
            alt="TechShop"
            fill
            className="object-cover opacity-40"
            unoptimized
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-zinc-900/80 to-zinc-900" />
        </div>

        <Container className="relative py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="h-3 w-3 text-primary" />
              Về chúng tôi
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]">
              Điểm đến công nghệ
              <br />
              <span className="bg-gradient-to-r from-primary to-pink-400 bg-clip-text text-transparent">
                hàng đầu Việt Nam
              </span>
            </h1>
            <p className="text-base md:text-lg text-zinc-300 mt-5 leading-relaxed max-w-xl">
              TechShop là hệ thống bán lẻ công nghệ uy tín với hơn 10 năm kinh nghiệm,
              mang đến cho khách hàng những sản phẩm chính hãng với dịch vụ tốt nhất.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Button asChild size="lg" className="rounded-xl font-bold">
                <Link href="/products">
                  Khám phá sản phẩm
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl font-bold bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Link href="/contact">Liên hệ</Link>
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-10 md:py-12 bg-white border-b border-zinc-100">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 mb-3">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-3xl md:text-4xl font-black text-zinc-900 tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs text-zinc-500 mt-1 font-semibold uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Mission */}
      <section className="py-12 md:py-16 bg-background">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                <Target className="h-3 w-3" />
                Sứ mệnh
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
                Công nghệ tốt nhất cho mọi người
              </h2>
              <p className="text-zinc-600 mt-4 leading-relaxed">
                Chúng tôi tin rằng công nghệ chất lượng cao không nên là đặc quyền
                của một nhóm nhỏ. Sứ mệnh của TechShop là demokratize (dân chủ hoá)
                công nghệ, mang đến những sản phẩm tốt nhất với giá cả hợp lý cho
                tất cả mọi người Việt Nam.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                <Eye className="h-3 w-3" />
                Tầm nhìn
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
                Trở thành Apple Store của Việt Nam
              </h2>
              <p className="text-zinc-600 mt-4 leading-relaxed">
                Đến năm 2030, TechShop sẽ là hệ thống bán lẻ công nghệ số 1 Việt Nam,
                với 100+ cửa hàng trên toàn quốc, nền tảng e-commerce hàng đầu, và
                dịch vụ chăm sóc khách hàng đạt chuẩn quốc tế.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-12 md:py-16 bg-zinc-50">
        <Container>
          <div className="text-center mb-10">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-primary mb-2">
              Giá trị cốt lõi
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
              Cam kết của chúng tôi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {VALUES.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl bg-white border border-zinc-100 p-6 hover:shadow-lg hover:border-primary/40 transition-all"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-base font-black text-zinc-900 tracking-tight">
                  {value.title}
                </h3>
                <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="py-12 md:py-16 bg-background">
        <Container>
          <div className="text-center mb-10">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-primary mb-2">
              Hành trình phát triển
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
              10 năm một chặng đường
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-zinc-200 md:-translate-x-px" />

              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className={`relative flex items-center gap-6 mb-8 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 md:w-1/2">
                    <div
                      className={`rounded-2xl bg-white border border-zinc-100 p-5 hover:shadow-md transition-shadow ${
                        i % 2 === 0 ? "md:text-right" : ""
                      }`}
                    >
                      <p className="text-xs font-black text-primary mb-1">
                        {item.year}
                      </p>
                      <h3 className="text-base font-black text-zinc-900">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-600 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-primary ring-4 ring-primary/20" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">
              Sẵn sàng khám phá?
            </h2>
            <p className="text-primary-foreground/85 mt-3">
              Hơn 50.000 sản phẩm công nghệ chính hãng đang chờ bạn
            </p>
            <div className="flex flex-wrap gap-3 justify-center mt-6">
              <Button
                asChild
                size="lg"
                className="rounded-xl bg-white text-primary hover:bg-white/95 font-bold"
              >
                <Link href="/products">
                  Mua sắm ngay
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl bg-transparent border-white text-white hover:bg-white/10 font-bold"
              >
                <Link href="/stores">Tìm cửa hàng</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}