export interface HelpArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  content: string; // paragraphs separated by \n\n
  related?: string[];
  updatedAt: string;
}

export interface HelpCategory {
  id: string;
  title: string;
  description: string;
  icon: "ShoppingBag" | "Truck" | "CreditCard" | "RotateCcw" | "User" | "Shield";
  articleSlugs: string[];
}

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: "order",
    title: "Đơn hàng",
    description: "Theo dõi, thay đổi, huỷ đơn",
    icon: "ShoppingBag",
    articleSlugs: ["cach-dat-hang", "theo-doi-don-hang", "huy-don-hang", "thay-doi-don-hang"],
  },
  {
    id: "shipping",
    title: "Vận chuyển",
    description: "Phí ship, thời gian giao",
    icon: "Truck",
    articleSlugs: ["phi-van-chuyen", "thoi-gian-giao-hang", "giao-hang-toi-noi"],
  },
  {
    id: "payment",
    title: "Thanh toán",
    description: "COD, thẻ, trả góp, ví",
    icon: "CreditCard",
    articleSlugs: ["phuong-thuc-thanh-toan", "tra-gop-0", "thanh-toan-khi-nhan-hang"],
  },
  {
    id: "return",
    title: "Đổi trả",
    description: "Đổi trả 30 ngày",
    icon: "RotateCcw",
    articleSlugs: ["chinh-sach-doi-tra", "hoan-tien", "doi-size"],
  },
  {
    id: "account",
    title: "Tài khoản",
    description: "Đăng ký, đăng nhập",
    icon: "User",
    articleSlugs: ["dang-ky-tai-khoan", "quen-mat-khau", "thay-doi-thong-tin"],
  },
  {
    id: "warranty",
    title: "Bảo hành",
    description: "Bảo hành chính hãng",
    icon: "Shield",
    articleSlugs: ["chinh-sach-bao-hanh", "tra-bao-hanh"],
  },
];

