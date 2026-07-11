"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Package, Mail, ArrowRight } from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";

const ORDER_ID = `TS${Date.now().toString().slice(-8)}`;

export default function CheckoutSuccessPage() {
  return (
    <Container className="py-12 md:py-20">
      <div className="max-w-xl mx-auto text-center">
        {/* Success icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
          className="relative w-24 h-24 mx-auto mb-6"
        >
          <div
            className="absolute inset-0 bg-emerald-500/20 rounded-full blur-2xl"
            aria-hidden="true"
          />
          <div className="relative w-full h-full rounded-full bg-emerald-500 flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12 text-white" aria-hidden="true" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-emerald-600">
            Đặt hàng thành công
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 mt-2 tracking-tight">
            Cảm ơn bạn đã mua hàng
          </h1>
          <p className="text-sm md:text-base text-zinc-500 mt-2 leading-relaxed">
            Đơn hàng của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ trong ít phút
            để xác nhận và sắp xếp giao hàng.
          </p>
        </motion.div>

        {/* Order ID */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-50 border border-zinc-200"
        >
          <span className="text-xs text-zinc-500">Mã đơn hàng:</span>
          <span className="text-sm font-bold text-zinc-900 tabular-nums">{ORDER_ID}</span>
        </motion.div>

        {/* Next steps */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 text-left"
        >
          <NextStepCard
            icon={Mail}
            title="Email xác nhận"
            description="Đã gửi tới email của bạn trong ít phút"
          />
          <NextStepCard
            icon={Package}
            title="Theo dõi đơn hàng"
            description="Cập nhật trạng thái tại trang cá nhân"
          />
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row gap-2 justify-center"
        >
          <Button asChild size="lg" className="rounded-2xl font-bold">
            <Link href="/products">
              Tiếp tục mua sắm
              <ArrowRight className="h-4 w-4 ml-1" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-2xl font-bold border-2"
          >
            <Link href="/orders">Xem đơn hàng của tôi</Link>
          </Button>
        </motion.div>
      </div>
    </Container>
  );
}

function NextStepCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-zinc-100">
      <div className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-bold text-zinc-900">{title}</h3>
        <p className="text-xs text-zinc-500 mt-0.5">{description}</p>
      </div>
    </div>
  );
}
