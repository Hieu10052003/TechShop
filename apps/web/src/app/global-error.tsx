"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, RefreshCcw, Phone, Mail, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="min-h-screen bg-gradient-to-b from-red-50 to-white flex items-center justify-center px-4">
          <Container className="text-center max-w-lg py-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              <div className="inline-flex h-20 w-20 rounded-3xl bg-red-50 items-center justify-center mb-4">
                <AlertTriangle className="h-10 w-10 text-red-500" />
              </div>
            </motion.div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-[0.12em] mb-3">
              Error 500
            </span>
            <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
              Đã có lỗi xảy ra
            </h1>
            <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
              Hệ thống đang gặp sự cố. Chúng tôi đã ghi nhận và đang khắc phục.
              Bạn có thể thử lại hoặc quay về trang chủ.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              <Button onClick={reset} size="lg" className="rounded-xl">
                <RefreshCcw className="h-4 w-4" />
                Thử lại
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-xl">
                <Link href="/">
                  <Home className="h-4 w-4" />
                  Về trang chủ
                </Link>
              </Button>
            </div>

            <div className="mt-8 rounded-2xl bg-white border border-zinc-100 p-4 text-left">
              <p className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-2">
                Liên hệ hỗ trợ
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href="tel:18006868"
                  className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-zinc-50 transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="text-sm font-bold">1800 6868</span>
                </a>
                <a
                  href="mailto:support@techshop.vn"
                  className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-zinc-50 transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm font-bold">
                    support@techshop.vn
                  </span>
                </a>
              </div>
            </div>
          </Container>
        </div>
      </body>
    </html>
  );
}