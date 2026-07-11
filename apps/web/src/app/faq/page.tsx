"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  Search,
  MessageCircle,
  Phone,
  Mail,
  ShoppingCart,
  Truck,
  RefreshCcw,
  CreditCard,
  Shield,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQGroup {
  id: string;
  label: string;
  icon: React.ElementType;
  items: FAQItem[];
}

const FAQS: FAQGroup[] = [
  {
    id: "order",
    label: "Đơn hàng",
    icon: ShoppingCart,
    items: [
      {
        question: "Làm sao để theo dõi đơn hàng của tôi?",
        answer:
          "Bạn có thể theo dõi đơn hàng bằng cách đăng nhập vào tài khoản và vào mục 'Đơn hàng của tôi' trong trang cá nhân. Tại đây bạn sẽ thấy trạng thái chi tiết của từng đơn hàng, bao gồm: chờ xác nhận, đã xác nhận, đang chuẩn bị, đang giao, và hoàn tất.",
      },
      {
        question: "Tôi có thể huỷ đơn hàng không?",
        answer:
          "Bạn có thể huỷ đơn hàng khi đơn ở trạng thái 'Chờ xác nhận' hoặc 'Đã xác nhận'. Sau khi đơn chuyển sang 'Đang chuẩn bị', vui lòng liên hệ CSKH để được hỗ trợ.",
      },
      {
        question: "Đơn hàng của tôi đã đặt 3 ngày rồi, khi nào nhận được?",
        answer:
          "Đơn nội thành TP.HCM & Hà Nội: giao trong 2-4 giờ. Đơn ngoại thành & tỉnh: 24-72 giờ tuỳ khu vực. Bạn có thể liên hệ hotline 1800 6868 để được hỗ trợ kiểm tra.",
      },
    ],
  },
  {
    id: "shipping",
    label: "Vận chuyển",
    icon: Truck,
    items: [
      {
        question: "Phí vận chuyển được tính như thế nào?",
        answer:
          "Miễn phí vận chuyển cho đơn hàng từ 500.000đ. Đơn dưới 500K: phí 30.000đ nội thành và 50.000đ ngoại thành/tỉnh. Phí có thể thay đổi tuỳ chương trình khuyến mãi.",
      },
      {
        question: "TechShop có giao hàng toàn quốc không?",
        answer:
          "Có, chúng tôi giao hàng toàn quốc thông qua các đơn vị vận chuyển uy tín như GHTK, GHN, J&T Express, Viettel Post.",
      },
      {
        question: "Có giao hàng nhanh trong ngày không?",
        answer:
          "Có. Tại TP.HCM và Hà Nội, bạn có thể chọn giao hàng nhanh 2h (phí 50.000đ) hoặc 4h (phí 30.000đ). Áp dụng cho đơn đặt trước 14h.",
      },
    ],
  },
  {
    id: "return",
    label: "Đổi trả",
    icon: RefreshCcw,
    items: [
      {
        question: "Chính sách đổi trả như thế nào?",
        answer:
          "Đổi trả miễn phí trong 30 ngày với sản phẩm lỗi từ nhà sản xuất. Sản phẩm còn nguyên seal, hộp, không trầy xước. Hoàn tiền 100% nếu sản phẩm không đúng mô tả.",
      },
      {
        question: "Sản phẩm khuyến mãi có được đổi trả không?",
        answer:
          "Có. Sản phẩm khuyến mãi vẫn được áp dụng chính sách đổi trả như sản phẩm thường.",
      },
    ],
  },
  {
    id: "payment",
    label: "Thanh toán",
    icon: CreditCard,
    items: [
      {
        question: "TechShop hỗ trợ những phương thức thanh toán nào?",
        answer:
          "Chúng tôi hỗ trợ: COD (thanh toán khi nhận hàng), VNPay QR, MoMo, ZaloPay, chuyển khoản ngân hàng, thẻ tín dụng/ghi nợ (Visa, Mastercard, JCB), và trả góp 0% qua thẻ tín dụng.",
      },
      {
        question: "Trả góp 0% được áp dụng khi nào?",
        answer:
          "Trả góp 0% qua thẻ tín dụng áp dụng cho đơn từ 3 triệu, kỳ hạn 6-12 tháng. Vui lòng liên hệ CSKH để được hướng dẫn chi tiết.",
      },
    ],
  },
  {
    id: "warranty",
    label: "Bảo hành",
    icon: Shield,
    items: [
      {
        question: "Sản phẩm có bảo hành không?",
        answer:
          "Tất cả sản phẩm đều được bảo hành chính hãng từ 6-24 tháng tuỳ sản phẩm. Bạn có thể kiểm tra thời hạn bảo hành trong mô tả chi tiết sản phẩm.",
      },
      {
        question: "Bảo hành ở đâu?",
        answer:
          "Bảo hành tại tất cả cửa hàng TechShop trên toàn quốc hoặc tại trung tâm bảo hành ủy quyền của hãng. Mang theo hoá đơn và phiếu bảo hành.",
      },
    ],
  },
];

