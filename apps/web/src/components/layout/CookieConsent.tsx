"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X, Settings2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils";

const COOKIE_KEY = "techshop-cookie-consent";

type ConsentLevel = "all" | "essential" | null;

interface Preferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  personalization: boolean;
}

const DEFAULT_PREFS: Preferences = {
  essential: true,
  analytics: true,
  marketing: false,
  personalization: true,
};

export function CookieConsent() {
  const [show, setShow] = React.useState(false);
  const [showSettings, setShowSettings] = React.useState(false);
  const [prefs, setPrefs] = React.useState<Preferences>(DEFAULT_PREFS);

  React.useEffect(() => {
    // Show after 1.5s nếu user chưa lựa chọn
    const stored = localStorage.getItem(COOKIE_KEY);
    if (stored) return;
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const handleAccept = (level: ConsentLevel) => {
    const consent = {
      level,
      prefs: level === "all"
        ? { essential: true, analytics: true, marketing: true, personalization: true }
        : level === "essential"
        ? { essential: true, analytics: false, marketing: false, personalization: false }
        : prefs,
      timestamp: Date.now(),
    };
    localStorage.setItem(COOKIE_KEY, JSON.stringify(consent));
    setShow(false);
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 240 }}
          className="fixed left-3 right-3 bottom-3 sm:left-4 sm:right-4 sm:bottom-4 z-[80] max-w-2xl mx-auto"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="rounded-2xl bg-white shadow-2xl border border-zinc-200 overflow-hidden">
            {!showSettings ? (
              // Compact view
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-3">
                <div className="shrink-0 h-10 w-10 rounded-xl bg-amber-50 inline-flex items-center justify-center">
                  <Cookie className="h-5 w-5 text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-black text-zinc-900">
                    Chúng tôi sử dụng cookie
                  </p>
                  <p className="text-xs text-zinc-600 leading-relaxed mt-1">
                    TechShop dùng cookie để cải thiện trải nghiệm, phân tích
                    lưu lượng và cá nhân hoá nội dung.{" "}
                    <Link
                      href="/policies/chinh-sach-bao-mat"
                      className="text-primary font-bold hover:underline"
                    >
                      Tìm hiểu thêm
                    </Link>
                  </p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Button
                    onClick={() => setShowSettings(true)}
                    variant="ghost"
                    size="sm"
                    className="rounded-xl flex-1 sm:flex-none"
                  >
                    <Settings2 className="h-3.5 w-3.5" />
                    Tuỳ chỉnh
                  </Button>
                  <Button
                    onClick={() => handleAccept("essential")}
                    variant="outline"
                    size="sm"
                    className="rounded-xl flex-1 sm:flex-none"
                  >
                    Từ chối
                  </Button>
                  <Button
                    onClick={() => handleAccept("all")}
                    size="sm"
                    className="rounded-xl flex-1 sm:flex-none"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Đồng ý
                  </Button>
                </div>
              </div>
            ) : (
              // Settings view
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Settings2 className="h-5 w-5 text-primary" />
                    <h3 className="text-base font-black text-zinc-900">
                      Tuỳ chỉnh cookie
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="h-8 w-8 rounded-lg inline-flex items-center justify-center hover:bg-zinc-100"
                    aria-label="Đóng"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-2 mb-4">
                  <CookieToggle
                    label="Cookie cần thiết"
                    description="Bắt buộc để website hoạt động"
                    checked
                    disabled
                  />
                  <CookieToggle
                    label="Phân tích"
                    description="Giúp chúng tôi hiểu cách bạn sử dụng site"
                    checked={prefs.analytics}
                    onChange={(v) => setPrefs({ ...prefs, analytics: v })}
                  />
                  <CookieToggle
                    label="Marketing"
                    description="Hiển thị quảng cáo phù hợp với bạn"
                    checked={prefs.marketing}
                    onChange={(v) => setPrefs({ ...prefs, marketing: v })}
                  />
                  <CookieToggle
                    label="Cá nhân hoá"
                    description="Gợi ý sản phẩm theo sở thích của bạn"
                    checked={prefs.personalization}
                    onChange={(v) => setPrefs({ ...prefs, personalization: v })}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => handleAccept("essential")}
                    variant="outline"
                    className="flex-1 rounded-xl"
                  >
                    Chỉ cần thiết
                  </Button>
                  <Button
                    onClick={() => handleAccept(null)}
                    className="flex-1 rounded-xl"
                  >
                    Lưu tuỳ chỉnh
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CookieToggle({
  label,
  description,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label
      className={cn(
        "flex items-start gap-3 p-3 rounded-xl border border-zinc-100 hover:border-zinc-200 transition-colors",
        disabled && "opacity-70 cursor-not-allowed"
      )}
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-black text-zinc-900">{label}</p>
        <p className="text-xs text-zinc-500 mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && onChange?.(!checked)}
        className={cn(
          "shrink-0 w-9 h-5 rounded-full transition-colors relative",
          checked ? "bg-primary" : "bg-zinc-300",
          disabled && "cursor-not-allowed"
        )}
        aria-checked={checked}
        role="switch"
      >
        <span
          className={cn(
            "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-4" : "translate-x-0.5"
          )}
        />
      </button>
    </label>
  );
}