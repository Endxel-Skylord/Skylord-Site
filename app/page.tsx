export default function HomePage() {
return (
<section className="flex flex-col items-center text-center py-24 px-6">
<img src="/pictures/logo.png" className="w-40 mb-6" />
<h1 className="text-5xl font-bold text-blue-400">Skylord</h1>
<p className="mt-4 text-xl text-slate-300">
The only Skyblock server you'll ever need
</p>
<a
href="/store"
className="mt-8 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
>
Visit Store
</a>
</section>
);
}