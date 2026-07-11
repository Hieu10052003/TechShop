import type { Order, OrderStatus, PaymentMethod, Address } from "@/types";

const PAYMENT_METHODS: PaymentMethod[] = [
  { id: "cod", name: "Thanh toán khi nhận hàng (COD)", icon: "Wallet" },
  { id: "vnpay", name: "VNPay QR", icon: "CreditCard" },
  { id: "momo", name: "Ví MoMo", icon: "Smartphone" },
  { id: "bank", name: "Chuyển khoản ngân hàng", icon: "Building2" },
  { id: "card", name: "Thẻ tín dụng/Ghi nợ", icon: "CreditCard" },
];

const DEFAULT_ADDRESS: Address = {
  id: "addr-default",
  fullName: "Nguyễn Văn A",
  phone: "0987654321",
  street: "Số 12 Nguyễn Huệ",
  ward: "Phường Bến Nghé",
  district: "Quận 1",
  city: "TP. Hồ Chí Minh",
  isDefault: true,
};

/**
 * Mock orders cho trang /account/orders
 * Trong thực tế sẽ được thay bằng API call.
 */
const STATUS_FLOW: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipping",
  "delivered",
];

function makeOrder(
  id: string,
  code: string,
  date: string,
  status: OrderStatus,
  items: { name: string; image: string; quantity: number; price: number; slug: string }[],
  paymentMethodId: string,
  daysFromNow: number = 0
): Order {
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return {
    id,
    userId: "user-1",
    items: items.map((item, idx) => ({
      id: `${id}-${idx}`,
      product: {
        id: idx.toString(),
        name: item.name,
        slug: item.slug,
        description: "",
        shortDescription: "",
        price: item.price,
        originalPrice: item.price,
        discount: 0,
        rating: 5,
        reviewCount: 0,
        images: [item.image],
        category: { id: "1", name: "Điện thoại", slug: "dien-thoai", icon: "", image: "", productCount: 0 },
        brand: { id: "1", name: "Apple", slug: "apple", logo: "", country: "Mỹ", productCount: 0 },
        stock: 99,
        isFeatured: false,
        isFlashSale: false,
        isNew: false,
        tags: [],
        specs: [],
        createdAt: date,
        updatedAt: date,
      },
      quantity: item.quantity,
    })),
    totalAmount: total,
    status,
    shippingAddress: DEFAULT_ADDRESS,
    paymentMethod: PAYMENT_METHODS.find((p) => p.id === paymentMethodId) ?? PAYMENT_METHODS[0],
    createdAt: date,
    updatedAt: date,
  };
}

export const MOCK_ORDERS: Order[] = [
  makeOrder(
    "ord-001",
    "TS24011501",
    new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    "shipping",
    [
      {
        name: "iPhone 15 Pro Max 256GB",
        image: "https://images.unsplash.com/photo-1696446702239-e3fa8c7e9c98?w=200&q=80",
        quantity: 1,
        price: 29990000,
        slug: "iphone-15-pro-max-256gb",
      },
      {
        name: "AirPods Pro 2 USB-C",
        image: "https://images.unsplash.com/photo-1606220838315-056192d5e927?w=200&q=80",
        quantity: 1,
        price: 5490000,
        slug: "airpods-pro-2-usb-c",
      },
    ],
    "vnpay"
  ),
  makeOrder(
    "ord-002",
    "TS24011002",
    new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    "delivered",
    [
      {
        name: "MacBook Pro 14 inch M3 Pro",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&q=80",
        quantity: 1,
        price: 49990000,
        slug: "macbook-pro-14-m3-pro",
      },
    ],
    "card"
  ),
  makeOrder(
    "ord-003",
    "TS24010503",
    new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    "delivered",
    [
      {
        name: "Sony WH-1000XM5",
        image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=200&q=80",
        quantity: 1,
        price: 7990000,
        slug: "sony-wh-1000xm5",
      },
      {
        name: "Logitech G Pro X Superlight 2",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=200&q=80",
        quantity: 1,
        price: 3490000,
        slug: "logitech-g-pro-x-superlight-2",
      },
      {
        name: "JBL Charge 5",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&q=80",
        quantity: 1,
        price: 3990000,
        slug: "jbl-charge-5",
      },
    ],
    "momo"
  ),
  makeOrder(
    "ord-004",
    "TS24010104",
    new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    "cancelled",
    [
      {
        name: "Dell XPS 15 9530",
        image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=200&q=80",
        quantity: 1,
        price: 59990000,
        slug: "dell-xps-15-9530",
      },
    ],
    "cod"
  ),
  makeOrder(
    "ord-005",
    "TS24012505",
    new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString(),
    "confirmed",
    [
      {
        name: "Apple Watch Series 9",
        image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=200&q=80",
        quantity: 2,
        price: 9490000,
        slug: "apple-watch-series-9",
      },
    ],
    "vnpay"
  ),
];

export const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; color: string; description: string }
> = {
  pending: {
    label: "Chờ xác nhận",
    color: "bg-amber-50 text-amber-700 ring-amber-200",
    description: "Đơn hàng đang chờ shop xác nhận",
  },
  confirmed: {
    label: "Đã xác nhận",
    color: "bg-blue-50 text-blue-700 ring-blue-200",
    description: "Đơn hàng đã được xác nhận",
  },
  processing: {
    label: "Đang chuẩn bị",
    color: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    description: "Đang chuẩn bị hàng",
  },
  shipping: {
    label: "Đang giao",
    color: "bg-cyan-50 text-cyan-700 ring-cyan-200",
    description: "Đơn hàng đang trên đường giao",
  },
  delivered: {
    label: "Hoàn tất",
    color: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    description: "Đã giao thành công",
  },
  cancelled: {
    label: "Đã huỷ",
    color: "bg-zinc-100 text-zinc-600 ring-zinc-200",
    description: "Đơn hàng đã bị huỷ",
  },
};

export const STATUS_FLOW_ORDER = STATUS_FLOW;