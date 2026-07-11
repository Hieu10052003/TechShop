import { Router } from "express";
import {
  listProducts,
  getProductById,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/product.service.js";
import {
  ProductListQuerySchema,
  ProductCreateSchema,
  ProductUpdateSchema,
} from "@techshop/shared";
import { authMiddleware } from "../lib/auth.js";
import { badRequest, notFound } from "../middleware/error-handler.js";

export const productRouter = Router();

// GET /api/products  — public
productRouter.get("/", async (req, res, next) => {
  try {
    const query = ProductListQuerySchema.parse(req.query);
    const { items, total } = await listProducts(query);

    const totalPages = Math.max(1, Math.ceil(total / query.limit));
    res.json({
      success: true,
      data: items,
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages,
        hasNext: query.page < totalPages,
        hasPrev: query.page > 1,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/by-slug/:slug  — public (cho FE)
productRouter.get("/by-slug/:slug", async (req, res, next) => {
  try {
    const slug = req.params.slug;
    if (!slug) throw badRequest("Missing slug");
    const product = await getProductBySlug(slug);
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id  — public
productRouter.get("/:id", async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!id) throw badRequest("Missing id");
    const product = await getProductById(id);
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
});

// POST /api/products  — ADMIN/STAFF
productRouter.post(
  "/",
  authMiddleware("ADMIN", "STAFF"),
  async (req, res, next) => {
    try {
      const input = ProductCreateSchema.parse(req.body);
      const product = await createProduct(input);
      res.status(201).json({ success: true, data: product });
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/products/:id  — ADMIN/STAFF
productRouter.put(
  "/:id",
  authMiddleware("ADMIN", "STAFF"),
  async (req, res, next) => {
    try {
      const id = req.params.id;
      if (!id) throw badRequest("Missing id");
      const input = ProductUpdateSchema.parse(req.body);
      const product = await updateProduct(id, input);
      res.json({ success: true, data: product });
    } catch (err) {
      next(err);
    }
  }
);

// DELETE /api/products/:id  — ADMIN/STAFF
productRouter.delete(
  "/:id",
  authMiddleware("ADMIN", "STAFF"),
  async (req, res, next) => {
    try {
      const id = req.params.id;
      if (!id) throw badRequest("Missing id");
      await deleteProduct(id);
      res.status(204).end();
    } catch (err) {
      next(err);
    }
  }
);
