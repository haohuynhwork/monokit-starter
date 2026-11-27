import { cn } from "@packages/ui/lib/utils";
import { Link } from "@tanstack/react-router";
import { formatMoney } from "@/lib/money";
import type { Product, ProductVariant } from "@/lib/types";
import { WishlistButton } from "./wishlist-button";

// A badge on the photo: sold out, on sale, or added in the last 30 days
function badgeOf(product: Product): string | null {
  if (product.status !== "active") {
    return "No longer sold";
  }
  if (!product.inStock) {
    return "Sold out";
  }
  if (product.variants.some((v) => v.salePrice !== null)) {
    return "Sale";
  }
  const age = Date.now() - new Date(product.createdAt).getTime();
  return age < 30 * 86_400_000 ? "New" : null;
}

// Borderless card: tall photo on a soft ground (the second photo on hover),
// badge, option swatches or values, name, price and rating
export function ProductCard({
  product,
  currency,
}: {
  product: Product;
  currency: string;
}) {
  const badge = badgeOf(product);
  const hover = product.gallery.find(
    (g) => g.assetId !== product.cover?.assetId,
  );
  // The first option with pictures shows as swatches; else the first
  // option's values as chips ("S", "M", "L")
  const swatchOption = product.options.find(
    (o) => Object.keys(o.images).length > 0,
  );
  const chipOption = swatchOption ? null : product.options[0];
  // The heart sits beside the link, not in it (no button inside an <a>)
  return (
    <div className="group relative flex w-full flex-col">
      <Link
        to="/shop/products/$slug"
        params={{
          slug: product.slug,
        }}
        className="flex flex-1 flex-col gap-3"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
          {product.cover && (
            <img
              // Already a full path from the api (base path included)
              src={product.cover.url}
              alt=""
              loading="lazy"
              className={cn(
                "size-full object-cover transition duration-500 group-hover:scale-[1.03]",
                hover && "group-hover:opacity-0",
              )}
            />
          )}
          {hover && (
            <img
              src={hover.url}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
            />
          )}
          {badge && (
            <span
              className={cn(
                "absolute top-3 left-3 rounded-sm px-2 py-1 text-xs font-semibold",
                badge === "Sale"
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-card text-foreground",
              )}
            >
              {badge}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          {swatchOption && (
            <div className="flex items-center gap-1.5">
              {swatchOption.values
                .filter((v) => swatchOption.images[v])
                .slice(0, 5)
                .map((v) => (
                  <img
                    key={v}
                    src={swatchOption.images[v]?.url}
                    alt={v}
                    title={v}
                    className="size-6 rounded-full border object-cover"
                  />
                ))}
              {swatchOption.values.length > 5 && (
                <span className="text-sm text-muted-foreground">
                  +{swatchOption.values.length - 5}
                </span>
              )}
            </div>
          )}
          <h2 className="line-clamp-2 font-medium group-hover:underline">
            {product.name}
          </h2>
          <Price product={product} currency={currency} />
          {product.rating.count > 0 && product.rating.average !== null && (
            <p className="flex items-center gap-1.5 text-sm">
              <Stars value={product.rating.average} />
              <span className="text-muted-foreground">
                ({product.rating.count})
              </span>
            </p>
          )}
          {chipOption && (
            <div className="mt-1 flex flex-wrap gap-1.5">
              {chipOption.values.slice(0, 4).map((v) => (
                <span
                  key={v}
                  className="rounded-sm bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                >
                  {v}
                </span>
              ))}
              {chipOption.values.length > 4 && (
                <span className="px-1 py-0.5 text-xs text-muted-foreground">
                  +{chipOption.values.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
      <WishlistButton
        productId={product.id}
        className="absolute top-2 right-2"
      />
    </div>
  );
}

// One variant: its price now, the list price struck through during a sale.
// Several: "From" the lowest price now.
export function Price({
  product,
  currency,
  className,
}: {
  product: Pick<Product, "variants" | "priceMin" | "priceMax">;
  currency: string;
  className?: string;
}) {
  const only = product.variants.length === 1 ? product.variants[0] : null;
  if (!only) {
    return (
      <p className={className}>
        {product.priceMin !== product.priceMax && (
          <span className="mr-1 text-sm text-muted-foreground">From</span>
        )}
        <span className="font-semibold">
          {formatMoney(product.priceMin, currency)}
        </span>
      </p>
    );
  }
  return (
    <VariantPrice variant={only} currency={currency} className={className} />
  );
}

export function VariantPrice({
  variant,
  currency,
  className,
}: {
  variant: Pick<ProductVariant, "price" | "listPrice" | "salePrice">;
  currency: string;
  className?: string;
}) {
  return (
    <p className={cn(className)}>
      <span className="font-semibold">
        {formatMoney(variant.price, currency)}
      </span>
      {variant.salePrice !== null && (
        <s className="ml-2 text-sm text-muted-foreground">
          {formatMoney(variant.listPrice, currency)}
        </s>
      )}
    </p>
  );
}

export function Stars({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <span role="img" aria-label={`${value.toFixed(1)} of 5 stars`}>
      <span className="text-foreground">{"★".repeat(full)}</span>
      <span className="text-muted-foreground/40">{"★".repeat(5 - full)}</span>
    </span>
  );
}
