"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, Mail, Lock, ArrowRight, Gift } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { useAuthStore } from "@/store/auth";
import { cn, isValidEmail } from "@/utils";
import { spring } from "@/utils/motion";

export default function RegisterPage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [agree, setAgree] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  // Password strength
  const passwordStrength = React.useMemo(() => {
    if (password.length === 0) return { level: 0, label: "" };
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    const labels = ["", "Yếu", "Trung bình", "Mạnh", "Rất mạnh"];
    return { level: score, label: labels[score] };
  }, [password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Vui lòng nhập họ tên");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Email không hợp lệ");
      return;
    }
    if (password.length < 8) {
      setError("Mật khẩu tối thiểu 8 ký tự");
      return;
    }
    if (!agree) {
      setError("Vui lòng đồng ý điều khoản");
      return;
    }

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);

    setUser({
      id: "u" + Date.now(),
      email,
      name,
      role: "user",
      createdAt: new Date().toISOString(),
    });
    router.push("/account");
  };

  return (
    <AuthLayout
      sideTitle="Nhận ngay 200K cho đơn đầu tiên"
      sideDescription="Thành viên mới được tặng voucher 200K, miễn phí vận chuyển không giới hạn và quyền truy cập sớm vào flash sale."
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
          Tạo tài khoản
        </span>
        <h1 className="text-3xl font-black text-zinc-900 mt-2 tracking-tight">
          Đăng ký thành viên
        </h1>
        <p className="text-sm text-zinc-500 mt-1.5">
          Đã có tài khoản?{" "}
          <Link href="/auth/login" className="text-primary font-bold hover:underline">
            Đăng nhập
          </Link>
        </p>
      </div>

      {/* Welcome bonus banner */}
      <div className="mt-5 flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/10">
        <span className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Gift className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-zinc-900">Quà tặng 200K</p>
          <p className="text-[11px] text-zinc-500">Tự động cộng khi đăng ký</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        <div>
          <label htmlFor="name" className="block text-xs font-bold text-zinc-700 mb-1.5">
            Họ và tên
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" aria-hidden="true" />
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nguyễn Văn A"
              required
              className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-zinc-200 focus:border-primary focus:bg-white focus:outline-none text-sm transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-bold text-zinc-700 mb-1.5">
            Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" aria-hidden="true" />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              required
              className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-zinc-200 focus:border-primary focus:bg-white focus:outline-none text-sm transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block text-xs font-bold text-zinc-700 mb-1.5">
            Mật khẩu
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" aria-hidden="true" />
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tối thiểu 8 ký tự"
              required
              className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-zinc-200 focus:border-primary focus:bg-white focus:outline-none text-sm transition-colors"
            />
          </div>
          {password.length > 0 && (
            <div className="mt-1.5 flex items-center gap-2">
              <div className="flex-1 h-1 rounded-full bg-zinc-100 overflow-hidden flex gap-0.5">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex-1 rounded-full transition-colors",
                      i <= passwordStrength.level
                        ? passwordStrength.level <= 2
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                        : "bg-zinc-200"
                    )}
                  />
                ))}
              </div>
              <span className="text-[11px] font-bold text-zinc-500 tabular-nums">
                {passwordStrength.label}
              </span>
            </div>
          )}
        </div>

        <label className="flex items-start gap-2 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="h-4 w-4 mt-0.5 rounded border-zinc-300 text-primary focus:ring-primary shrink-0"
          />
          <span className="text-xs text-zinc-600 leading-relaxed">
            Tôi đồng ý với{" "}
            <Link href="/terms" className="text-primary font-bold hover:underline">
              điều khoản
            </Link>{" "}
            và{" "}
            <Link href="/privacy" className="text-primary font-bold hover:underline">
              chính sách bảo mật
            </Link>{" "}
            của TechShop.
          </span>
        </label>

        {error && (
          <div className="px-3 py-2 rounded-lg bg-primary/10 border border-primary/20 text-xs text-primary font-semibold">
            {error}
          </div>
        )}

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isLoading}
          transition={spring.snappy}
          className="w-full h-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Đang tạo tài khoản...
            </>
          ) : (
            <>
              Đăng ký & nhận 200K
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </motion.button>
      </form>
    </AuthLayout>
  );
}
