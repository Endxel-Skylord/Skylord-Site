export default function Navbar() {
  return (
    <nav className="bg-slate-900 px-6 py-4 flex justify-between items-center">
      <a href="/" className="text-xl font-bold text-blue-400">Skylord</a>
      <div className="space-x-4">
        <a href="/store" className="hover:text-blue-400">Store</a>
        <a href="/tos" className="hover:text-blue-400">ToS</a>
        <a href="/admin" className="hover:text-blue-400">Admin</a>
      </div>
    </nav>
  );
}
