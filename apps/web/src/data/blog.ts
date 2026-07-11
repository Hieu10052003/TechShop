export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // markdown-ish (rendered by paragraph)
  image: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: number; // minutes
  tags: string[];
  featured?: boolean;
}

export const BLOG_CATEGORIES = [
  "Tất cả",
  "Đánh giá",
  "Hướng dẫn",
  "Tin tức",
  "Khuyến mãi",
  "So sánh",
  "Mẹo hay",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "iphone-15-pro-max-danh-gia-chi-tiet",
    title: "Đánh giá chi tiết iPhone 15 Pro Max: Có đáng để nâng cấp?",
    excerpt:
      "iPhone 15 Pro Max là flagship mới nhất của Apple với khung titanium, chip A17 Pro và cổng USB-C. Bài đánh giá toàn diện sau 30 ngày sử dụng.",
    content: `iPhone 15 Pro Max đánh dấu bước ngoặt lớn của Apple khi chuyển từ khung thép không gỉ sang titanium, mang đến trọng lượng nhẹ hơn đáng kể. Sau 30 ngày sử dụng thực tế, đây là những đánh giá chi tiết nhất.

**Thiết kế và màn hình**

Khung titanium không chỉ nhẹ hơn mà còn cho cảm giác cầm nắm thoải mái hơn. Màn hình 6.7 inch Super Retina XDR với ProMotion 120Hz vẫn là chuẩn mực của ngành.

**Hiệu năng**

Chip A17 Pro là chip 3nm đầu tiên trên smartphone, mang lại hiệu năng vượt trội trong cả tác vụ hàng ngày lẫn gaming AAA như Resident Evil Village.

**Camera**

Camera 48MP với ống kính tetraprism mới cho phép zoom quang 5x — một bước tiến lớn so với 3x trên thế hệ trước.

**Pin và sạc**

Pin 4422mAh cho thời lượng sử dụng thoải mái một ngày. Cổng USB-C cuối cùng đã thay thế Lightning, mở ra hệ sinh thái sạc chung.

**Kết luận**

Với mức giá 37.990.000đ cho bản 256GB, iPhone 15 Pro Max xứng đáng là flagship hàng đầu hiện nay. Đặc biệt phù hợp với người dùng chuyên nghiệp cần hiệu năng cao và camera tốt.`,
    image:
      "https://images.unsplash.com/photo-1592286927505-1def25115558?w=1200&q=80",
    category: "Đánh giá",
    author: {
      name: "Nguyễn Minh Khoa",
      role: "Tech Reviewer",
      avatar: "https://i.pravatar.cc/100?img=12",
    },
    publishedAt: "2024-03-15",
    readTime: 8,
    tags: ["iPhone", "Apple", "Flagship"],
    featured: true,
  },
  {
    id: "2",
    slug: "macbook-pro-m3-co-dang-mua-2024",
    title: "MacBook Pro M3 Pro: Có đáng mua trong năm 2024?",
    excerpt:
      "Chip M3 Pro mang đến hiệu năng đồ hoạ vượt trội. Bài viết so sánh với M2 Pro và tư vấn cấu hình phù hợp.",
    content: `MacBook Pro M3 Pro là bản nâng cấp đáng giá nếu bạn đến từ các thế hệ Intel hoặc M1. Với người dùng M2 Pro, câu trả lời phụ thuộc vào nhu cầu cụ thể.

**Hiệu năng CPU**

Theo benchmark Geekbench 6, M3 Pro nhanh hơn khoảng 20% so với M2 Pro trong tác vụ đa nhân, đủ để chạy mượt mà các phần mềm như Final Cut Pro, Logic Pro.

**GPU mạnh mẽ**

GPU 18 nhân của M3 Pro hỗ trợ ray tracing phần cứng, mang đến trải nghiệm game AAA và render 3D tốt hơn.

**Giá cả**

Mức giá khởi điểm 49.990.000đ cho bản 14 inch M3 Pro 18GB RAM / 512GB SSD. So với M2 Pro ra mắt cùng thời điểm, giá không đổi nhưng hiệu năng tăng 20-30%.

**Tư vấn cấu hình**

- Content creator: M3 Pro 18GB RAM
- Developer: M3 Pro 36GB RAM
- Designer 3D: M3 Max 36GB RAM trở lên`,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=80",
    category: "Đánh giá",
    author: {
      name: "Trần Văn Long",
      role: "Senior Editor",
      avatar: "https://i.pravatar.cc/100?img=33",
    },
    publishedAt: "2024-03-10",
    readTime: 6,
    tags: ["MacBook", "Apple", "Laptop"],
  },
  {
    id: "3",
    slug: "cach-chon-tai-nghe-bluetooth-tot",
    title: "Hướng dẫn chọn tai nghe bluetooth phù hợp với bạn",
    excerpt:
      "Từ tai nghe in-ear, on-ear đến over-ear, từ budget đến flagship. Bài viết giúp bạn chọn được sản phẩm phù hợp nhất.",
    content: `Thị trường tai nghe bluetooth hiện nay rất đa dạng với hàng trăm mẫu mã từ nhiều thương hiệu. Để chọn được sản phẩm phù hợp, bạn cần xác định rõ nhu cầu.

**Các dạng tai nghe**

- In-ear (nhét tai): Nhỏ gọn, di động, phù hợp tập gym
- On-ear: Gọn nhẹ, âm thanh cân bằng
- Over-ear: Âm thanh tốt nhất, pin lâu

**Tiêu chí chọn**

1. Mục đích sử dụng: nghe nhạc, gaming, làm việc
2. Thời lượng pin (tối thiểu 20 giờ)
3. Chống ồn chủ động (ANC)
4. Codec hỗ trợ: SBC, AAC, aptX, LDAC
5. Comfort khi đeo lâu

**Gợi ý theo tầm giá**

- Dưới 1 triệu: SoundPEATS, QCY
- 1-3 triệu: Sony, JBL, Soundcore
- 3-7 triệu: AirPods, Sony WF
- Trên 7 triệu: AirPods Max, Sony WH-1000XM5`,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80",
    category: "Hướng dẫn",
    author: {
      name: "Lê Thị Hoa",
      role: "Audio Expert",
      avatar: "https://i.pravatar.cc/100?img=47",
    },
    publishedAt: "2024-03-05",
    readTime: 5,
    tags: ["Tai nghe", "Bluetooth", "Hướng dẫn"],
  },
  {
    id: "4",
    slug: "galaxy-s24-ultra-dinh-cao-android",
    title: "Galaxy S24 Ultra: Đỉnh cao của Android năm 2024?",
    excerpt:
      "Samsung Galaxy S24 Ultra trang bị Snapdragon 8 Gen 3, camera 200MP và Galaxy AI. Đánh giá chi tiết sau 2 tuần sử dụng.",
    content: `Samsung Galaxy S24 Ultra là smartphone Android cao cấp nhất hiện nay với nhiều cải tiến đáng chú ý.

**Thiết kế**

Khung titanium mới giúp máy nhẹ hơn 10g so với S23 Ultra. Màn hình 6.8 inch Dynamic AMOLED 2X với độ sáng 2.600 nits — sáng nhất thị trường.

**Galaxy AI**

Điểm nhấn lớn nhất là bộ tính năng AI: Live Translate, Generative Edit, Circle to Search... AI hoạt động mượt mà và thực sự hữu ích.

**Camera**

Camera chính 200MP với cảm biến lớn hơn, zoom quang 5x và 3x, chụp đêm tốt hơn rõ rệt.

**Pin**

Pin 5.000mAh cho thời lượng sử dụng 1.5 ngày thoải mái với sử dụng hỗn hợp.

**So với iPhone 15 Pro Max**

S24 Ultra thắng về: zoom, màn hình, AI features
iPhone 15 Pro Max thắng về: hiệu năng, video, ecosystem`,
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=1200&q=80",
    category: "Đánh giá",
    author: {
      name: "Phạm Đức Anh",
      role: "Mobile Editor",
      avatar: "https://i.pravatar.cc/100?img=22",
    },
    publishedAt: "2024-02-28",
    readTime: 7,
    tags: ["Samsung", "Galaxy", "Android"],
  },
  {
    id: "5",
    slug: "flash-sale-thang-3-2024",
    title: "Flash Sale tháng 3: Giảm đến 50% toàn bộ phụ kiện",
    excerpt:
      "Đợt flash sale lớn nhất năm với hàng nghìn sản phẩm giảm giá sốc. Cập nhật danh sách deal hot nhất mỗi ngày.",
    content: `Đợt flash sale tháng 3 là cơ hội tốt nhất trong năm để sở hữu các sản phẩm công nghệ với mức giá ưu đãi.

**Lịch flash sale**

- 12:00 - 14:00 hàng ngày: Phụ kiện, cáp sạc
- 18:00 - 20:00: Tai nghe, loa
- 21:00 - 23:00: Laptop, máy tính bảng

**Top deal đáng chú ý**

1. AirPods Pro 2: 4.990.000đ (giảm 500K)
2. Sony WH-1000XM5: 6.990.000đ (giảm 1 triệu)
3. MacBook Air M2: 22.990.000đ (giảm 3 triệu)
4. iPad Air M2: 13.990.000đ (giảm 2 triệu)
5. Galaxy Buds Pro 2: 3.490.000đ (giảm 500K)

**Mẹo săn deal**

- Đăng ký nhận thông báo trước 24h
- Thêm vào giỏ hàng sẵn
- Chuẩn bị sẵn phương thức thanh toán
- Đăng nhập trước giờ mở bán 5 phút`,
    image:
      "https://images.unsplash.com/photo-1607082350821-244ce0a0b5a5?w=1200&q=80",
    category: "Khuyến mãi",
    author: {
      name: "TechShop Team",
      role: "Marketing",
      avatar: "https://i.pravatar.cc/100?img=5",
    },
    publishedAt: "2024-02-20",
    readTime: 4,
    tags: ["Flash sale", "Khuyến mãi", "Deal"],
  },
  {
    id: "6",
    slug: "so-sanh-airpods-pro-2-vs-sony-wf-1000xm5",
    title: "So sánh AirPods Pro 2 vs Sony WF-1000XM5: Kẻ tám lạng người nửa cân",
    excerpt:
      "Hai flagship true-wireless hàng đầu 2024. So sánh chi tiết về chất âm, chống ồn, pin và độ thoải mái.",
    content: `Cuộc chiến giữa AirPods Pro 2 (USB-C) và Sony WF-1000XM5 vẫn là đề tài nóng. Cả hai đều là lựa chọn hàng đầu nhưng phù hợp với đối tượng khác nhau.

**Chống ồn**

Sony WF-1000XM5: 9.5/10 - chống ồn tốt nhất phân khúc
AirPods Pro 2: 9/10 - rất tốt với iPhone

**Chất âm**

Sony: Bass sâu, mid rõ, treble chi tiết, codec LDAC cho Android
AirPods: Âm thanh cân bằng, tối ưu cho Apple Music

**Pin**

Sony: 8h + 16h case
AirPods: 6h + 18h case

**Kết nối**

Sony: Đa thiết bị, multipoint
AirPods: Tốt nhất với iPhone, Mac

**Kết luận**

Chọn Sony nếu bạn dùng Android hoặc muốn chất âm tốt nhất
Chọn AirPods nếu bạn trong hệ sinh thái Apple`,
    image:
      "https://images.unsplash.com/photo-1606220838315-056192d5e927?w=1200&q=80",
    category: "So sánh",
    author: {
      name: "Lê Thị Hoa",
      role: "Audio Expert",
      avatar: "https://i.pravatar.cc/100?img=47",
    },
    publishedAt: "2024-02-15",
    readTime: 6,
    tags: ["AirPods", "Sony", "Tai nghe", "So sánh"],
  },
  {
    id: "7",
    slug: "10-meo-tang-pin-iphone",
    title: "10 mẹo tăng thời lượng pin iPhone đến 30%",
    excerpt:
      "Tổng hợp 10 mẹo đơn giản giúp kéo dài thời lượng pin iPhone mà không cần jailbreak hay cài thêm ứng dụng.",
    content: `Pin iPhone luôn là vấn đề được quan tâm. Dưới đây là 10 mẹo đã được kiểm chứng giúp tăng thời lượng pin đáng kể.

1. **Tắt 5G khi không cần**: Chuyển về 4G/LTE tiết kiệm 20-30% pin
2. **Bật Dark Mode**: Tiết kiệm 10-15% pin trên màn hình OLED
3. **Giảm độ sáng màn hình**: Auto-brightness hoặc giảm thủ công
4. **Tắt Background App Refresh**: Cho apps không cần thiết
5. **Tắt Location Services**: Cho apps không dùng vị trí
6. **Bật Low Power Mode**: Khi pin dưới 20%
7. **Tắt Push Mail**: Chuyển sang Fetch mỗi 30 phút
8. **Xoá widgets không dùng**: Widgets liên tục refresh ngầm
9. **Tắt Airdrop, Bluetooth khi không dùng**: Tiết kiệm 5-10%
10. **Cập nhật iOS mới nhất**: Apple thường tối ưu pin

**Kết quả thực tế**

Áp dụng tất cả các mẹo trên, người dùng có thể kéo dài thời gian sử dụng thêm 20-30% so với bình thường.`,
    image:
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=1200&q=80",
    category: "Mẹo hay",
    author: {
      name: "Nguyễn Minh Khoa",
      role: "Tech Reviewer",
      avatar: "https://i.pravatar.cc/100?img=12",
    },
    publishedAt: "2024-02-10",
    readTime: 4,
    tags: ["iPhone", "Mẹo", "Pin"],
  },
  {
    id: "8",
    slug: "ra-mat-iphone-16-tin-don",
    title: "Tin đồn iPhone 16: Thiết kế mới, chip A18, camera nâng cấp",
    excerpt:
      "Tổng hợp tất cả tin đồn về iPhone 16 series dự kiến ra mắt tháng 9/2024. Những thay đổi đáng mong đợi.",
    content: `iPhone 16 series dự kiến ra mắt vào tháng 9/2024 với nhiều thay đổi đáng chú ý. Dưới đây là tổng hợp các tin đồn đáng tin cậy nhất.

**Thiết kế**

- Kích thước mới: iPhone 16 Plus có màn 6.7", iPhone 16 Pro Max lên đến 6.9"
- Nút Action Button trên toàn bộ dòng
- Nút Capture mới cho camera
- Mặt lưng kính nhám mới

**Chip A18 / A18 Pro**

- Tiến trình 3nm thế hệ 2 của TSMC
- Neural Engine mạnh hơn 30%
- Tối ưu cho Apple Intelligence

**Camera**

- iPhone 16 Pro: ống kính tetraprism 5x
- Cảm biến chính 48MP thế hệ mới
- Quay video 8K có thể được hỗ trợ

**Giá dự kiến**

Giữ nguyên so với iPhone 15 series. Bản Pro Max cao nhất có thể lên đến 50 triệu cho bản 1TB.

**Có nên chờ?**

Nếu bạn đang dùng iPhone 13 trở lên, nên chờ iPhone 16. Nếu dùng iPhone 14/15, có thể nâng cấp luôn.`,
    image:
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=1200&q=80",
    category: "Tin tức",
    author: {
      name: "TechShop Team",
      role: "Editor",
      avatar: "https://i.pravatar.cc/100?img=5",
    },
    publishedAt: "2024-02-05",
    readTime: 5,
    tags: ["iPhone", "Apple", "Tin đồn"],
  },
];

export const getBlogBySlug = (slug: string) =>
  BLOG_POSTS.find((p) => p.slug === slug);

export const getFeaturedPost = () => BLOG_POSTS.find((p) => p.featured);

export const getRelatedPosts = (currentSlug: string, limit = 3) => {
  const current = BLOG_POSTS.find((p) => p.slug === currentSlug);
  if (!current) return BLOG_POSTS.slice(0, limit);
  return BLOG_POSTS.filter(
    (p) => p.slug !== currentSlug && p.category === current.category
  ).slice(0, limit);
};