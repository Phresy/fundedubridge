// components/Mission.tsx
export default function Mission() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-20 md:grid-cols-2 items-center">
          <div className="relative aspect-square bg-slate-100 overflow-hidden">
             {/* Replace with a high-end grayscale image of a student */}
             <div className="absolute inset-0 bg-bridge-navy/5" />
             <div className="absolute bottom-10 left-10 text-bridge-navy font-serif italic text-2xl">
                "Education is the bridge to the future."
             </div>
          </div>
          
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-bridge-navy md:text-5xl mb-8">
              Double-Impact Strategy
            </h2>
            
            <div className="space-y-12">
              <div>
                <h3 className="text-xl font-bold uppercase tracking-wider text-bridge-emerald mb-4">
                  01. Hardware Distribution
                </h3>
                <p className="text-bridge-slate leading-relaxed">
                  We provide high-spec, refurbished and new laptops to students in STEM and Creative Arts who lack the tools to complete their coursework.
                </p>
              </div>

              <div className="pt-8 border-t border-slate-100">
                <h3 className="text-xl font-bold uppercase tracking-wider text-bridge-emerald mb-4">
                  02. Financial Bridges
                </h3>
                <p className="text-bridge-slate leading-relaxed">
                  Direct micro-grants for tuition gaps, textbooks, and essential living expenses, allowing students to focus on excellence rather than survival.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}