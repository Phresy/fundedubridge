// components/Services.tsx
export default function Services() {
  return (
    <section className="py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          
          {/* Pillar 1 */}
          <div className="space-y-8">
            <div className="h-125 bg-bridge-navy overflow-hidden relative group">
               {/* This represents a high-quality B&W photo placeholder */}
               <div className="absolute inset-0 bg-[url('/laptop-context.jpg')] bg-cover grayscale opacity-60 group-hover:scale-105 transition-transform duration-700" />
            </div>
            <h3 className="text-3xl font-serif italic text-bridge-navy">Hardware Provisions</h3>
            <p className="text-bridge-slate leading-loose uppercase text-[12px] tracking-widest font-semibold">
              Performance-ready laptops delivered to verified university students in need.
            </p>
          </div>

          {/* Pillar 2 - Offset for Premium Feel */}
          <div className="space-y-8 md:mt-32">
            <div className="h-125 bg-bridge-emerald overflow-hidden relative group">
               <div className="absolute inset-0 bg-[url('/funding-context.jpg')] bg-cover grayscale opacity-40 group-hover:scale-105 transition-transform duration-700" />
            </div>
            <h3 className="text-3xl font-serif italic text-bridge-navy">Direct Micro-Grants</h3>
            <p className="text-bridge-slate leading-loose uppercase text-[12px] tracking-widest font-semibold">
              Unrestricted financial support for tuition, research, and educational survival.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}