import { products } from "@/lib/db";
import ProductCard from "@/components/ProductCard";


export default function StorePage() {
return (
<div className="max-w-6xl mx-auto py-16 px-6">
<h2 className="text-4xl font-bold mb-8 text-blue-400">Store</h2>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{products.map(p => (
<ProductCard key={p.id} product={p} />
))}
</div>
</div>
);
}