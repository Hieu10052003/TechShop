export const ANNOUNCEMENTS = [
  { id: "1", text: "🔥 Giảm đến 50% phụ kiện công nghệ" },
  { id: "2", text: "🚚 Miễn phí giao hàng toàn quốc" },
  { id: "3", text: "⚡ Flash Sale mỗi ngày lúc 12:00" },
  { id: "4", text: "💳 Trả góp 0% qua thẻ tín dụng" },
  { id: "5", text: "🎁 Quà tặng hấp dẫn khi mua sắm" },
] as const;

export const BRANDS = [
  { id: "1", name: "Apple", slug: "apple", logo: "/brands/apple.svg", country: "Mỹ" },
  { id: "2", name: "Samsung", slug: "samsung", logo: "/brands/samsung.svg", country: "Hàn Quốc" },
  { id: "3", name: "Dell", slug: "dell", logo: "/brands/dell.svg", country: "Mỹ" },
  { id: "4", name: "Asus", slug: "asus", logo: "/brands/asus.svg", country: "Đài Loan" },
  { id: "5", name: "Lenovo", slug: "lenovo", logo: "/brands/lenovo.svg", country: "Trung Quốc" },
  { id: "6", name: "MSI", slug: "msi", logo: "/brands/msi.svg", country: "Đài Loan" },
  { id: "7", name: "Logitech", slug: "logitech", logo: "/brands/logitech.svg", country: "Thụy Sĩ" },
  { id: "8", name: "JBL", slug: "jbl", logo: "/brands/jbl.svg", country: "Mỹ" },
  { id: "9", name: "Sony", slug: "sony", logo: "/brands/sony.svg", country: "Nhật Bản" },
  { id: "10", name: "Acer", slug: "acer", logo: "/brands/acer.svg", country: "Đài Loan" },
  { id: "11", name: "HP", slug: "hp", logo: "/brands/hp.svg", country: "Mỹ" },
  { id: "12", name: "Xiaomi", slug: "xiaomi", logo: "/brands/xiaomi.svg", country: "Trung Quốc" },
] as const;

export const CATEGORIES = [
  { id: "1", name: "Điện thoại", slug: "dien-thoai", icon: "Smartphone", image: "/categories/phone.jpg", productCount: 245 },
  { id: "2", name: "Laptop", slug: "laptop", icon: "Laptop", image: "/categories/laptop.jpg", productCount: 189 },
  { id: "3", name: "Tablet", slug: "tablet", icon: "Tablet", image: "/categories/tablet.jpg", productCount: 98 },
  { id: "4", name: "Tai nghe", slug: "tai-nghe", icon: "Headphones", image: "/categories/headphones.jpg", productCount: 156 },
  { id: "5", name: "Camera", slug: "camera", icon: "Camera", image: "/categories/camera.jpg", productCount: 67 },
  { id: "6", name: "Đồng hồ", slug: "dong-ho", icon: "Watch", image: "/categories/watch.jpg", productCount: 134 },
  { id: "7", name: "Chuột", slug: "chuot", icon: "Mouse", image: "/categories/mouse.jpg", productCount: 89 },
  { id: "8", name: "Bàn phím", slug: "ban-phim", icon: "Keyboard", image: "/categories/keyboard.jpg", productCount: 76 },
  { id: "9", name: "Loa", slug: "loa", icon: "Speaker", image: "/categories/speaker.jpg", productCount: 112 },
  { id: "10", name: "Sạc dự phòng", slug: "sac-du-phong", icon: "Battery", image: "/categories/powerbank.jpg", productCount: 58 },
] as const;

