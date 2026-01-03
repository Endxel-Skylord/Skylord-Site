import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


export const metadata = {
title: "Skylord | Minecraft Skyblock Server",
description: "The only Skyblock server you'll ever need",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="bg-slate-950 text-white">
<Navbar />
<main className="min-h-screen">{children}</main>
<Footer />
</body>
</html>
);
}