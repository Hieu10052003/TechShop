"use client";

import { useRef } from "react";
import data from "@/data/megamenu.json";
import type { Category, MegaMenuData } from "@/types/megamenu";
import { useMegaMenu } from "@/store/megamenu-store";
import { CategorySidebar } from "./CategorySidebar";
import { MegaMenu } from "./MegaMenu";

/**
 * TopNav — Container component.
 * CellphoneS style: Sidebar 260px + Mega Menu mở ngay bên phải.
 *
 * Logic chống gap:
 *  - Wrapper duy nhất có onMouseLeave → schedule close (250ms)
 *  - Bridge 8px vô hình giữa sidebar & menu để hover mượt
 *  - MegaMenu onMouseEnter cancel close; onMouseLeave (của menu) cũng cancel
 *    vì user vẫn ở trong wrapper
 */
export function TopNav() {
  const categories = data.categories as Category[];
  const megaData = data.megaMenuData as Record<string, MegaMenuData>;
  const { close } = useMegaMenu();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(close, 250);
  };

  return (
    <div className="relative group/topnav" onMouseLeave={scheduleClose}>
      <CategorySidebar categories={categories} />

      {/* Mega menus portal */}
      {categories.map((cat) => {
        const menuData = megaData[cat.id];
        if (!menuData) return null;
        return (
          <div
            key={cat.id}
            className="hidden lg:block absolute left-full top-0 z-50"
            onMouseEnter={cancelClose}
          >
            {/* Invisible 8px bridge bên trái để hover qua gap mượt */}
            <div className="absolute left-[-8px] top-0 bottom-0 w-2 bg-transparent" />
            <MegaMenu category={cat} data={menuData} />
          </div>
        );
      })}
    </div>
  );
}