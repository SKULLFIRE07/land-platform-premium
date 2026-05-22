import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TERRA | Premium Land Intelligence",
  description: "High-trust land transaction platform for verified parcels.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <header className="border-b border-gray-200 dark:border-gray-800 sticky top-0 bg-white/80 dark:bg-black/80 backdrop-blur-md z-50">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
              <div className="text-xl font-bold tracking-tighter">TERRA.</div>
              <nav className="hidden md:flex space-x-8 text-sm font-medium">
                <a href="/land-bank" className="hover:text-gray-500 transition-colors">Land Bank</a>
                <a href="/verify" className="hover:text-gray-500 transition-colors">Verify Record</a>
                <a href="/sell" className="hover:text-gray-500 transition-colors">Sell Land</a>
              </nav>
              <div className="flex items-center space-x-4">
                <a href="/login" className="text-sm font-medium hover:text-gray-500 transition-colors">Log In</a>
                <a href="/signup" className="text-sm font-medium bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-none hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
                  Get Started
                </a>
              </div>
            </div>
          </header>
          <main className="flex-grow">
            {children}
          </main>
          <footer className="border-t border-gray-200 dark:border-gray-800 py-12">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
              <div>
                <div className="text-lg font-bold tracking-tighter mb-4">TERRA.</div>
                <p className="text-gray-500">The premium land intelligence platform for verified transactions.</p>
              </div>
              <div>
                <h4 className="font-medium mb-4">Platform</h4>
                <ul className="space-y-2 text-gray-500">
                  <li><a href="/land-bank" className="hover:text-black dark:hover:text-white">Land Bank</a></li>
                  <li><a href="/verify" className="hover:text-black dark:hover:text-white">Verification API</a></li>
                  <li><a href="/pricing" className="hover:text-black dark:hover:text-white">Pricing</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-4">Company</h4>
                <ul className="space-y-2 text-gray-500">
                  <li><a href="/about" className="hover:text-black dark:hover:text-white">About Us</a></li>
                  <li><a href="/careers" className="hover:text-black dark:hover:text-white">Careers</a></li>
                  <li><a href="/contact" className="hover:text-black dark:hover:text-white">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-4">Legal</h4>
                <ul className="space-y-2 text-gray-500">
                  <li><a href="/privacy" className="hover:text-black dark:hover:text-white">Privacy Policy</a></li>
                  <li><a href="/terms" className="hover:text-black dark:hover:text-white">Terms of Service</a></li>
                </ul>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
