import Link from "next/link";
import { Phone, Mail, MapPin, Send, MessageCircle, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FOOTER_LINKS } from "@/constants";
import { ShopLogo } from "@/components/common/ShopLogo";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0z",
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    name: "Zalo",
    href: "https://zalo.me",
    path: "M12 2C6.48 2 2 6.48 2 12c0 2.94 1.27 5.58 3.28 7.4L4 22l2.7-1.32C8.16 21.45 10.04 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z",
  },
];

const PAYMENT_METHODS = [
  "Visa",
  "Mastercard",
  "MoMo",
  "VNPay",
  "ZaloPay",
  "Tiền mặt khi nhận hàng",
];

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-white" aria-label="Footer">
      {/* Main Footer */}
      <div className="container mx-auto px-4 pt-12 md:pt-16 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand + Contact — 5 cols, asymmetric dominant */}
          <div className="lg:col-span-5 space-y-5">
            <ShopLogo size="md" variant="dark" />
            <p className="text-sm text-white/60 leading-relaxed max-w-sm">
              Cửa hàng thiết bị công nghệ chính hãng. Hơn 12 năm đồng hành cùng người dùng Việt.
            </p>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                  aria-label={social.name}
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>

            {/* Contact block — featured */}
            <div className="pt-4 space-y-2.5">
              <a
                href={`tel:${siteConfig.contact.hotline.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors group"
              >
                <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-semibold tabular-nums">{siteConfig.contact.hotline}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors group"
              >
                <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-white/80">
                <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{siteConfig.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Links column 1 — About + Support */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Về chúng tôi
              </h3>
              <ul className="space-y-2">
                {FOOTER_LINKS.about.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors inline-flex items-center gap-1.5 group">
                      <ChevronRight className="h-3 w-3 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" aria-hidden="true" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Hỗ trợ
              </h3>
              <ul className="space-y-2">
                {FOOTER_LINKS.support.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors inline-flex items-center gap-1.5 group">
                      <ChevronRight className="h-3 w-3 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" aria-hidden="true" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter + Chat CTA — 4 cols */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Cập nhật mỗi tuần
              </h3>
              <p className="text-sm text-white/60 leading-relaxed mt-1.5">
                Deal hot, sản phẩm mới và mã giảm giá — gửi vào email mỗi thứ Hai.
              </p>
            </div>

            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email của bạn"
                  aria-label="Email đăng ký nhận tin"
                  className="flex-1 h-10 px-4 rounded-lg bg-zinc-800/80 border border-zinc-700 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-primary focus:bg-white/15 transition-colors"
                />
                <button
                  type="submit"
                  className="h-10 px-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-sm flex items-center gap-1.5 transition-colors"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Gửi
                </button>
              </div>
              <p className="text-[11px] text-zinc-500">
                Đăng ký nghĩa là bạn đồng ý với{" "}
                <Link href="/privacy" className="underline hover:text-white">chính sách bảo mật</Link>.
              </p>
            </form>

            {/* Live chat CTA */}
            <Link
              href="/support/chat"
              className="flex items-center gap-3 p-3 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 border border-white/10 hover:border-primary/40 transition-all group"
            >
              <span className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <MessageCircle className="h-5 w-5 text-primary group-hover:text-primary-foreground" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-bold text-white">Chat với nhân viên</p>
                <p className="text-[11px] text-white/50">Phản hồi trong 2 phút</p>
              </div>
              <ChevronRight className="h-4 w-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <p className="text-xs text-white/40 mb-3 font-bold">
            Phương thức thanh toán
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            {PAYMENT_METHODS.map((pm) => (
              <span
                key={pm}
                className="px-3 py-1.5 rounded-md bg-white/5 text-xs text-white/70 font-medium border border-white/10 hover:bg-white/10 transition-colors"
              >
                {pm}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Phát triển bởi{" "}
            <strong className="text-white">{siteConfig.author}</strong>.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Bảo mật</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Điều khoản</Link>
            <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}