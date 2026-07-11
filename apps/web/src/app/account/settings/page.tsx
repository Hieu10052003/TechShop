"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  User,
  Lock,
  Bell,
  Mail,
  Phone,
  Camera,
  Check,
  Eye,
  EyeOff,
  Shield,
  Globe,
  Smartphone,
  CreditCard,
  Trash2,
  Save,
  X,
  AlertTriangle,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { useAuthStore } from "@/store";
import { cn } from "@/utils";

const TABS = [
  { id: "profile", label: "Thông tin cá nhân", icon: User },
  { id: "security", label: "Bảo mật", icon: Lock },
  { id: "notifications", label: "Thông báo", icon: Bell },
  { id: "preferences", label: "Tuỳ chọn", icon: Globe },
  { id: "danger", label: "Xoá tài khoản", icon: AlertTriangle },
];

export default function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const [activeTab, setActiveTab] = React.useState("profile");
  const [toast, setToast] = React.useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
          <AccountSidebar />

          <div>
            <div className="mb-5">
              <h1 className="text-xl md:text-2xl font-black text-zinc-900 tracking-tight">
                Cài đặt tài khoản
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Quản lý thông tin cá nhân, bảo mật và tuỳ chọn
              </p>
            </div>

            {/* Tabs (mobile horizontal scroll) */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide mb-5 lg:hidden">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-bold transition-colors",
                      activeTab === tab.id
                        ? "bg-zinc-900 text-white"
                        : "bg-white border border-zinc-200 text-zinc-700"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-5">
              {/* Sidebar tabs (desktop) */}
              <aside className="hidden lg:block">
                <div className="rounded-2xl bg-white border border-zinc-100 p-2">
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold text-left transition-colors",
                          activeTab === tab.id
                            ? "bg-primary/10 text-primary"
                            : "text-zinc-700 hover:bg-zinc-50"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Content */}
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-white border border-zinc-100 p-5 md:p-6"
              >
                {activeTab === "profile" && (
                  <ProfileTab onSaved={() => showToast("Đã lưu thay đổi")} />
                )}
                {activeTab === "security" && (
                  <SecurityTab onSaved={() => showToast("Đã cập nhật mật khẩu")} />
                )}
                {activeTab === "notifications" && (
                  <NotificationsTab onSaved={() => showToast("Đã lưu tuỳ chọn")} />
                )}
                {activeTab === "preferences" && (
                  <PreferencesTab onSaved={() => showToast("Đã lưu")} />
                )}
                {activeTab === "danger" && <DangerTab />}
              </motion.div>
            </div>
          </div>
        </div>
      </Container>

      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed bottom-6 left-1/2 z-50 px-4 py-3 rounded-xl bg-zinc-900 text-white text-sm font-bold shadow-2xl flex items-center gap-2"
        >
          <Check className="h-4 w-4 text-emerald-400" />
          {toast}
        </motion.div>
      )}
    </div>
  );
}

/* ─── Profile Tab ─── */
function ProfileTab({ onSaved }: { onSaved: () => void }) {
  const [form, setForm] = React.useState({
    name: "Nguyễn Văn A",
    email: "user@techshop.vn",
    phone: "0987654321",
    birthday: "1995-01-15",
    gender: "male",
    bio: "",
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSaved();
      }}
    >
      <h2 className="text-base font-black text-zinc-900 mb-1">
        Thông tin cá nhân
      </h2>
      <p className="text-xs text-zinc-500 mb-5">
        Cập nhật thông tin của bạn để có trải nghiệm tốt hơn
      </p>

      {/* Avatar */}
      <div className="flex items-center gap-4 mb-6 pb-6 border-b border-zinc-100">
        <div className="relative h-20 w-20 rounded-full bg-gradient-to-br from-primary to-pink-500 inline-flex items-center justify-center text-white text-2xl font-black">
          NA
          <button
            type="button"
            className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-white border border-zinc-200 inline-flex items-center justify-center text-zinc-700 hover:text-primary"
            aria-label="Đổi ảnh"
          >
            <Camera className="h-3.5 w-3.5" />
          </button>
        </div>
        <div>
          <p className="text-sm font-bold text-zinc-900">Ảnh đại diện</p>
          <p className="text-xs text-zinc-500">PNG, JPG tối đa 2MB</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Họ và tên" required>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input"
          />
        </Field>
        <Field label="Email" required>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="input"
          />
        </Field>
        <Field label="Số điện thoại" required>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="input"
          />
        </Field>
        <Field label="Ngày sinh">
          <input
            type="date"
            value={form.birthday}
            onChange={(e) => setForm({ ...form, birthday: e.target.value })}
            className="input"
          />
        </Field>
        <Field label="Giới tính">
          <select
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
            className="input"
          >
            <option value="male">Nam</option>
            <option value="female">Nữ</option>
            <option value="other">Khác</option>
          </select>
        </Field>
        <div className="md:col-span-2">
          <Field label="Giới thiệu">
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Sở thích, công việc..."
              className="input resize-none"
            />
          </Field>
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <Button type="submit" className="rounded-xl">
          <Save className="h-4 w-4" />
          Lưu thay đổi
        </Button>
      </div>

      <style jsx>{`
        :global(.input) {
          width: 100%;
          height: 2.75rem;
          padding: 0 0.75rem;
          border-radius: 0.75rem;
          background-color: rgb(244 244 245);
          border: 1px solid transparent;
          font-size: 0.875rem;
          transition: all 0.2s;
        }
        :global(.input:focus) {
          outline: none;
          background-color: white;
          border-color: var(--primary);
        }
        :global(textarea.input) {
          height: auto;
          padding: 0.5rem 0.75rem;
        }
      `}</style>
    </form>
  );
}

