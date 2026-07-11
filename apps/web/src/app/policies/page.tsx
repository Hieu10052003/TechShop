"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Truck,
  RefreshCcw,
  CreditCard,
  Lock,
  FileText,
  ChevronRight,
  Cookie,
} from "lucide-react";
import { Container } from "@/components/shared";

interface PolicyLink {
  slug: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

const POLICIES: PolicyLink[] = [
  {
    slug: "terms",
    title: "Điều khoản sử dụng",
    description: "Quy định và thỏa thuận khi sử dụng dịch vụ của TechShop",
    icon: FileText,
    color: "bg-blue-50 text-blue-600",
  },
  {
    slug: "privacy",
    title: "Chính sách bảo mật",
    description: "Cam kết bảo vệ thông tin cá nhân của khách hàng",
    icon: Lock,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    slug: "shipping",
    title: "Chính sách vận chuyển",
    description: "Thời gian, phí giao hàng và khu vực hỗ trợ",
    icon: Truck,
    color: "bg-amber-50 text-amber-600",
  },
  {
    slug: "returns",
    title: "Chính sách đổi trả",
    description: "Điều kiện, quy trình và thời gian đổi trả sản phẩm",
    icon: RefreshCcw,
    color: "bg-pink-50 text-pink-600",
  },
  {
    slug: "warranty",
    title: "Chính sách bảo hành",
    description: "Thời hạn, phạm vi và điều kiện bảo hành",
    icon: Shield,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    slug: "payment",
    title: "Chính sách thanh toán",
    description: "Các phương thức thanh toán được hỗ trợ và bảo mật",
    icon: CreditCard,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    slug: "cookies",
    title: "Chính sách Cookie",
    description: "Cách chúng tôi sử dụng cookie trên website",
    icon: Cookie,
    color: "bg-orange-50 text-orange-600",
  },
];

export default function PoliciesPage() {
  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-primary mb-2">
            Chính sách & Điều khoản
          </p>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
            Trung tâm chính sách
          </h1>
          <p className="text-sm text-zinc-500 mt-2">
            Tất cả thông tin về quyền lợi và nghĩa vụ của bạn khi sử dụng dịch vụ TechShop
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {POLICIES.map((policy, i) => {
            const Icon = policy.icon;
            return (
              <motion.div
                key={policy.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Link
                  href={`/policies/${policy.slug}`}
                  className="group block rounded-2xl bg-white border border-zinc-100 p-5 hover:border-primary/40 hover:shadow-md transition-all h-full"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`shrink-0 h-11 w-11 rounded-xl inline-flex items-center justify-center ${policy.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <ChevronRight className="h-4 w-4 text-zinc-300 ml-auto group-hover:text-primary group-hover:translate-x-1 transition-all mt-1" />
                  </div>
                  <h3 className="text-base font-black text-zinc-900 group-hover:text-primary transition-colors">
                    {policy.title}
                  </h3>
                  <p className="text-sm text-zinc-500 mt-1.5 leading-relaxed">
                    {policy.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}