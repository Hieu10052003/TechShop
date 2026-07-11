/**
 * Design tokens cho ProductSection.
 *
 * Brief yêu cầu primary #E11B22 (đỏ CellphoneS) cho campaign section này,
 * tách biệt với theme chính. Dùng CSS variables để dễ tinh chỉnh.
 */
export const SECTION_TOKENS = {
  primary: "#E11B22",
  primaryDark: "#B91C1C",
  primaryLight: "#FEF2F2",
  primaryHover: "#FEE2E2",
  background: "#F5F5F7",
  card: "#FFFFFF",
  border: "#E5E7EB",
  shadow: "0 10px 25px rgba(0,0,0,0.06)",
  shadowHover: "0 20px 40px rgba(0,0,0,0.1)",
  textPrimary: "#111827",
  textSecondary: "#6B7280",
} as const;

export const SECTION_CLASSES = {
  bg: "bg-[#F5F5F7]",
  card: "bg-white",
  primaryText: "text-[#E11B22]",
  primaryBg: "bg-[#E11B22]",
  primaryBorder: "border-[#E11B22]",
} as const;