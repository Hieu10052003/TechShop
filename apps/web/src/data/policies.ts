export interface PolicyDoc {
  slug: string;
  title: string;
  intro: string;
  sections: { heading: string; content: string | string[] }[];
  lastUpdated: string;
}

export const POLICIES: PolicyDoc[] = [
  {
    slug: "terms",
    title: "Điều khoản sử dụng",
    intro:
      "Bằng việc truy cập và sử dụng TechShop, bạn đồng ý tuân thủ các điều khoản dưới đây.",
    lastUpdated: "01/01/2024",
    sections: [
      {
        heading: "1. Chấp nhận điều khoản",
        content:
          "Khi sử dụng website và dịch vụ của TechShop, bạn xác nhận đã đọc, hiểu và đồng ý với tất cả các điều khoản. Nếu không đồng ý, vui lòng không sử dụng dịch vụ.",
      },
      {
        heading: "2. Tài khoản người dùng",
        content: [
          "Bạn phải cung cấp thông tin chính xác khi đăng ký tài khoản.",
          "Bạn chịu trách nhiệm bảo mật mật khẩu và mọi hoạt động dưới tài khoản của mình.",
          "TechShop có quyền khoá tài khoản nếu phát hiện vi phạm.",
        ],
      },
      {
        heading: "3. Đặt hàng và thanh toán",
        content: [
          "Giá sản phẩm hiển thị trên website có thể thay đổi mà không cần báo trước.",
          "Đơn hàng được xác nhận sau khi thanh toán thành công hoặc xác nhận COD.",
          "TechShop có quyền từ chối đơn hàng nếu phát hiện gian lận.",
        ],
      },
      {
        heading: "4. Quyền sở hữu trí tuệ",
        content:
          "Mọi nội dung trên website (hình ảnh, văn bản, logo) thuộc quyền sở hữu của TechShop hoặc được cấp phép. Nghiêm cấm sao chép khi chưa được phép.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Chính sách bảo mật",
    intro:
      "Chúng tôi cam kết bảo vệ thông tin cá nhân của bạn theo chuẩn quốc tế.",
    lastUpdated: "01/01/2024",
    sections: [
      {
        heading: "1. Thông tin thu thập",
        content: [
          "Thông tin cá nhân: họ tên, email, số điện thoại, địa chỉ.",
          "Thông tin thanh toán: được mã hoá theo chuẩn PCI DSS.",
          "Lịch sử giao dịch và hành vi sử dụng.",
        ],
      },
      {
        heading: "2. Mục đích sử dụng",
        content: [
          "Xử lý đơn hàng và giao hàng.",
          "Chăm sóc khách hàng và hỗ trợ sau bán.",
          "Gửi thông tin khuyến mãi (có thể từ chối).",
          "Cải thiện chất lượng dịch vụ.",
        ],
      },
      {
        heading: "3. Bảo mật thông tin",
        content:
          "Chúng tôi áp dụng các biện pháp bảo mật tiên tiến: mã hoá SSL, tường lửa, và giám sát 24/7. Nhân viên chỉ truy cập thông tin khi cần thiết cho công việc.",
      },
      {
        heading: "4. Quyền của khách hàng",
        content: [
          "Yêu cầu xem, sửa, xoá thông tin cá nhân.",
          "Từ chối nhận email marketing.",
          "Khiếu nại về việc sử dụng thông tin sai mục đích.",
        ],
      },
    ],
  },
  {
    slug: "shipping",
    title: "Chính sách vận chuyển",
    intro:
      "TechShop cam kết giao hàng nhanh chóng và an toàn trên toàn quốc.",
    lastUpdated: "15/01/2024",
    sections: [
      {
        heading: "1. Thời gian giao hàng",
        content: [
          "Nội thành TP.HCM & Hà Nội: 2-4 giờ (giao nhanh) hoặc trong ngày.",
          "Ngoại thành TP.HCM & Hà Nội: 24 giờ.",
          "Tỉnh thành khác: 24-72 giờ tuỳ khu vực.",
          "Vùng sâu vùng xa: 3-5 ngày.",
        ],
      },
      {
        heading: "2. Phí vận chuyển",
        content: [
          "Miễn phí cho đơn hàng từ 500.000đ.",
          "Đơn dưới 500K nội thành: 30.000đ.",
          "Đơn dưới 500K ngoại thành/tỉnh: 50.000đ.",
          "Giao nhanh 2h: +50.000đ. Giao nhanh 4h: +30.000đ.",
        ],
      },
      {
        heading: "3. Đơn vị vận chuyển",
        content:
          "GHTK, GHN, J&T Express, Viettel Post. Tuỳ theo khu vực, chúng tôi sẽ chọn đơn vị tối ưu nhất.",
      },
      {
        heading: "4. Theo dõi đơn hàng",
        content:
          "Bạn có thể theo dõi đơn hàng trong mục 'Đơn hàng của tôi' hoặc qua SMS/email được gửi tự động.",
      },
    ],
  },
  {
    slug: "returns",
    title: "Chính sách đổi trả",
    intro:
      "Đổi trả dễ dàng trong 30 ngày với quy trình đơn giản.",
    lastUpdated: "15/01/2024",
    sections: [
      {
        heading: "1. Điều kiện đổi trả",
        content: [
          "Sản phẩm còn nguyên seal, hộp, phụ kiện đầy đủ.",
          "Còn hoá đơn và phiếu bảo hành.",
          "Trong vòng 30 ngày kể từ ngày nhận hàng.",
          "Không trầy xước, không có dấu hiệu sử dụng.",
        ],
      },
      {
        heading: "2. Trường hợp được đổi trả miễn phí",
        content: [
          "Sản phẩm lỗi từ nhà sản xuất.",
          "Giao sai sản phẩm hoặc sai màu/size.",
          "Hàng bị hư hỏng trong quá trình vận chuyển.",
        ],
      },
      {
        heading: "3. Quy trình đổi trả",
        content: [
          "Bước 1: Liên hệ CSKH qua hotline 1800 6868 hoặc email.",
          "Bước 2: Cung cấp hình ảnh + video sản phẩm.",
          "Bước 3: Nhận mã đổi trả và địa chỉ gửi hàng.",
          "Bước 4: Gửi hàng về (miễn phí ship nếu lỗi từ TechShop).",
          "Bước 5: Nhận sản phẩm mới hoặc hoàn tiền trong 3-7 ngày.",
        ],
      },
      {
        heading: "4. Hoàn tiền",
        content:
          "Hoàn tiền 100% qua phương thức thanh toán ban đầu trong 3-7 ngày làm việc sau khi nhận sản phẩm trả về.",
      },
    ],
  },
  {
    slug: "warranty",
    title: "Chính sách bảo hành",
    intro: "Tất cả sản phẩm tại TechShop đều được bảo hành chính hãng.",
    lastUpdated: "01/01/2024",
    sections: [
      {
        heading: "1. Thời hạn bảo hành",
        content: [
          "Apple: 12 tháng (chính hãng VN/A).",
          "Samsung: 12 tháng.",
          "Xiaomi, OPPO, realme: 12 tháng.",
          "Laptop: 12-24 tháng tuỳ hãng.",
          "Phụ kiện: 6-12 tháng.",
        ],
      },
      {
        heading: "2. Phạm vi bảo hành",
        content: [
          "Lỗi phần cứng từ nhà sản xuất.",
          "Lỗi firmware/software do hãng.",
          "Không bảo hành: rơi vỡ, vào nước, tự ý sửa chữa, hao mòn tự nhiên.",
        ],
      },
      {
        heading: "3. Địa điểm bảo hành",
        content: [
          "Tại tất cả cửa hàng TechShop trên toàn quốc.",
          "Trung tâm bảo hành ủy quyền của hãng.",
          "Gửi bảo hành từ xa qua đường bưu điện (có hỗ trợ ship).",
        ],
      },
    ],
  },
  {
    slug: "payment",
    title: "Chính sách thanh toán",
    intro:
      "Đa dạng phương thức thanh toán an toàn và tiện lợi.",
    lastUpdated: "01/01/2024",
    sections: [
      {
        heading: "1. Phương thức thanh toán",
        content: [
          "COD (thanh toán khi nhận hàng).",
          "VNPay QR, MoMo, ZaloPay.",
          "Chuyển khoản ngân hàng (qua QR hoặc ATM).",
          "Thẻ tín dụng/ghi nợ quốc tế (Visa, Mastercard, JCB).",
          "Trả góp 0% qua thẻ tín dụng.",
        ],
      },
      {
        heading: "2. Bảo mật thanh toán",
        content:
          "Mọi giao dịch được mã hoá SSL 256-bit và tuân thủ chuẩn PCI DSS. TechShop không lưu trữ thông tin thẻ của khách hàng.",
      },
      {
        heading: "3. Trả góp 0%",
        content: [
          "Áp dụng cho đơn hàng từ 3 triệu.",
          "Kỳ hạn 6, 9, 12 tháng.",
          "Chỉ áp dụng với thẻ tín dụng.",
          "Không phí chuyển đổi, không phí ẩn.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Chính sách Cookie",
    intro:
      "TechShop sử dụng cookie để cải thiện trải nghiệm của bạn trên website.",
    lastUpdated: "01/01/2024",
    sections: [
      {
        heading: "1. Cookie là gì?",
        content:
          "Cookie là các file văn bản nhỏ được lưu trên thiết bị của bạn khi truy cập website. Chúng giúp chúng tôi nhớ các tuỳ chọn và cải thiện dịch vụ.",
      },
      {
        heading: "2. Các loại cookie chúng tôi sử dụng",
        content: [
          "Cookie cần thiết: đăng nhập, giỏ hàng, thanh toán.",
          "Cookie phân tích: Google Analytics để hiểu hành vi người dùng.",
          "Cookie marketing: hiển thị quảng cáo phù hợp.",
        ],
      },
      {
        heading: "3. Quản lý cookie",
        content:
          "Bạn có thể tắt cookie trong cài đặt trình duyệt. Tuy nhiên, một số tính năng có thể không hoạt động.",
      },
    ],
  },
];

export const getPolicyBySlug = (slug: string): PolicyDoc | undefined =>
  POLICIES.find((p) => p.slug === slug);