export const HERO_BANNERS = [
  {
    id: "1",
    title: "iPhone 15 Pro Max",
    subtitle: "Titan. Bền bỉ. Đẳng cấp.",
    description: "Trải nghiệm chip A17 Pro mạnh mẽ nhất từ Apple",
    image: "/banners/hero-iphone.jpg",
    link: "/products/iphone-15-pro-max",
    buttonText: "Mua ngay",
    variant: "primary" as const,
    isActive: true,
    order: 1,
  },
  {
    id: "2",
    title: "MacBook Pro M3",
    subtitle: "Sức mạnh không giới hạn",
    description: "Chip M3 Pro & M3 Max - Hiệu năng vượt trội",
    image: "/banners/hero-macbook.jpg",
    link: "/products/macbook-pro-m3",
    buttonText: "Khám phá ngay",
    variant: "primary" as const,
    isActive: true,
    order: 2,
  },
  {
    id: "3",
    title: "Gaming Gear",
    subtitle: "Trang bị cho chiến thắng",
    description: "Chuột, bàn phím, tai nghe gaming chuyên nghiệp",
    image: "/banners/hero-gaming.jpg",
    link: "/products/gaming-gear",
    buttonText: "Xem ngay",
    variant: "secondary" as const,
    isActive: true,
    order: 3,
  },
  {
    id: "4",
    title: "Tai nghe Sony WH-1000XM5",
    subtitle: "Âm thanh vượt trội",
    description: "Chống ồn chủ động tốt nhất thế giới",
    image: "/banners/hero-sony.jpg",
    link: "/products/sony-wh-1000xm5",
    buttonText: "Đặt hàng",
    variant: "accent" as const,
    isActive: true,
    order: 4,
  },
] as const;

export const PROMOTION_BANNERS = [
  {
    id: "1",
    title: "Laptop Workstation",
    subtitle: "Giảm đến 25%",
    description: "Dành cho doanh nhân &creator",
    image: "/banners/promo-laptop.jpg",
    link: "/promotions/laptop-sale",
    buttonText: "Xem ngay",
    variant: "primary" as const,
  },
  {
    id: "2",
    title: "Tai nghe Wireless",
    subtitle: "Giảm đến 30%",
    description: "Âm thanh không dây đỉnh cao",
    image: "/banners/promo-headphones.jpg",
    link: "/promotions/headphones-sale",
    buttonText: "Khám phá",
    variant: "secondary" as const,
  },
  {
    id: "3",
    title: "Gaming Gear",
    subtitle: "Giảm đến 40%",
    description: "Trang bị cho game thủ chuyên nghiệp",
    image: "/banners/promo-gaming.jpg",
    link: "/promotions/gaming-sale",
    buttonText: "Mua ngay",
    variant: "accent" as const,
  },
  {
    id: "4",
    title: "Phụ kiện Tech",
    subtitle: "Giảm đến 50%",
    description: "Sạc, cáp, hub, và nhiều hơn nữa",
    image: "/banners/promo-accessories.jpg",
    link: "/promotions/accessories-sale",
    buttonText: "Xem thêm",
    variant: "primary" as const,
  },
] as const;

export const NAV_LINKS = [
  { id: "1", label: "Trang chủ", href: "/" },
  { id: "2", label: "Sản phẩm", href: "/products" },
  { id: "3", label: "Danh mục", href: "/categories" },
  { id: "4", label: "Khuyến mãi", href: "/promotions" },
  { id: "5", label: "Liên hệ", href: "/contact" },
] as const;

export const FOOTER_LINKS = {
  about: [
    { label: "Giới thiệu", href: "/about" },
    { label: "Tuyển dụng", href: "/careers" },
    { label: "Tin tức", href: "/blog" },
    { label: "Chính sách", href: "/policies" },
  ],
  support: [
    { label: "Trung tâm hỗ trợ", href: "/help" },
    { label: "Tra cứu đơn hàng", href: "/track" },
    { label: "Voucher của tôi", href: "/vouchers" },
    { label: "Flash Sale", href: "/flash-sale" },
    { label: "Khuyến mãi", href: "/promotions" },
  ],
  categories: [
    { label: "Điện thoại", href: "/categories/dien-thoai" },
    { label: "Laptop", href: "/categories/laptop" },
    { label: "Tai nghe", href: "/categories/tai-nghe" },
    { label: "Phụ kiện", href: "/categories/phu-kien" },
  ],
} as const;
