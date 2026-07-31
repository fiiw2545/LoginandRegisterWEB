import type { AppContext } from "../types/hono.js";

import { success, error } from "../utils/response.js";

import { ProductStatus } from "../generated/prisma/client.js";

import {
  getAllProducts,
  getProductByIdForAdmin,
  createProduct,
  updateProduct,
  addProductStock,
  updateProductStatus,
} from "../services/admin-product.service.js";

//ดูสินค้าทั้งหมด
export async function getAdminProducts(c: AppContext) {
  try {
    const query = c.req.query();

    const products = await getAllProducts({
      page: Number(query.page) || 1,

      limit: Number(query.limit) || 20,

      status: query.status as ProductStatus,

      search: query.search,
    });

    return success(c, products, "Get products successfully");
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}
//ดูรายละเอียดสินค้า
export async function getAdminProductDetail(c: AppContext) {
  try {
    const id = c.req.param("id");

    if (!id) {
      return error(c, "Product id is required", 400);
    }

    const product = await getProductByIdForAdmin(id);

    if (!product) {
      return error(c, "Product not found", 404);
    }

    return success(c, product, "Get product detail successfully");
  } catch (err) {
    console.error(err);

    return error(c, "Internal server error", 500);
  }
}
//สร้างสินค้าใหม่
export async function createAdminProduct(c: AppContext) {
  try {
    const body = await c.req.json();

    const { name, categoryId, description, price } = body;

    if (!name || !categoryId || !price) {
      return error(c, "Name, categoryId and price are required", 400);
    }

    const product = await createProduct({
      name,

      categoryId,

      description,

      price: Number(price),
    });

    return success(c, product, "Create product successfully");
  } catch (err) {
    console.error(err);

    return error(
      c,
      err instanceof Error ? err.message : "Internal server error",
      500,
    );
  }
}
//แก้ไขสินค้า
export async function updateAdminProduct(c: AppContext) {
  try {
    const id = c.req.param("id");

    if (!id) {
      return error(c, "Product id is required", 400);
    }

    const body = await c.req.json();

    const product = await updateProduct(id, {
      name: body.name,

      categoryId: body.categoryId,

      description: body.description,

      price: body.price ? Number(body.price) : undefined,

      status: body.status,
    });

    return success(c, product, "Update product successfully");
  } catch (err) {
    console.error(err);

    return error(
      c,
      err instanceof Error ? err.message : "Internal server error",
      500,
    );
  }
}
//เพิ่มจำนวนสินค้า
export async function addAdminProductStock(c: AppContext) {
  try {
    const id = c.req.param("id");

    if (!id) {
      return error(c, "Product id is required", 400);
    }

    const body = await c.req.json();

    const { codes } = body;

    if (!Array.isArray(codes) || codes.length === 0) {
      return error(c, "Codes are required", 400);
    }

    const result = await addProductStock(id, codes);

    return success(c, result, "Add stock successfully");
  } catch (err) {
    console.error(err);

    return error(
      c,
      err instanceof Error ? err.message : "Internal server error",
      500,
    );
  }
}
//เปลี่ยนสถานะสินค้า
export async function updateAdminProductStatus(c: AppContext) {
  try {
    const id = c.req.param("id");

    if (!id) {
      return error(c, "Product id is required", 400);
    }

    const body = await c.req.json();

    const { status } = body;

    if (status !== ProductStatus.ACTIVE && status !== ProductStatus.HIDDEN) {
      return error(c, "Invalid product status", 400);
    }

    const product = await updateProductStatus(id, status);

    return success(c, product, "Update product status successfully");
  } catch (err) {
    console.error(err);

    return error(
      c,
      err instanceof Error ? err.message : "Internal server error",
      500,
    );
  }
}
