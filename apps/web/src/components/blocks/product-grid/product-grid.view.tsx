import { Link } from "@tanstack/react-router";
import { useContext } from "react";
import { ProductCard } from "@/components/shop/product-card";
import { PageContext } from "../page-context";
import { type BlockViewProps, str } from "../view-kit";

// The products come with the page (blockData)
export function ProductGrid({ block }: BlockViewProps) {
  const p = block.props;
  const data = useContext(PageContext).blockData[block.id];
  if (!data?.products?.length) {
    return null;
  }
  return (
    <div className="flex flex-col gap-6">
      {str(p.title) && (
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {str(p.title)}
          </h2>
          <Link
            to="/shop/products"
            className="shrink-0 border-b-2 border-foreground pb-0.5 text-sm font-semibold"
          >
            Shop all
          </Link>
        </div>
      )}
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {data.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            currency={data.currency ?? "USD"}
          />
        ))}
      </div>
    </div>
  );
}
