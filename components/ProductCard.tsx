export default function ProductCard({ product }: any) {
return (
<div className="bg-slate-900 p-6 rounded-xl">
<h4 className="text-xl font-semibold mb-2">{product.name}</h4>
<p className="text-blue-400 mb-4">${product.price}</p>
<button className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg">
Buy
</button>
</div>
);
}