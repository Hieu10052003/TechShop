"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  Bell,
  Sun,
  Moon,
  Monitor,
  LayoutDashboard,
  LogOut,
  Package,
  CreditCard,
  MapPin,
  Heart as HeartIcon,
  Settings,
  Ticket,
  HelpCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCartStore, useWishlistStore, useAuthStore } from "@/store";
import { ShopLogo } from "@/components/common/ShopLogo";
import { MiniCartDrawer } from "./MiniCartDrawer";
import { NotificationPanel } from "./NotificationPanel";
import { SearchDropdown } from "./SearchDropdown";

const NOTIFICATION_COUNT = 2; // mock số thông báo chưa đọc

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const pathname = usePathname();
  const userMenuRef = useRef<HTMLDivElement>(null);

  const isAuth = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
    setIsCartOpen(false);
    setIsNotifOpen(false);
    setIsUserMenuOpen(false);
  }, [pathname]);

  // Close user menu on outside click
  useEffect(() => {
    if (!isUserMenuOpen) return;
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isUserMenuOpen]);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLFormElement>(null);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (searchQuery.trim()) {
        window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
      }
    },
    [searchQuery]
  );

  // Close search on outside click
  useEffect(() => {
    if (!isSearchOpen) return;
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isSearchOpen]);

  const cartTotalQty = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const wishlistTotalQty = useWishlistStore((s) => s.items.length);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "glass border-b shadow-md shadow-primary/5"
            : "bg-background"
        )}
      >
        {/* Main Header */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <ShopLogo size="md" />

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-4 relative">
              <form
                ref={searchRef}
                onSubmit={handleSearch}
                className="w-full relative"
              >
                <div className="relative flex items-center bg-secondary/60 border-2 border-transparent hover:border-primary/30 focus-within:border-primary hover:bg-secondary rounded-2xl transition-all">
                  <Search
                    className="absolute left-4 h-4 w-4 text-muted-foreground pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    placeholder="Tìm kiếm sản phẩm, thương hiệu..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setIsSearchOpen(true);
                    }}
                    onFocus={() => setIsSearchOpen(true)}
                    className="w-full h-12 pl-12 pr-32 rounded-2xl bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
                    aria-label="Tìm kiếm sản phẩm"
                    autoComplete="off"
                    role="combobox"
                    aria-expanded={isSearchOpen && searchQuery.length > 0}
                    aria-autocomplete="list"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 h-9 px-5 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors"
                  >
                    Tìm kiếm
                  </button>
                </div>

                {/* Search dropdown */}
                <AnimatePresence>
                  {isSearchOpen && searchQuery.length > 0 && (
                    <SearchDropdown
                      query={searchQuery}
                      onQueryChange={setSearchQuery}
                      onClose={() => setIsSearchOpen(false)}
                    />
                  )}
                </AnimatePresence>
              </form>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1 md:gap-2">
              {/* Mobile Search Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden rounded-xl"
                aria-label="Mở tìm kiếm"
                onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* Dark mode toggle */}
              <ThemeToggle />

              {/* Notifications */}
              <div className="relative hidden lg:block">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-xl"
                  aria-label="Thông báo"
                  onClick={() => {
                    setIsNotifOpen(!isNotifOpen);
                    setIsUserMenuOpen(false);
                  }}
                >
                  <Bell className="h-5 w-5" />
                  {NOTIFICATION_COUNT > 0 && (
                    <motion.span
                      key={NOTIFICATION_COUNT}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center ring-2 ring-background"
                    >
                      {NOTIFICATION_COUNT > 9 ? "9+" : NOTIFICATION_COUNT}
                    </motion.span>
                  )}
                </Button>
              </div>

              {/* Wishlist */}
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-xl"
                aria-label={`Yêu thích (${wishlistTotalQty})`}
                asChild
              >
                <Link href="/wishlist">
                  <Heart className="h-5 w-5" />
                  {wishlistTotalQty > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-1 right-1 h-4 min-w-[16px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center ring-2 ring-background"
                    >
                      {wishlistTotalQty > 9 ? "9+" : wishlistTotalQty}
                    </motion.span>
                  )}
                </Link>
              </Button>

              {/* Cart - mở drawer */}
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-xl"
                aria-label={`Giỏ hàng (${cartTotalQty} sản phẩm)`}
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartTotalQty > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1 right-1 h-4 min-w-[16px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center ring-2 ring-background"
                  >
                    {cartTotalQty > 9 ? "9+" : cartTotalQty}
                  </motion.span>
                )}
              </Button>

              {/* User menu */}
              {isAuth ? (
                <div className="relative ml-1" ref={userMenuRef}>
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(!isUserMenuOpen);
                      setIsNotifOpen(false);
                    }}
                    className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-pink-500 text-white inline-flex items-center justify-center font-black text-sm hover:scale-105 active:scale-95 transition-transform"
                    aria-label="Tài khoản"
                  >
                    {(user?.name || "U").charAt(0).toUpperCase()}
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-64 rounded-2xl shadow-2xl border bg-popover text-popover-foreground py-2 z-50"
                      >
                        {/* User info */}
                        <div className="px-3 py-2.5 border-b border-border">
                          <p className="text-sm font-black truncate">
                            {user?.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {user?.email}
                          </p>
                        </div>

                        {/* Menu items */}
                        <div className="py-1">
                          <UserMenuLink
                            href="/account"
                            icon={LayoutDashboard}
                            label="Tổng quan"
                          />
                          <UserMenuLink
                            href="/account/orders"
                            icon={Package}
                            label="Đơn hàng của tôi"
                          />
                          <UserMenuLink
                            href="/account/addresses"
                            icon={MapPin}
                            label="Sổ địa chỉ"
                          />
                          <UserMenuLink
                            href="/account/payment"
                            icon={CreditCard}
                            label="Phương thức thanh toán"
                          />
                          <UserMenuLink
                            href="/vouchers"
                            icon={Ticket}
                            label="Voucher của tôi"
                          />
                          <UserMenuLink
                            href="/wishlist"
                            icon={HeartIcon}
                            label="Sản phẩm yêu thích"
                          />
                          <UserMenuLink
                            href="/help"
                            icon={HelpCircle}
                            label="Trợ giúp"
                          />
                          <UserMenuLink
                            href="/account/settings"
                            icon={Settings}
                            label="Cài đặt tài khoản"
                          />
                        </div>

                        <div className="border-t border-border pt-1">
                          <button
                            onClick={() => {
                              logout();
                              setIsUserMenuOpen(false);
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                          >
                            <LogOut className="h-4 w-4" />
                            <span className="font-bold">Đăng xuất</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  href="/auth/login"
                  className="ml-1 hidden sm:inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-bold shadow-sm hover:bg-primary/90 transition-colors"
                  aria-label="Đăng nhập hoặc đăng ký"
                >
                  <User className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden md:inline">Đăng nhập</span>
                </Link>
              )}

              {/* Mobile Menu */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden rounded-xl"
                aria-label={isMobileMenuOpen ? "Đóng menu" : "Mở menu"}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <AnimatePresence>
            {isMobileSearchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden mt-3"
              >
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="search"
                    placeholder="Tìm kiếm sản phẩm..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-11 pl-12 pr-4 rounded-2xl bg-secondary/60 border-2 border-transparent focus:border-primary focus:outline-none text-sm"
                    autoFocus
                    aria-label="Tìm kiếm sản phẩm"
                  />
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mini cart drawer */}
      <MiniCartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Notification panel */}
      <NotificationPanel
        open={isNotifOpen}
        onClose={() => setIsNotifOpen(false)}
      />
    </>
  );
}

function UserMenuLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground/80 hover:bg-accent hover:text-primary transition-colors"
    >
      <Icon className="h-4 w-4" />
      <span className="font-semibold">{label}</span>
    </Link>
  );
}

const THEME_OPTIONS = [
  { value: "light", label: "Sáng", icon: Sun },
  { value: "dark", label: "Tối", icon: Moon },
  { value: "system", label: "Hệ thống", icon: Monitor },
] as const;

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const themeIcons = { light: Sun, dark: Moon, system: Monitor } as const;
  type ThemeKey = keyof typeof themeIcons;
  const safeTheme: ThemeKey = theme === "light" || theme === "dark" || theme === "system"
    ? (theme as ThemeKey)
    : "system";
  const IconComponent = themeIcons[safeTheme];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="h-10 w-10 rounded-xl inline-flex items-center justify-center text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
        aria-label="Chuyển chế độ giao diện"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <motion.div
          key={theme}
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {IconComponent ? <IconComponent className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-44 rounded-2xl shadow-2xl border bg-popover text-popover-foreground overflow-hidden z-50"
            role="listbox"
            aria-label="Chọn chế độ giao diện"
          >
            {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                role="option"
                aria-selected={theme === value}
                onClick={() => {
                  setTheme(value);
                  setOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors",
                  theme === value
                    ? "bg-primary/10 text-primary font-black"
                    : "text-foreground/80 hover:bg-accent font-semibold"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
                {theme === value && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}