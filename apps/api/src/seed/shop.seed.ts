import { readFile } from "node:fs/promises";
import { Logger } from "@nestjs/common";
import type { CommandBus, QueryBus } from "@nestjs/cqrs";
import { CreateCategoryCommand } from "../contexts/shop/application/commands/create-category.command.js";
import { CreateProductCommand } from "../contexts/shop/application/commands/create-product.command.js";
import { EnsureProductFolderCommand } from "../contexts/shop/application/commands/ensure-product-folder.command.js";
import { SetProductImagesCommand } from "../contexts/shop/application/commands/set-product-images.command.js";
import { GetProductQuery } from "../contexts/shop/application/queries/get-product.query.js";
import { ListCategoriesQuery } from "../contexts/shop/application/queries/list-categories.query.js";
import {
  CategorySlugTakenError,
  ProductSlugTakenError,
} from "../contexts/shop/domain/shop.errors.js";
import type { Actor } from "../contexts/shop/domain/shop.js";
import { UploadAssetCommand } from "../contexts/storage/application/commands/upload-asset.command.js";
import { ADMIN_PERMISSIONS } from "../contexts/users/domain/permissions.js";

// Seeding acts as an admin; actor ids aren't stored for these writes
const SYSTEM: Actor = {
  id: 0n,
  permissions: ADMIN_PERMISSIONS,
};

const CATEGORIES = [
  {
    name: "Clothes",
    slug: "clothes",
  },
  {
    name: "Books",
    slug: "books",
  },
  {
    name: "Gear",
    slug: "gear",
  },
];

// price in cents
const PRODUCTS = [
  {
    category: "clothes",
    name: "Plain T-shirt",
    slug: "plain-t-shirt",
    image: "tshirt",
    options: [
      {
        name: "Size",
        values: [
          "S",
          "M",
          "L",
        ],
      },
    ],
    variants: [
      "S",
      "M",
      "L",
    ].map((size) => ({
      sku: `TSHIRT-${size}`,
      listPrice: size === "L" ? 1700n : 1500n,
      trackStock: true,
      stock: 20,
      values: {
        Size: size,
      },
    })),
  },
  {
    category: "clothes",
    name: "Hoodie",
    slug: "hoodie",
    image: "hoodie",
    variants: [
      {
        listPrice: 4500n,
        trackStock: true,
        stock: 20,
      },
    ],
  },
  {
    category: "books",
    name: "Field Guide",
    slug: "field-guide",
    image: "book",
    variants: [
      {
        listPrice: 2500n,
      },
    ],
  },
  ...[
    {
      category: "gear",
      name: "Trail Backpack 28L",
      slug: "trail-backpack-28l",
      image: "backpack",
      price: 8900n,
    },
    {
      category: "gear",
      name: "Two-Person Tent",
      slug: "two-person-tent",
      image: "tent",
      price: 24900n,
    },
    {
      category: "gear",
      name: "Insulated Bottle 750ml",
      slug: "insulated-bottle-750ml",
      image: "bottle",
      price: 3200n,
    },
    {
      category: "clothes",
      name: "Rain Jacket",
      slug: "rain-jacket",
      image: "jacket",
      price: 12900n,
    },
    {
      category: "clothes",
      name: "Wool Beanie",
      slug: "wool-beanie",
      image: "beanie",
      price: 2400n,
    },
  ].map(({ price, ...p }) => ({
    ...p,
    variants: [
      {
        listPrice: price,
        trackStock: true,
        stock: 15,
      },
    ],
  })),
];

// Idempotent: existing slugs are left alone
export async function seedShop(
  commands: CommandBus,
  queries: QueryBus,
): Promise<void> {
  const logger = new Logger("SeedShop");
  for (const c of CATEGORIES) {
    try {
      await commands.execute(
        new CreateCategoryCommand(
          {
            ...c,
            parentId: null,
          },
          SYSTEM,
        ),
      );
      logger.log(`Created category ${c.slug}`);
    } catch (error) {
      if (!(error instanceof CategorySlugTakenError)) {
        throw error;
      }
    }
  }
  const categories = await queries.execute(new ListCategoriesQuery());
  for (const { category, image: _, ...p } of PRODUCTS) {
    const categoryId = categories.find((c) => c.slug === category)?.id;
    try {
      await commands.execute(
        new CreateProductCommand(
          {
            ...p,
            categoryId: categoryId ? BigInt(categoryId) : null,
            status: "active",
          },
          SYSTEM,
        ),
      );
      logger.log(`Created product ${p.slug}`);
    } catch (error) {
      if (!(error instanceof ProductSlugTakenError)) {
        throw error;
      }
    }
  }
  await seedProductPhotos(commands, queries, logger);
}

// A seeded product without a cover gets its photo from ./images/products
// (uploaded into the product's media folder), as cover and gallery
async function seedProductPhotos(
  commands: CommandBus,
  queries: QueryBus,
  logger: Logger,
): Promise<void> {
  for (const { slug, image } of PRODUCTS) {
    const product = await queries.execute(
      new GetProductQuery({
        slug,
      }),
    );
    if (!product || product.cover) {
      continue;
    }
    const productId = BigInt(product.id);
    const folderId = await commands.execute(
      new EnsureProductFolderCommand(productId, SYSTEM),
    );
    const assetId = await commands.execute(
      new UploadAssetCommand(
        await readFile(
          new URL(`./images/products/${image}.jpg`, import.meta.url),
        ),
        `${slug}.jpg`,
        "library",
        "public",
        null,
        folderId,
      ),
    );
    await commands.execute(
      new SetProductImagesCommand(
        productId,
        {
          cover: assetId,
          gallery: [
            {
              assetId,
            },
          ],
        },
        SYSTEM,
      ),
    );
    logger.log(`Added a photo to ${slug}`);
  }
}