/* ─── Security Tab ─── */
function SecurityTab({ onSaved }: { onSaved: () => void }) {
  const [showPass, setShowPass] = React.useState(false);
  const [step, setStep] = React.useState<"password" | "2fa" | "sessions">(
    "password"
  );

  return (
    <div>
      <h2 className="text-base font-black text-zinc-900 mb-1">Bảo mật</h2>
      <p className="text-xs text-zinc-500 mb-5">
        Quản lý mật khẩu và các tuỳ chọn bảo mật
      </p>

      <div className="flex items-center gap-1 bg-zinc-100 rounded-xl p-0.5 mb-5 max-w-md">
        {[
          { id: "password", label: "Mật khẩu" },
          { id: "2fa", label: "2FA" },
          { id: "sessions", label: "Phiên đăng nhập" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setStep(t.id as "password" | "2fa" | "sessions")}
            className={cn(
              "flex-1 h-8 rounded-lg text-xs font-bold transition-colors",
              step === t.id ? "bg-white shadow-sm" : "text-zinc-600"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {step === "password" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSaved();
          }}
          className="space-y-4 max-w-md"
        >
          <Field label="Mật khẩu hiện tại" required>
            <PasswordInput placeholder="••••••••" />
          </Field>
          <Field label="Mật khẩu mới" required>
            <PasswordInput placeholder="Ít nhất 8 ký tự" />
          </Field>
          <Field label="Xác nhận mật khẩu" required>
            <PasswordInput placeholder="Nhập lại mật khẩu" />
          </Field>
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 text-xs text-blue-700">
            <Shield className="h-3.5 w-3.5 inline mr-1" />
            Mật khẩu mạnh nên có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số
            và ký tự đặc biệt.
          </div>
          <Button type="submit" className="rounded-xl">
            <Save className="h-4 w-4" />
            Cập nhật mật khẩu
          </Button>
        </form>
      )}

      {step === "2fa" && (
        <div className="space-y-3 max-w-md">
          <div className="rounded-xl bg-white border border-zinc-200 p-4 flex items-start gap-3">
            <div className="shrink-0 h-10 w-10 rounded-xl bg-emerald-50 inline-flex items-center justify-center">
              <Smartphone className="h-5 w-5 text-emerald-600" />
              <style jsx>{`
                input[type="checkbox"] {
                  accent-color: var(--primary);
                }
              `}</style>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-zinc-900">Authenticator app</p>
              <p className="text-xs text-zinc-500 mt-0.5">
                Sử dụng Google Authenticator hoặc Authy
              </p>
              <Button size="sm" variant="outline" className="mt-2 rounded-lg">
                Cài đặt
              </Button>
            </div>
          </div>
          <div className="rounded-xl bg-white border border-zinc-200 p-4 flex items-start gap-3">
            <div className="shrink-0 h-10 w-10 rounded-xl bg-blue-50 inline-flex items-center justify-center">
              <Mail className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-zinc-900">Email xác thực</p>
              <p className="text-xs text-zinc-500 mt-0.5">
                Mã xác nhận sẽ được gửi qua email
              </p>
              <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-emerald-600">
                <Check className="h-3 w-3" />
                Đang bật
              </span>
            </div>
          </div>
        </div>
      )}

      {step === "sessions" && (
        <div className="space-y-2 max-w-2xl">
          {[
            { device: "MacBook Pro", location: "TP.HCM, VN", current: true, time: "Hiện tại" },
            { device: "iPhone 15 Pro", location: "Hà Nội, VN", current: false, time: "2 giờ trước" },
            { device: "Chrome on Windows", location: "Đà Nẵng, VN", current: false, time: "1 ngày trước" },
          ].map((s, i) => (
            <div
              key={i}
              className="rounded-xl border border-zinc-200 p-3 flex items-center gap-3"
            >
              <div className="flex-1">
                <p className="text-sm font-bold text-zinc-900 flex items-center gap-2">
                  {s.device}
                  {s.current && (
                    <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[10px] font-extrabold">
                      Hiện tại
                    </span>
                  )}
                </p>
                <p className="text-xs text-zinc-500">
                  {s.location} · {s.time}
                </p>
              </div>
              {!s.current && (
                <Button variant="outline" size="sm" className="rounded-lg">
                  Đăng xuất
                </Button>
              )}
            </div>
          ))}
          <Button variant="outline" className="rounded-xl mt-3">
            Đăng xuất tất cả thiết bị khác
          </Button>
        </div>
      )}
    </div>
  );
}

function PasswordInput({ placeholder }: { placeholder?: string }) {
  const [show, setShow] = React.useState(false);
  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        placeholder={placeholder}
        className="w-full h-11 px-3 pr-10 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

/* ─── Notifications Tab ─── */
function NotificationsTab({ onSaved }: { onSaved: () => void }) {
  const [prefs, setPrefs] = React.useState({
    orderEmail: true,
    orderPush: true,
    orderSms: false,
    promoEmail: true,
    promoPush: false,
    promoSms: false,
    newProductEmail: false,
    newProductPush: true,
    priceEmail: true,
    pricePush: true,
  });

  const channels = [
    { key: "Email", icon: Mail },
    { key: "Push", icon: Smartphone },
    { key: "SMS", icon: Phone },
  ];

  const groups = [
    {
      key: "order",
      title: "Đơn hàng",
      description: "Cập nhật trạng thái đơn hàng",
      items: ["order"],
    },
    {
      key: "promo",
      title: "Khuyến mãi",
      description: "Mã giảm giá và ưu đãi đặc biệt",
      items: ["promo"],
    },
    {
      key: "newProduct",
      title: "Sản phẩm mới",
      description: "Thông báo khi có sản phẩm mới",
      items: ["newProduct"],
    },
    {
      key: "price",
      title: "Thay đổi giá",
      description: "Sản phẩm yêu thích giảm giá",
      items: ["price"],
    },
  ];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSaved();
      }}
    >
      <h2 className="text-base font-black text-zinc-900 mb-1">
        Tuỳ chọn thông báo
      </h2>
      <p className="text-xs text-zinc-500 mb-5">
        Chọn cách bạn muốn nhận thông báo
      </p>

      <div className="rounded-xl bg-zinc-50/50 border border-zinc-100 overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_auto_auto] gap-2 px-4 py-2 border-b border-zinc-100 bg-white">
          <div />
          {channels.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="w-16 text-center text-xs font-black uppercase tracking-wider text-zinc-500 flex flex-col items-center gap-0.5"
            >
              <Icon className="h-3.5 w-3.5" />
              {key}
            </div>
          ))}
        </div>
        {groups.map((g) => (
          <div
            key={g.key}
            className="grid grid-cols-[1fr_auto_auto_auto] gap-2 px-4 py-3 items-center border-b border-zinc-100 last:border-0"
          >
            <div>
              <p className="text-sm font-bold text-zinc-900">{g.title}</p>
              <p className="text-xs text-zinc-500">{g.description}</p>
            </div>
            {g.items.map((item) => (
              <React.Fragment key={item}>
                {(["Email", "Push", "SMS"] as const).map((ch) => {
                  const key = `${item}${ch}` as keyof typeof prefs;
                  return (
                    <div key={ch} className="w-16 text-center">
                      <input
                        type="checkbox"
                        checked={prefs[key]}
                        onChange={(e) =>
                          setPrefs({ ...prefs, [key]: e.target.checked })
                        }
                        className="h-4 w-4 rounded text-primary focus:ring-primary"
                      />
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-5">
        <Button type="submit" className="rounded-xl">
          <Save className="h-4 w-4" />
          Lưu
        </Button>
      </div>
    </form>
  );
}

/* ─── Preferences Tab ─── */
function PreferencesTab({ onSaved }: { onSaved: () => void }) {
  const [prefs, setPrefs] = React.useState({
    language: "vi",
    currency: "VND",
    theme: "light",
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSaved();
      }}
    >
      <h2 className="text-base font-black text-zinc-900 mb-1">Tuỳ chọn</h2>
      <p className="text-xs text-zinc-500 mb-5">
        Ngôn ngữ, tiền tệ và giao diện
      </p>

      <div className="space-y-4 max-w-md">
        <Field label="Ngôn ngữ">
          <select
            value={prefs.language}
            onChange={(e) => setPrefs({ ...prefs, language: e.target.value })}
            className="w-full h-11 px-3 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
          >
            <option value="vi">Tiếng Việt</option>
            <option value="en">English</option>
          </select>
        </Field>
        <Field label="Tiền tệ">
          <select
            value={prefs.currency}
            onChange={(e) => setPrefs({ ...prefs, currency: e.target.value })}
            className="w-full h-11 px-3 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
          >
            <option value="VND">VND — Việt Nam Đồng</option>
            <option value="USD">USD — US Dollar</option>
          </select>
        </Field>
        <Field label="Giao diện">
          <div className="grid grid-cols-3 gap-2">
            {["light", "dark", "system"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setPrefs({ ...prefs, theme: t })}
                className={cn(
                  "h-10 rounded-xl text-xs font-bold border transition-colors",
                  prefs.theme === t
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-zinc-200 bg-zinc-50 text-zinc-700"
                )}
              >
                {t === "light" ? "Sáng" : t === "dark" ? "Tối" : "Hệ thống"}
              </button>
            ))}
          </div>
        </Field>

        <Button type="submit" className="rounded-xl">
          <Save className="h-4 w-4" />
          Lưu
        </Button>
      </div>
    </form>
  );
}

/* ─── Danger Tab ─── */
function DangerTab() {
  const [confirmText, setConfirmText] = React.useState("");

  return (
    <div>
      <h2 className="text-base font-black text-rose-600 mb-1">
        Xoá tài khoản
      </h2>
      <p className="text-xs text-zinc-500 mb-5">
        Hành động này không thể hoàn tác. Vui lòng cân nhắc kỹ.
      </p>

      <div className="rounded-2xl bg-rose-50 border border-rose-200 p-5 max-w-2xl">
        <h3 className="text-sm font-black text-rose-900 mb-2">
          Khi xoá tài khoản, bạn sẽ mất:
        </h3>
        <ul className="space-y-1.5 text-sm text-rose-700">
          <li className="flex items-start gap-2">
            <X className="h-4 w-4 mt-0.5 shrink-0" />
            Toàn bộ lịch sử đơn hàng
          </li>
          <li className="flex items-start gap-2">
            <X className="h-4 w-4 mt-0.5 shrink-0" />
            Danh sách yêu thích, địa chỉ
          </li>
          <li className="flex items-start gap-2">
            <X className="h-4 w-4 mt-0.5 shrink-0" />
            Điểm Smember, voucher
          </li>
          <li className="flex items-start gap-2">
            <X className="h-4 w-4 mt-0.5 shrink-0" />
            Thông tin cá nhân
          </li>
        </ul>

        <div className="mt-5 pt-5 border-t border-rose-200">
          <p className="text-xs font-bold text-rose-900 mb-2">
            Nhập "XOA TAI KHOAN" để xác nhận
          </p>
          <input
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value.toUpperCase())}
            placeholder="XOA TAI KHOAN"
            className="w-full h-11 px-3 rounded-xl bg-white border border-rose-200 focus:border-rose-500 focus:outline-none text-sm font-mono"
          />
          <Button
            disabled={confirmText !== "XOA TAI KHOAN"}
            className="mt-3 rounded-xl bg-rose-600 hover:bg-rose-700"
          >
            <Trash2 className="h-4 w-4" />
            Xoá tài khoản vĩnh viễn
          </Button>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5 block">
        {label}
        {required && <span className="text-rose-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}