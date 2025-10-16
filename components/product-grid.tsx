import { Product } from "@/lib/types";
import { ProductCard } from "./product-card";

export function ProductGrid({ products }: { products: Product[] }) {
  // Show products in a grid with 4 cards per row, wrapping to new rows as needed
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
      {products.map((p) => (
        <div key={p.id} className="min-w-[140px]">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}
