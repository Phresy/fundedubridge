// components/Hero.tsx
export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <h1 className="text-6xl md:text-9xl font-bold text-bridge-navy leading-[0.9] tracking-tighter mb-12">
              Equity in <br />
              <span className="font-serif italic font-light text-bridge-emerald">Education.</span>
            </h1>
            <p className="text-2xl text-bridge-slate max-w-xl leading-relaxed font-light">
              Bridging the digital divide by providing high-performance hardware 
              and essential funding to university students globally.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end gap-6">
             <div className="border-t border-bridge-navy pt-6">
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase block mb-4">Immediate Action</span>
                <button className="w-full bg-bridge-navy text-white py-6 text-sm font-bold tracking-widest uppercase hover:invert transition-all">
                  Request Laptop
                </button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}