import { Prisma } from "@prisma/client";
import { prisma } from "@techshop/db";
import { notFound } from "../middleware/error-handler.js";
import type {
  ProductCreateInput,
  ProductUpdateInput,
  ProductListQuery,
} from "@techshop/shared";

const productInclude = {
  brand: {
    select: {
      id: true,
      slug: true,
      name: true,
      logo: true,
      country: true,
    },
  },
  category: {
    select: {
      id: true,
      slug: true,
      name: true,
      icon: true,
      image: true,
    },
  },
  images: { orderBy: { position: "asc" as const }, take: 10 },
  _count: { select: { reviews: true } },
} satisfies Prisma.ProductInclude;

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;

// ────────────────────────────────────────────────────────────
//  List
// ────────────────────────────────────────────────────────────

export async function listProducts(query: ProductListQuery) {
  const where: Prisma.ProductWhereInput = {
    isActive: true,
    ...(query.search && {
      OR: [
        { name: { contains: query.search } },
        { slug: { contains: query.search } },
        { description: { contains: query.search } },
      ],
    }),
    ...(query.category && { category: { slug: query.category } }),
    ...(query.brand && { brand: { slug: query.brand } }),
    ...(query.inStock !== undefined && { inStock: query.inStock }),
    ...(query.isFeatured !== undefined && { isFeatured: query.isFeatured }),
    ...(query.isFlashSale !== undefined && { isFlashSale: query.isFlashSale }),
    ...((query.minPrice !== undefined || query.maxPrice !== undefined) && {
      price: {
        ...(query.minPrice !== undefined && { gte: query.minPrice }),
        ...(query.maxPrice !== undefined && { lte: query.maxPrice }),
      },
    }),
  };

  const orderBy: Prisma.ProductOrderByWithRelationInput = (() => {
    switch (query.sort) {
      case "price_asc":
        return { price: "asc" };
      case "price_desc":
        return { price: "desc" };
      case "rating_desc":
        return { rating: "desc" };
      case "discount_desc":
        return { discount: "desc" };
      default:
        return { createdAt: "desc" };
    }
  })();

  const [items, total] = await prisma.$transaction([
    prisma.product.findMany({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
      include: productInclude,
    }),
    prisma.product.count({ where }),
  ]);

  return { items, total };
}

// ────────────────────────────────────────────────────────────
//  Detail
// ────────────────────────────────────────────────────────────

export async function getProductById(id: string): Promise<ProductWithRelations> {
  const product = await prisma.product.findUnique({
    where: { id },
    include: productInclude,
  });
  if (!product) throw notFound("Product not found");
  return product;
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: productInclude,
  });
  if (!product) throw notFound("Product not found");
  return product;
}

// ────────────────────────────────────────────────────────────
//  Mutate
// ────────────────────────────────────────────────────────────

export async function createProduct(input: ProductCreateInput) {
  const { images, brandSlug, categorySlug, ...data } = input;

  const [brand, category] = await Promise.all([
    prisma.brand.findUnique({ where: { slug: brandSlug } }),
    prisma.category.findUnique({ where: { slug: categorySlug } }),
  ]);
  if (!brand) throw notFound(`Brand '${brandSlug}' not found`);
  if (!category) throw notFound(`Category '${categorySlug}' not found`);

  return prisma.product.create({
    data: {
      ...data,
      brandId: brand.id,
      categoryId: category.id,
      price: new Prisma.Decimal(data.price),
      originalPrice:
        data.originalPrice !== undefined
          ? new Prisma.Decimal(data.originalPrice)
          : null,
      images: {
        create: images.map((img) => ({
          url: img.url,
          alt: img.alt,
          position: img.position,
        })),
      },
    },
    include: productInclude,
  });
}

export async function updateProduct(id: string, input: ProductUpdateInput) {
  await getProductById(id);

  const { images, brandSlug, categorySlug, ...rest } = input;
  const data: Prisma.ProductUpdateInput = { ...rest };

  if (rest.price !== undefined) data.price = new Prisma.Decimal(rest.price);
  if (rest.originalPrice !== undefined)
    data.originalPrice = new Prisma.Decimal(rest.originalPrice);

  if (brandSlug) {
    const brand = await prisma.brand.findUnique({ where: { slug: brandSlug } });
    if (!brand) throw notFound(`Brand '${brandSlug}' not found`);
    data.brand = { connect: { id: brand.id } };
  }
  if (categorySlug) {
    const category = await prisma.category.findUnique({
      where: { slug: categorySlug },
    });
    if (!category) throw notFound(`Category '${categorySlug}' not found`);
    data.category = { connect: { id: category.id } };
  }

  if (images) {
    await prisma.productImage.deleteMany({ where: { productId: id } });
    data.images = {
      create: images.map((img) => ({
        url: img.url,
        alt: img.alt,
        position: img.position,
      })),
    };
  }

  return prisma.product.update({
    where: { id },
    data,
    include: productInclude,
  });
}

export async function deleteProduct(id: string) {
  await getProductById(id);
  await prisma.product.delete({ where: { id } });
}
