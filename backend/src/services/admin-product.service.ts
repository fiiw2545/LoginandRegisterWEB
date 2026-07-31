import { prisma } from "../lib/prisma.js";
import { Prisma, ProductStatus } from "../generated/prisma/client.js";
import slugify from "slugify";

type GetProductsParams = {
  page?: number;
  limit?: number;
  search?: string;
  status?: ProductStatus;
};

//ดูสินค้าทั้งหมด
export async function getAllProducts(params: GetProductsParams = {}) {
  const { page = 1, limit = 20, search, status } = params;

  const skip = (page - 1) * limit;

  const where: Prisma.ProductWhereInput = {
    ...(status && {
      status,
    }),

    ...(search && {
      name: {
        contains: search,
        mode: Prisma.QueryMode.insensitive,
      },
    }),
  };

  const [products, total] = await prisma.$transaction([
    prisma.product.findMany({
      where,

      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },

      orderBy: {
        createdAt: "desc",
      },

      skip,

      take: limit,
    }),

    prisma.product.count({
      where,
    }),
  ]);

  return {
    products,

    pagination: {
      page,

      limit,

      total,

      totalPages: Math.ceil(total / limit),
    },
  };
}

//ดูรายละเอียดสินค้า
export async function getProductByIdForAdmin(productId: string) {
  return prisma.product.findUnique({
    where: {
      id: productId,
    },

    include: {
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },

      stockItems: {
        orderBy: {
          createdAt: "desc",
        },

        select: {
          id: true,
          data: true,
          status: true,
          soldToId: true,
          soldAt: true,
          createdAt: true,
        },
      },
    },
  });
}

//สร้างสินค้าใหม่สำหรับADMIN
export async function createProduct(data: {
  name: string;
  categoryId: string;
  description?: string;
  price: number;
}) {
  const slug = slugify(data.name, {
    lower: true,
    strict: true,
  });

  const existing = await prisma.product.findUnique({
    where: {
      slug,
    },
  });

  let finalSlug = slug;

  if (existing) {
    finalSlug = `${slug}-${Date.now()}`;
  }

  return prisma.product.create({
    data: {
      name: data.name,

      slug: finalSlug,

      categoryId: data.categoryId,

      description: data.description,

      price: data.price,

      stock: 0,

      status: "ACTIVE",
    },

    include: {
      category: true,
    },
  });
}
//แก้ไขสินค้า
export async function updateProduct(
  productId: string,
  data: {
    name?: string;
    categoryId?: string;
    description?: string;
    price?: number;
    status?: ProductStatus;
  },
) {
  const product = await prisma.product.findUnique({
    where: {
      id: productId,
    },
  });

  if (!product) {
    throw new Error("Product not found");
  }

  let slug = product.slug;

  if (data.name && data.name !== product.name) {
    slug = slugify(data.name, {
      lower: true,
      strict: true,
    });

    const existing = await prisma.product.findUnique({
      where: {
        slug,
      },
    });

    if (existing && existing.id !== productId) {
      slug = `${slug}-${Date.now()}`;
    }
  }

  return prisma.product.update({
    where: {
      id: productId,
    },

    data: {
      ...(data.name && {
        name: data.name,
        slug,
      }),

      ...(data.categoryId && {
        categoryId: data.categoryId,
      }),

      ...(data.description !== undefined && {
        description: data.description,
      }),

      ...(data.price !== undefined && {
        price: data.price,
      }),

      ...(data.status && {
        status: data.status,
      }),
    },

    include: {
      category: true,
    },
  });
}
//เพิ่มจำนวนสินค้า
export async function addProductStock(productId: string, codes: string[]) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUnique({
      where: {
        id: productId,
      },
    });

    if (!product) {
      throw new Error("Product not found");
    }

    const stockItems = await tx.stockItem.createMany({
      data: codes.map((code) => ({
        productId,

        data: code,

        status: "AVAILABLE",
      })),
    });

    await tx.product.update({
      where: {
        id: productId,
      },

      data: {
        stock: {
          increment: codes.length,
        },
      },
    });

    return stockItems;
  });
}
//เปลี่ยนสถานะสินค้า
export async function updateProductStatus(
  productId: string,
  status: ProductStatus,
) {
  const product = await prisma.product.findUnique({
    where: {
      id: productId,
    },
  });

  if (!product) {
    throw new Error("Product not found");
  }

  return prisma.product.update({
    where: {
      id: productId,
    },

    data: {
      status,
    },
  });
}
