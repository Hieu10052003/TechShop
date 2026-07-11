"use client";

import { useState } from "react";
import { Send, CheckCircle, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    setIsSubmitted(true);
    setEmail("");
  };

  return (
    <section className="py-12 md:py-16" aria-label="Đăng ký nhận tin">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl shadow-violet-500/20"
        >
          {/* Background - solid primary for contrast */}
          <div className="absolute inset-0 bg-primary" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/80"
            aria-hidden="true"
          />
          <div className="absolute inset-0 opacity-30" aria-hidden="true">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-pink-400 rounded-full blur-3xl animate-float" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-400 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
          </div>
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <pattern id="newsletter-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#newsletter-grid)" />
          </svg>

          <CardContent className="relative z-10 p-8 md:p-14 text-center text-white">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-xl"
            >
              <Mail className="h-8 w-8 text-white" aria-hidden="true" />
            </motion.div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-xs font-bold mb-4 uppercase tracking-wider">
              <Sparkles className="h-3 w-3 text-yellow-300" aria-hidden="true" />
              Ưu đãi độc quyền
            </div>

            <h2 className="text-3xl md:text-4xl font-black mb-3 leading-tight">
              Đăng ký nhận <span className="text-yellow-300">200K</span> voucher
            </h2>
            <p className="text-base text-white/90 mb-7 max-w-md mx-auto leading-relaxed">
              Cho đơn hàng đầu tiên + Cập nhật deal hot mỗi ngày
            </p>

            {!isSubmitted ? (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
              >
                <input
                  type="email"
                  placeholder="Nhập email của bạn..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 h-12 px-5 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder:text-white/60 text-sm focus:outline-none focus:bg-white/30 focus:border-white/50 transition-all"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="h-12 px-7 font-bold bg-primary-foreground text-primary hover:bg-primary-foreground/95 shadow-xl border-0"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-violet-300 border-t-violet-700 rounded-full animate-spin" />
                      Đang gửi
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Đăng ký ngay
                    </span>
                  )}
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-16 h-16 rounded-full bg-green-400/20 backdrop-blur-sm border border-green-300/30 flex items-center justify-center">
                  <CheckCircle className="h-10 w-10 text-green-300" aria-hidden="true" />
                </div>
                <p className="text-xl font-bold">Đăng ký thành công!</p>
                <p className="text-sm text-white/80">Hãy kiểm tra email để nhận voucher 200K</p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-2 bg-white/10 border border-white/30 text-white hover:bg-white/20"
                >
                  Đăng ký email khác
                </Button>
              </motion.div>
            )}

            <p className="mt-6 text-xs text-white/70">
              Bằng việc đăng ký, bạn đồng ý với{" "}
              <a href="/privacy" className="underline hover:text-white">Chính sách bảo mật</a>
            </p>
          </CardContent>
        </motion.div>
      </div>
    </section>
  );
}