export interface Voucher {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: number;
  type: "percent" | "fixed" | "shipping";
  minOrder: number;
  maxDiscount?: number;
  expiresAt: string;
  category: string;
  status: "available" | "used" | "expired";
  iconColor: "rose" | "blue" | "amber" | "emerald" | "purple";
  scope: "all" | string[]; // category slugs
}

export const MY_VOUCHERS: Voucher[] = [
  {
    id: "v1",
    code: "WELCOME200",
    title: "Voucher chào mừng thành viên mới",
    description: "Giảm ngay 200.000đ cho đơn hàng đầu tiên từ 1 triệu",
    discount: 200000,
    type: "fixed",
    minOrder: 1000000,
    expiresAt: "2024-12-31",
    category: "Tất cả",
    status: "available",
    iconColor: "rose",
    scope: "all",
  },
  {
    id: "v2",
    code: "FREESHIP500",
    title: "Miễn phí vận chuyển",
    description: "Free ship cho đơn từ 500K nội thành HCM, HN",
    discount: 30000,
    type: "shipping",
    minOrder: 500000,
    expiresAt: "2024-06-30",
    category: "Vận chuyển",
    status: "available",
    iconColor: "emerald",
    scope: "all",
  },
  {
    id: "v3",
    code: "IPHONE300K",
    title: "Voucher iPhone Series",
    description: "Giảm 300.000đ cho đơn từ 20 triệu áp dụng cho iPhone",
    discount: 300000,
    type: "fixed",
    minOrder: 20000000,
    expiresAt: "2024-04-30",
    category: "Điện thoại",
    status: "available",
    iconColor: "blue",
    scope: ["dien-thoai"],
  },
  {
    id: "v4",
    code: "LAPTOP5",
    title: "Laptop giảm 5%",
    description: "Giảm 5% tối đa 1 triệu cho đơn laptop từ 15 triệu",
    discount: 5,
    type: "percent",
    minOrder: 15000000,
    maxDiscount: 1000000,
    expiresAt: "2024-05-15",
    category: "Laptop",
    status: "available",
    iconColor: "purple",
    scope: ["laptop"],
  },
  {
    id: "v5",
    code: "MEMBER15",
    title: "Smember giảm 15%",
    description: "Độc quyền cho thành viên Smember — giảm 15% tối đa 500K",
    discount: 15,
    type: "percent",
    minOrder: 1000000,
    maxDiscount: 500000,
    expiresAt: "2024-07-31",
    category: "Tất cả",
    status: "available",
    iconColor: "amber",
    scope: "all",
  },
  {
    id: "v6",
    code: "STUDENT100K",
    title: "Sinh viên giảm 100K",
    description: "Xác thực sinh viên giảm ngay 100K cho đơn từ 500K",
    discount: 100000,
    type: "fixed",
    minOrder: 500000,
    expiresAt: "2024-12-31",
    category: "Tất cả",
    status: "available",
    iconColor: "blue",
    scope: "all",
  },
  // Used
  {
    id: "v7",
    code: "FLASH50",
    title: "Flash sale 50%",
    description: "Giảm 50% cho phụ kiện Apple — Đã sử dụng",
    discount: 50,
    type: "percent",
    minOrder: 500000,
    maxDiscount: 200000,
    expiresAt: "2024-03-15",
    category: "Phụ kiện",
    status: "used",
    iconColor: "rose",
    scope: ["phu-kien"],
  },
  // Expired
  {
    id: "v8",
    code: "SPRING2024",
    title: "Khuyến mãi mùa xuân",
    description: "Giảm 200K đơn từ 2 triệu — Đã hết hạn",
    discount: 200000,
    type: "fixed",
    minOrder: 2000000,
    expiresAt: "2024-03-31",
    category: "Tất cả",
    status: "expired",
    iconColor: "emerald",
    scope: "all",
  },
  {
    id: "v9",
    code: "AUDIO100K",
    title: "Tai nghe giảm 100K",
    description: "Giảm 100K cho đơn từ 1 triệu — Đã hết hạn",
    discount: 100000,
    type: "fixed",
    minOrder: 1000000,
    expiresAt: "2024-02-29",
    category: "Tai nghe",
    status: "expired",
    iconColor: "purple",
    scope: ["tai-nghe"],
  },
];

export const COLOR_MAP: Record<Voucher["iconColor"], string> = {
  rose: "from-rose-500 to-pink-500",
  blue: "from-blue-500 to-cyan-500",
  amber: "from-amber-500 to-orange-500",
  emerald: "from-emerald-500 to-teal-500",
  purple: "from-violet-500 to-purple-500",
};