export default function FAQPage() {
  const [activeGroup, setActiveGroup] = React.useState<string>("all");
  const [openItems, setOpenItems] = React.useState<Set<string>>(new Set());
  const [search, setSearch] = React.useState("");

  const filteredGroups = React.useMemo(() => {
    if (activeGroup !== "all") {
      return FAQS.filter((g) => g.id === activeGroup);
    }
    return FAQS;
  }, [activeGroup]);

  const matchesSearch = (item: FAQItem) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q)
    );
  };

  const toggleItem = (key: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const totalCount = FAQS.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        {/* Header */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="h-3 w-3" />
            Trợ giúp
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
            Câu hỏi thường gặp
          </h1>
          <p className="text-sm text-zinc-500 mt-2">
            {totalCount} câu hỏi phổ biến được cập nhật mới nhất
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
            <input
              type="search"
              placeholder="Tìm câu hỏi của bạn..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-2xl bg-white border border-zinc-200 focus:border-primary focus:outline-none text-sm shadow-sm"
              aria-label="Tìm câu hỏi"
            />
          </div>
        </div>

        {/* Group tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto scrollbar-hide pb-1">
          <button
            onClick={() => setActiveGroup("all")}
            className={cn(
              "shrink-0 h-10 px-4 rounded-full text-sm font-bold transition-colors flex items-center gap-2",
              activeGroup === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-white border border-zinc-200 text-zinc-700 hover:border-primary"
            )}
          >
            Tất cả ({totalCount})
          </button>
          {FAQS.map((g) => {
            const Icon = g.icon;
            return (
              <button
                key={g.id}
                onClick={() => setActiveGroup(g.id)}
                className={cn(
                  "shrink-0 h-10 px-4 rounded-full text-sm font-bold transition-colors flex items-center gap-2",
                  activeGroup === g.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-white border border-zinc-200 text-zinc-700 hover:border-primary"
                )}
              >
                <Icon className="h-4 w-4" />
                {g.label}
              </button>
            );
          })}
        </div>

        {/* FAQ list */}
        <div className="max-w-3xl mx-auto space-y-6">
          {filteredGroups.map((group) => {
            const matchedItems = group.items.filter(matchesSearch);
            if (matchedItems.length === 0) return null;
            const Icon = group.icon;
            return (
              <section key={group.id}>
                <h2 className="text-sm font-black uppercase tracking-wider text-zinc-700 mb-3 flex items-center gap-2">
                  <Icon className="h-4 w-4 text-primary" />
                  {group.label}
                </h2>
                <div className="space-y-2">
                  {matchedItems.map((item, i) => {
                    const key = `${group.id}-${i}`;
                    const isOpen = openItems.has(key);
                    return (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="rounded-2xl bg-white border border-zinc-100 overflow-hidden hover:border-primary/30 transition-colors"
                      >
                        <button
                          onClick={() => toggleItem(key)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center gap-3 p-4 md:p-5 text-left"
                        >
                          <span className="flex-1 text-sm md:text-base font-bold text-zinc-900">
                            {item.question}
                          </span>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 shrink-0 text-zinc-400 transition-transform",
                              isOpen && "rotate-180 text-primary"
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="px-4 md:px-5 pb-4 md:pb-5 pt-0 text-sm text-zinc-600 leading-relaxed border-t border-zinc-100 pt-3">
                                {item.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="max-w-3xl mx-auto mt-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-6 md:p-8 text-center"
          >
            <h3 className="text-xl md:text-2xl font-black tracking-tight">
              Không tìm thấy câu trả lời?
            </h3>
            <p className="text-primary-foreground/85 mt-2 text-sm">
              Đội ngũ CSKH luôn sẵn sàng hỗ trợ bạn 24/7
            </p>
            <div className="flex flex-wrap gap-2 justify-center mt-5">
              <Button asChild variant="outline" className="rounded-xl bg-white text-primary border-white hover:bg-white/95 font-bold">
                <Link href="/contact">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Gửi tin nhắn
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-xl bg-white/10 border-white/20 text-white hover:bg-white/20 font-bold">
                <a href="tel:18006868">
                  <Phone className="h-4 w-4 mr-2" />
                  Gọi 1800 6868
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}