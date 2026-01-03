import { orders, products } from "@/lib/db";


export default function AdminPage() {
return (
<div className="max-w-6xl mx-auto py-16 px-6">
<h2 className="text-4xl font-bold text-blue-400 mb-8">Admin Panel</h2>


<section className="mb-12">
<h3 className="text-2xl font-semibold mb-4">Orders</h3>
<ul className="space-y-2">
{orders.map(o => (
<li key={o.id} className="bg-slate-900 p-4 rounded-lg">
{o.player} bought {o.product} (${o.price})
</li>
))}
</ul>
</section>


<section>
<h3 className="text-2xl font-semibold mb-4">Products</h3>
<ul className="space-y-2">
{products.map(p => (
<li key={p.id} className="bg-slate-900 p-4 rounded-lg">
{p.name} - ${p.price}
</li>
))}
</ul>
</section>
</div>
);
}