export const HELP_ARTICLES: HelpArticle[] = [
  {
    id: "a1",
    slug: "cach-dat-hang",
    title: "Hướng dẫn cách đặt hàng trên TechShop",
    category: "order",
    summary: "Quy trình đặt hàng từ A-Z cho người mới",
    content: `Đặt hàng trên TechShop rất đơn giản, bạn có thể hoàn thành chỉ trong 3 phút.

**Bước 1: Chọn sản phẩm**

Duyệt qua các danh mục hoặc sử dụng thanh tìm kiếm để tìm sản phẩm mong muốn. Click vào sản phẩm để xem chi tiết.

**Bước 2: Thêm vào giỏ hàng**

Tại trang chi tiết sản phẩm, chọn phiên bản (màu sắc, dung lượng), số lượng và click "Thêm vào giỏ hàng".

**Bước 3: Kiểm tra giỏ hàng**

Click vào biểu tượng giỏ hàng ở góc trên bên phải để xem các sản phẩm đã chọn. Tại đây bạn có thể điều chỉnh số lượng hoặc áp dụng mã giảm giá.

**Bước 4: Thanh toán**

Click "Thanh toán", điền thông tin giao hàng, chọn phương thức thanh toán và xác nhận đơn hàng.

**Bước 5: Theo dõi đơn**

Sau khi đặt hàng thành công, bạn sẽ nhận được email xác nhận. Có thể theo dõi trạng thái trong mục "Tài khoản > Đơn hàng của tôi".`,
    updatedAt: "2024-03-15",
  },
  {
    id: "a2",
    slug: "theo-doi-don-hang",
    title: "Cách theo dõi đơn hàng của bạn",
    category: "order",
    summary: "Theo dõi đơn hàng dễ dàng",
    content: `TechShop cung cấp nhiều cách để bạn theo dõi đơn hàng.

**Cách 1: Trang tài khoản**

Đăng nhập và truy cập "Tài khoản > Đơn hàng của tôi". Tại đây hiển thị tất cả đơn hàng với trạng thái chi tiết.

**Cách 2: Tra cứu nhanh**

Truy cập trang "Tra cứu đơn hàng" tại /track, nhập mã đơn và số điện thoại để xem.

**Các trạng thái đơn hàng**

- Chờ xác nhận: Đơn hàng vừa được tạo
- Đã xác nhận: Đã được xử lý, chuẩn bị đóng gói
- Đang đóng gói: Shipper đang chuẩn bị hàng
- Đang giao: Đơn vị vận chuyển đang giao
- Hoàn thành: Đã giao thành công
- Đã huỷ: Đã bị huỷ`,
    updatedAt: "2024-03-10",
  },
  {
    id: "a3",
    slug: "huy-don-hang",
    title: "Hướng dẫn huỷ đơn hàng",
    category: "order",
    summary: "Huỷ đơn khi chưa giao",
    content: `Bạn có thể huỷ đơn hàng trước khi đơn được giao cho đơn vị vận chuyển.

**Các bước huỷ đơn**

1. Vào "Tài khoản > Đơn hàng của tôi"
2. Click vào đơn hàng muốn huỷ
3. Click nút "Huỷ đơn hàng"
4. Chọn lý do huỷ và xác nhận

**Điều kiện huỷ đơn**

- Đơn đang ở trạng thái "Chờ xác nhận" hoặc "Đã xác nhận"
- Chưa thanh toán online hoặc đã thanh toán nhưng chưa giao

**Hoàn tiền**

Nếu đã thanh toán online, tiền sẽ được hoàn về phương thức ban đầu trong 3-7 ngày làm việc.`,
    updatedAt: "2024-03-05",
  },
  {
    id: "a4",
    slug: "thay-doi-don-hang",
    title: "Thay đổi thông tin đơn hàng",
    category: "order",
    summary: "Sửa địa chỉ, số điện thoại",
    content: `Trong một số trường hợp bạn có thể thay đổi thông tin đơn hàng.

**Có thể thay đổi**

- Địa chỉ giao hàng
- Số điện thoại liên hệ
- Ghi chú đơn hàng

**Cách thay đổi**

Vào chi tiết đơn hàng, click "Chỉnh sửa". Lưu ý: chỉ thay đổi được khi đơn chưa được đóng gói.`,
    updatedAt: "2024-02-28",
  },
  {
    id: "a5",
    slug: "phi-van-chuyen",
    title: "Phí vận chuyển và chính sách ship",
    category: "shipping",
    summary: "Chi tiết phí ship theo khu vực",
    content: `TechShop áp dụng chính sách phí vận chuyển minh bạch.

**Phí ship tiêu chuẩn**

- Nội thành HCM, HN: 20.000đ (miễn phí từ 500K)
- Các tỉnh thành khác: 30.000đ (miễn phí từ 1 triệu)
- Vùng sâu vùng xa: Theo giá đơn vị vận chuyển

**Giao hàng nhanh 2h**

Áp dụng nội thành HCM, HN. Phí 50.000đ. Đơn từ 2 triệu miễn phí.

**Miễn phí vận chuyển**

- Đơn từ 500K nội thành
- Đơn từ 1 triệu toàn quốc
- Thành viên Smember: luôn miễn phí`,
    updatedAt: "2024-03-01",
  },
  {
    id: "a6",
    slug: "thoi-gian-giao-hang",
    title: "Thời gian giao hàng dự kiến",
    category: "shipping",
    summary: "Khi nào nhận được hàng?",
    content: `Thời gian giao hàng tuỳ thuộc vào khu vực và phương thức vận chuyển.

**Giao hàng tiêu chuẩn**

- Nội thành HCM, HN: 1-2 ngày
- Tỉnh lân cận: 2-3 ngày
- Tỉnh xa, miền Trung/Tây Nguyên: 3-5 ngày
- Vùng sâu vùng xa: 5-7 ngày

**Giao hàng nhanh 2h**

Nội thành HCM, HN. Đặt trước 14:00 để nhận trong ngày.

**Lưu ý**

- Thời gian tính từ khi đơn được giao cho đơn vị vận chuyển
- Không tính ngày lễ, Chủ nhật
- Đơn flash sale có thể giao chậm hơn do lượng đơn lớn`,
    updatedAt: "2024-02-20",
  },
  {
    id: "a7",
    slug: "phuong-thuc-thanh-toan",
    title: "Các phương thức thanh toán",
    category: "payment",
    summary: "COD, thẻ, ví điện tử, trả góp",
    content: `TechShop hỗ trợ nhiều phương thức thanh toán tiện lợi.

**Thanh toán khi nhận hàng (COD)**

Thanh toán bằng tiền mặt cho shipper khi nhận hàng. Áp dụng toàn quốc.

**Thẻ tín dụng / ghi nợ**

Visa, Mastercard, JCB, Napas. Hỗ trợ trả góp 0% với thẻ tín dụng.

**Ví điện tử**

MoMo, ZaloPay, VNPay, ShopeePay.

**Chuyển khoản ngân hàng**

Hỗ trợ hầu hết ngân hàng tại Việt Nam. Đơn được xử lý nhanh hơn.

**Trả góp 0%**

Qua thẻ tín dụng hoặc công ty tài chính (Home Credit, FE Credit).`,
    updatedAt: "2024-03-12",
  },
  {
    id: "a8",
    slug: "tra-gop-0",
    title: "Hướng dẫn trả góp 0% lãi suất",
    category: "payment",
    summary: "Mua trước trả sau không lãi",
    content: `Trả góp 0% giúp bạn sở hữu sản phẩm yêu thích dễ dàng hơn.

**Điều kiện**

- Đơn hàng từ 3 triệu
- Sở hữu thẻ tín dụng Visa/Mastercard/JCB
- Thẻ còn hiệu lực và đủ hạn mức

**Kỳ hạn**

3, 6, 9, 12 tháng tuỳ ngân hàng.

**Quy trình**

1. Chọn sản phẩm, thêm vào giỏ
2. Tại bước thanh toán, chọn "Trả góp 0%"
3. Chọn ngân hàng và kỳ hạn
4. Hoàn tất đơn hàng

**Lưu ý**

- 0% lãi suất chỉ áp dụng khi thanh toán đúng hạn
- Phí chuyển đổi trả góp có thể áp dụng tuỳ ngân hàng
- Không áp dụng đồng thời với mã giảm giá khác`,
    updatedAt: "2024-03-01",
  },
  {
    id: "a9",
    slug: "thanh-toan-khi-nhan-hang",
    title: "Thanh toán khi nhận hàng (COD)",
    category: "payment",
    summary: "Trả tiền khi nhận được hàng",
    content: `Thanh toán khi nhận hàng (COD) là phương thức phổ biến nhất.

**Cách thức**

Bạn đặt hàng và thanh toán bằng tiền mặt cho nhân viên giao hàng khi nhận được sản phẩm.

**Áp dụng**

Tất cả đơn hàng toàn quốc, trừ một số sản phẩm giá trị cao trên 30 triệu.

**Lưu ý**

- Vui lòng chuẩn bị đúng số tiền
- Có thể kiểm tra hàng trước khi thanh toán
- Đơn hàng sẽ tự động xác nhận sau khi giao thành công`,
    updatedAt: "2024-02-15",
  },
  {
    id: "a10",
    slug: "chinh-sach-doi-tra",
    title: "Chính sách đổi trả 30 ngày",
    category: "return",
    summary: "Đổi trả miễn phí trong 30 ngày",
    content: `TechShop cam kết đổi trả 100% cho khách hàng trong 30 ngày.

**Điều kiện đổi trả**

- Sản phẩm còn nguyên vẹn, chưa qua sử dụng
- Còn đầy đủ hộp, phụ kiện, tem mác
- Có hoá đơn mua hàng

**Trường hợp được đổi trả miễn phí**

- Sản phẩm lỗi từ nhà sản xuất
- Giao sai mẫu, sai màu, sai dung lượng
- Hư hỏng trong quá trình vận chuyển

**Quy trình**

1. Liên hệ hotline 1800 6868 hoặc chat
2. Cung cấp mã đơn hàng, hình ảnh sản phẩm
3. Nhân viên xác nhận và hướng dẫn gửi trả
4. Nhận sản phẩm mới hoặc hoàn tiền trong 3-5 ngày`,
    updatedAt: "2024-03-10",
  },
  {
    id: "a11",
    slug: "hoan-tien",
    title: "Chính sách hoàn tiền",
    category: "return",
    summary: "Khi nào và cách thức hoàn tiền",
    content: `TechShop hỗ trợ hoàn tiền trong các trường hợp cụ thể.

**Thời gian hoàn tiền**

- Thẻ tín dụng: 3-7 ngày làm việc
- Ví điện tử: 1-2 ngày
- Chuyển khoản: 1-3 ngày
- COD: Chuyển khoản ngân hàng

**Trường hợp được hoàn tiền 100%**

- Sản phẩm lỗi
- Giao sai sản phẩm
- Đơn hàng bị huỷ trước khi giao
- Sự cố vận chuyển

**Trường hợp không được hoàn tiền**

- Sản phẩm đã qua sử dụng
- Quá thời hạn đổi trả 30 ngày
- Không có hoá đơn mua hàng`,
    updatedAt: "2024-02-25",
  },
  {
    id: "a12",
    slug: "chinh-sach-bao-hanh",
    title: "Chính sách bảo hành",
    category: "warranty",
    summary: "Bảo hành chính hãng 12-24 tháng",
    content: `Tất cả sản phẩm tại TechShop được bảo hành chính hãng.

**Thời hạn bảo hành**

- Apple: 12 tháng
- Samsung: 12 tháng
- Xiaomi: 12-18 tháng
- Laptop: 12-24 tháng
- Phụ kiện: 6-12 tháng

**Cách thức bảo hành**

1. Mang sản phẩm + hoá đơn đến trung tâm bảo hành
2. Hoặc gửi qua TechShop, chúng tôi hỗ trợ gửi đi và nhận lại

**Điều kiện bảo hành**

- Sản phẩm còn trong thời hạn bảo hành
- Lỗi từ nhà sản xuất
- Tem bảo hành còn nguyên vẹn
- Không bị tác động vật lý từ bên ngoài`,
    updatedAt: "2024-03-05",
  },
  {
    id: "a13",
    slug: "dang-ky-tai-khoan",
    title: "Hướng dẫn đăng ký tài khoản",
    category: "account",
    summary: "Tạo tài khoản nhanh chóng",
    content: `Đăng ký tài khoản TechShop để nhận nhiều ưu đãi.

**Cách đăng ký**

1. Click "Đăng ký" ở góc trên
2. Điền họ tên, email, mật khẩu
3. Xác nhận email
4. Hoàn tất đăng ký

**Lợi ích thành viên**

- Tích điểm Smember đổi quà
- Voucher sinh nhật 500K
- Miễn phí vận chuyển
- Xem lịch sử đơn hàng
- Wishlist, so sánh sản phẩm`,
    updatedAt: "2024-02-10",
  },
  {
    id: "a14",
    slug: "quen-mat-khau",
    title: "Quên mật khẩu — Cách lấy lại",
    category: "account",
    summary: "Reset mật khẩu nhanh chóng",
    content: `Nếu quên mật khẩu, bạn có thể dễ dàng lấy lại.

**Các bước**

1. Click "Đăng nhập"
2. Click "Quên mật khẩu?"
3. Nhập email đã đăng ký
4. Kiểm tra email và click link reset
5. Tạo mật khẩu mới

**Không nhận được email?**

- Kiểm tra thư mục spam
- Đợi 5-10 phút
- Liên hệ hotline 1800 6868 để được hỗ trợ`,
    updatedAt: "2024-02-15",
  },
];

export const getArticleBySlug = (slug: string) =>
  HELP_ARTICLES.find((a) => a.slug === slug);

export const getArticlesByCategory = (categoryId: string) =>
  HELP_ARTICLES.filter((a) => a.category === categoryId);