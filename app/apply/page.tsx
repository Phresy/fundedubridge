// app/apply/page.tsx
import ApplicationForm from "@/components/ApplicationForm";
import Link from "next/link";

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Simplified Apply Navigation */}
      <nav className="h-20 border-b border-slate-100 flex items-center px-6 md:px-20 justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-1 h-4 bg-bridge-navy group-hover:bg-bridge-emerald transition-colors" />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Return Home</span>
        </Link>
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-bridge-slate opacity-50">
          Student Portal / Hardware Request
        </span>
      </nav>

      <div className="py-20">
        <div className="max-w-3xl mx-auto px-6 mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-bridge-navy mb-4">
            Request <span className="font-serif italic font-light">Support.</span>
          </h1>
          <p className="text-bridge-slate text-lg">
            Our verification process is direct and secure. Please ensure you have your 
            institutional credentials ready before beginning.
          </p>
        </div>
        
        <ApplicationForm />
      </div>
    </main>
  );
}