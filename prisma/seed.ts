/**
 * Seed TechShop database từ mock data hiện có (apps/web/src/data/catalog.ts).
 *
 * Chạy:
 *   npm run db:seed
 *
 * Idempotent: dùng `upsert` cho brand/category, slug cho product → chạy lại OK.
 */
import { PrismaClient } from "@prisma/client";
import {
  MOCK_CATALOG_PHONE_TABLET,
  MOCK_CATALOG_LAPTOP_PC,
  MOCK_CATALOG_WATCH_AUDIO,
} from "../apps/web/src/data/catalog";

const prisma = new PrismaClient();

// ────────────────────────────────────────────────────────────
//  Brand extract
// ────────────────────────────────────────────────────────────

function extractBrands() {
  // Gộp brand từ cả 3 block, dedupe theo slug
  const map = new Map<string, { slug: string; name: string }>();
  for (const block of [
    MOCK_CATALOG_PHONE_TABLET,
    MOCK_CATALOG_LAPTOP_PC,
    MOCK_CATALOG_WATCH_AUDIO,
  ]) {
    for (const b of block.brands) {
      if (b.id === "all") continue;
      if (!map.has(b.slug)) map.set(b.slug, { slug: b.slug, name: b.label });
    }
  }
  return Array.from(map.values());
}

// ────────────────────────────────────────────────────────────
//  Category extract
// ────────────────────────────────────────────────────────────

function extractCategories() {
  // Gộp subCategoriesByCategory từ 3 block, dedupe theo slug
  const seen = new Set<string>();
  const cats: Array<{ slug: string; name: string; icon: string }> = [];

  for (const block of [
    MOCK_CATALOG_PHONE_TABLET,
    MOCK_CATALOG_LAPTOP_PC,
    MOCK_CATALOG_WATCH_AUDIO,
  ]) {
    for (const tab of block.categoryTabs) {
      if (seen.has(tab.slug)) continue;
      seen.add(tab.slug);
      cats.push({ slug: tab.slug, name: tab.label, icon: "" });
    }
    // Sub-categories (chỉ làm danh mục phụ — không insert ở đây để tránh dư thừa,
    // schema vẫn hỗ trợ khi cần)
  }
  return cats;
}

// ────────────────────────────────────────────────────────────
//  Product flat list
// ────────────────────────────────────────────────────────────

function extractProducts() {
  const items: Array<{
    id: string;
    slug: string;
    name: string;
    brand: string;
    category: string;
    image: string;
    price: number;
    originalPrice?: number;
    discount: number;
    rating: number;
    reviewCount: number;
    inStock: boolean;
    href?: string;
    installmentHeadline?: string;
    installmentMonths?: number;
    installmentUpfront?: string;
    installmentFee?: string;
    smemberBenefit?: string;
    studentBenefit?: string;
  }> = [];

  for (const block of [
    MOCK_CATALOG_PHONE_TABLET,
    MOCK_CATALOG_LAPTOP_PC,
    MOCK_CATALOG_WATCH_AUDIO,
  ]) {
    for (const [categoryId, products] of Object.entries(
      block.productsByCategory
    ) as Array<[string, typeof block.productsByCategory[string]]>) {
      const tab = block.categoryTabs.find((t: { id: string }) => t.id === categoryId);
      const categorySlug = tab?.slug ?? categoryId;
      for (const p of products) {
        items.push({
          id: p.id,
          slug: p.slug,
          name: p.name,
          brand: p.brand,
          category: categorySlug,
          image: p.image,
          price: p.price,
          originalPrice: p.originalPrice,
          discount: p.discount,
          rating: p.rating,
          reviewCount: p.reviewCount,
          inStock: p.inStock,
          href: p.href,
          installmentHeadline: p.installment?.headline,
          installmentMonths: p.installment?.months,
          installmentUpfront: p.installment?.upfront,
          installmentFee: p.installment?.fee,
          smemberBenefit: p.benefits?.smember,
          studentBenefit: p.benefits?.student,
        });
      }
    }
  }
  return items;
}

// ────────────────────────────────────────────────────────────
//  Main
// ────────────────────────────────────────────────────────────

async function main() {
  console.log("🌱 Seeding TechShop database...\n");

  // 1) Brands
  const brands = extractBrands();
  console.log(`📦 Brands: ${brands.length}`);
  for (const b of brands) {
    await prisma.brand.upsert({
      where: { slug: b.slug },
      update: { name: b.name },
      create: b,
    });
  }

  // 2) Categories
  const categories = extractCategories();
  console.log(`📂 Categories: ${categories.length}`);
  for (const c of categories) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, icon: c.icon },
      create: c,
    });
  }

  // 3) Products
  const products = extractProducts();
  console.log(`🛍️  Products: ${products.length}`);

  let created = 0;
  let updated = 0;
  for (const p of products) {
    const brand = await prisma.brand.findUnique({
      where: { slug: slugify(p.brand) },
    });
    const category = await prisma.category.findUnique({
      where: { slug: p.category },
    });

    if (!brand) {
      console.warn(`⚠️  Skip ${p.slug}: brand '${p.brand}' not found`);
      continue;
    }
    if (!category) {
      console.warn(`⚠️  Skip ${p.slug}: category '${p.category}' not found`);
      continue;
    }

    const result = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        price: p.price,
        originalPrice: p.originalPrice ?? null,
        discount: p.discount,
        rating: p.rating,
        reviewCount: p.reviewCount,
        inStock: p.inStock,
        installmentHeadline: p.installmentHeadline,
        installmentMonths: p.installmentMonths,
        installmentUpfront: p.installmentUpfront,
        installmentFee: p.installmentFee,
        smemberBenefit: p.smemberBenefit,
        studentBenefit: p.studentBenefit,
        externalHref: p.href?.startsWith("http") ? p.href : null,
        brandId: brand.id,
        categoryId: category.id,
      },
      create: {
        slug: p.slug,
        name: p.name,
        price: p.price,
        originalPrice: p.originalPrice ?? null,
        discount: p.discount,
        rating: p.rating,
        reviewCount: p.reviewCount,
        inStock: p.inStock,
        stock: p.inStock ? 50 : 0,
        installmentHeadline: p.installmentHeadline,
        installmentMonths: p.installmentMonths,
        installmentUpfront: p.installmentUpfront,
        installmentFee: p.installmentFee,
        smemberBenefit: p.smemberBenefit,
        studentBenefit: p.studentBenefit,
        externalHref: p.href?.startsWith("http") ? p.href : null,
        brandId: brand.id,
        categoryId: category.id,
        images: {
          create: [{ url: p.image, alt: p.name, position: 0 }],
        },
      },
    });
    if (result.createdAt.getTime() === result.updatedAt.getTime()) {
      created++;
    } else {
      updated++;
    }
  }

  // 4) Admin user mặc định (chỉ tạo nếu chưa có)
  const adminEmail = "admin@techshop.vn";
  const adminExists = await prisma.user.findUnique({
    where: { email: adminEmail },
  });
  if (!adminExists) {
    const bcrypt = await import("bcryptjs");
    await prisma.user.create({
      data: {
        email: adminEmail,
        passwordHash: await bcrypt.default.hash("Admin@123", 12),
        fullName: "TechShop Admin",
        role: "ADMIN",
        emailVerified: new Date(),
      },
    });
    console.log(`\n👤 Admin created: ${adminEmail} / Admin@123`);
  }

  console.log(`\n✅ Done — ${created} created, ${updated} updated`);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());