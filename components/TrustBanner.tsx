// components/TrustBanner.tsx
export default function TrustBanner() {
  return (
    <div className="bg-slate-50 py-12 border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-bridge-navy font-medium tracking-tight text-center md:text-left">
          Our application process takes less than 5 minutes. 
          <span className="block text-sm text-bridge-slate font-normal uppercase tracking-widest mt-1">
            No accounts. No passwords. Just your student ID.
          </span>
        </p>
        <button className="whitespace-nowrap bg-bridge-emerald px-10 py-4 text-xs font-bold tracking-widest text-white uppercase hover:bg-emerald-600 transition-colors">
          Start Application
        </button>
      </div>
    </div>
  );
}