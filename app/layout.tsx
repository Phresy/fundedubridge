// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar"; // Adjust path if not using src/
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans" 
});

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  style: ['italic', 'normal'],
  variable: "--font-serif" 
});

export const metadata: Metadata = {
  title: "Fund Education Bridge | Equity in Academic Tools",
  description: "Providing high-performance hardware and financial grants to university students globally.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="antialiased selection:bg-bridge-emerald selection:text-white bg-white">
        
        {/* Dynamic Client Navbar */}
        <Navbar />

        {/* Main Content */}
        <div className="pt-20"> {/* Prevents content from being hidden under fixed navbar */}
          {children}
        </div>

        {/* Static Footer */}
        <footer className="bg-white pt-32 pb-12 px-6 border-t border-slate-50">
          <div className="max-w-7xl mx-auto pt-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
              <div className="md:col-span-2">
                <p className="text-2xl font-serif italic text-bridge-navy mb-4">Bridging the gap.</p>
                <p className="text-sm text-bridge-slate max-w-xs leading-relaxed">
                  A global non-profit dedicated to ensuring no student fails due to a lack of technological access.
                </p>
              </div>
              <div>
                <h5 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-bridge-navy">Support</h5>
                <ul className="space-y-4 text-xs font-medium text-bridge-slate">
                  <li><a href="/apply" className="hover:text-bridge-navy transition-colors">Hardware Requests</a></li>
                  <li><a href="#" className="hover:text-bridge-navy transition-colors">Grant Guidelines</a></li>
                  <li><a href="#" className="hover:text-bridge-navy transition-colors">FAQ</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-bridge-navy">Organization</h5>
                <ul className="space-y-4 text-xs font-medium text-bridge-slate">
                  <li><a href="#" className="hover:text-bridge-navy transition-colors">Our Board</a></li>
                  <li><a href="#" className="hover:text-bridge-navy transition-colors">Annual Report</a></li>
                  <li><a href="#" className="hover:text-bridge-navy transition-colors">Contact</a></li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 opacity-40 border-t border-slate-100 pt-8">
              <p className="text-[9px] tracking-[0.4em] uppercase font-bold">© 2026 Fund Education Bridge</p>
              <p className="text-[9px] tracking-[0.4em] uppercase font-bold">London / New York / Accra</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}