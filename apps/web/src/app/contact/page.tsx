"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Clock,
  Globe,
  Loader2,
  Check,
} from "lucide-react";

// Inline social icons (lucide 1.23 doesn't have brand icons)
const FacebookIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);
const InstagramIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";

interface ContactChannel {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  description: string;
}

const CHANNELS: ContactChannel[] = [
  {
    icon: Phone,
    label: "Hotline",
    value: "1800 6868",
    href: "tel:18006868",
    description: "Miễn phí · 7h-22h hàng ngày",
  },
  {
    icon: Mail,
    label: "Email",
    value: "support@techshop.vn",
    href: "mailto:support@techshop.vn",
    description: "Phản hồi trong 24 giờ",
  },
  {
    icon: MessageCircle,
    label: "Live chat",
    value: "Bắt đầu chat",
    description: "Hỗ trợ trực tuyến 24/7",
  },
  {
    icon: MapPin,
    label: "Trụ sở chính",
    value: "12 Nguyễn Huệ, Quận 1, TP.HCM",
    description: "Thứ 2 - Thứ 7: 9h - 21h",
  },
];

type Social = { Icon: React.FC<React.SVGProps<SVGSVGElement>> | React.ElementType; label: string; handle: string; href: string };
const SOCIALS: Social[] = [
  { Icon: FacebookIcon, label: "Facebook", handle: "@techshop.vn", href: "#" },
  { Icon: InstagramIcon, label: "Instagram", handle: "@techshop.vn", href: "#" },
  { Icon: Globe, label: "Website", handle: "techshop.vn", href: "#" },
];

export default function ContactPage() {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    subject: "general",
    message: "",
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Vui lòng nhập họ tên";
    if (!form.email.trim()) e.email = "Vui lòng nhập email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Email không hợp lệ";
    if (!form.message.trim()) e.message = "Vui lòng nhập nội dung";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", subject: "general", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        {/* Header */}
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-primary mb-2">
            Liên hệ với chúng tôi
          </p>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
            Chúng tôi có thể giúp gì cho bạn?
          </h1>
          <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
            Đội ngũ hỗ trợ luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc của bạn
            24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* LEFT - Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {CHANNELS.map((ch, i) => {
              const Icon = ch.icon;
              const Wrapper: React.ElementType = ch.href ? "a" : "div";
              const props = ch.href ? { href: ch.href } : {};
              return (
                <motion.div
                  key={ch.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Wrapper
                    {...props}
                    className="flex items-start gap-4 rounded-2xl bg-white border border-zinc-100 p-4 hover:border-primary/40 hover:shadow-md transition-all"
                  >
                    <div className="shrink-0 h-11 w-11 rounded-xl bg-primary/10 inline-flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                        {ch.label}
                      </p>
                      <p className="text-sm font-black text-zinc-900 mt-0.5">
                        {ch.value}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">{ch.description}</p>
                    </div>
                  </Wrapper>
                </motion.div>
              );
            })}

            {/* Socials */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-5">
              <h3 className="text-sm font-black text-zinc-900 mb-3">Theo dõi chúng tôi</h3>
              <div className="space-y-2">
                {SOCIALS.map((s) => {
                  const Icon = s.Icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-50 transition-colors"
                    >
                      <div className="h-9 w-9 rounded-lg bg-zinc-100 inline-flex items-center justify-center">
                        <Icon className="h-4 w-4 text-zinc-700" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-zinc-500">{s.label}</p>
                        <p className="text-sm font-bold text-zinc-900">
                          {s.handle}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-2xl bg-zinc-900 text-white p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-black">Giờ làm việc</h3>
              </div>
              <ul className="space-y-1.5 text-sm">
                <li className="flex justify-between">
                  <span className="text-zinc-400">Thứ 2 - Thứ 6</span>
                  <span className="font-semibold">8:00 - 22:00</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-zinc-400">Thứ 7 - CN</span>
                  <span className="font-semibold">9:00 - 21:00</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-zinc-400">Hotline</span>
                  <span className="font-bold text-primary">24/7</span>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT - Form */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white border border-zinc-100 p-6 md:p-8"
            >
              <h2 className="text-xl font-black text-zinc-900 tracking-tight mb-1">
                Gửi tin nhắn cho chúng tôi
              </h2>
              <p className="text-sm text-zinc-500 mb-6">
                Chúng tôi sẽ phản hồi trong vòng 24 giờ làm việc
              </p>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-5 flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200"
                >
                  <div className="h-8 w-8 rounded-full bg-emerald-500 inline-flex items-center justify-center shrink-0">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-emerald-900">
                      Gửi thành công!
                    </p>
                    <p className="text-xs text-emerald-700">
                      Chúng tôi sẽ liên hệ bạn sớm nhất.
                    </p>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    label="Họ tên *"
                    error={errors.name}
                    input={
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Nguyễn Văn A"
                        className="contact-input"
                      />
                    }
                  />
                  <FormField
                    label="Số điện thoại"
                    input={
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="0987654321"
                        className="contact-input"
                      />
                    }
                  />
                </div>

                <FormField
                  label="Email *"
                  error={errors.email}
                  input={
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="email@example.com"
                      className="contact-input"
                    />
                  }
                />

                <FormField
                  label="Chủ đề"
                  input={
                    <select
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      className="contact-input"
                    >
                      <option value="general">Câu hỏi chung</option>
                      <option value="order">Vấn đề đơn hàng</option>
                      <option value="product">Tư vấn sản phẩm</option>
                      <option value="warranty">Bảo hành / Đổi trả</option>
                      <option value="business">Hợp tác kinh doanh</option>
                      <option value="other">Khác</option>
                    </select>
                  }
                />

                <FormField
                  label="Nội dung *"
                  error={errors.message}
                  input={
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Nhập nội dung tin nhắn của bạn..."
                      className="contact-input resize-none"
                    />
                  }
                />

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl font-bold"
                  size="lg"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Đang gửi...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Gửi tin nhắn
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="mt-10 rounded-2xl overflow-hidden border border-zinc-100 bg-white">
          <div className="relative aspect-[21/9] md:aspect-[21/7] bg-zinc-100">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=106.6961%2C10.7721%2C106.7061%2C10.7821&layer=mapnik"
              className="w-full h-full border-0"
              loading="lazy"
              title="Bản đồ TechShop"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="p-4 md:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-zinc-900">Trụ sở chính</p>
              <p className="text-xs text-zinc-500 mt-0.5">
                12 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh
              </p>
            </div>
            <Button asChild variant="outline" className="rounded-xl">
              <a
                href="https://www.openstreetmap.org/?mlat=10.7771&mlon=106.7011#map=16/10.7771/106.7011"
                target="_blank"
                rel="noopener noreferrer"
              >
                Mở bản đồ
              </a>
            </Button>
          </div>
        </div>
      </Container>

      <style jsx global>{`
        .contact-input {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          border-radius: 12px;
          background: rgb(250 250 250);
          border: 1px solid transparent;
          font-size: 14px;
          transition: all 0.2s;
        }
        .contact-input:focus {
          background: white;
          border-color: rgb(var(--primary));
          outline: none;
        }
        textarea.contact-input {
          height: auto;
          padding: 12px 14px;
        }
      `}</style>
    </div>
  );
}

function FormField({
  label,
  error,
  input,
}: {
  label: string;
  error?: string;
  input: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5 block">
        {label}
      </label>
      {input}
      {error && <p className="text-xs text-red-500 mt-1 font-medium">{error}</p>}
    </div>
  );
}