// app/page.tsx
import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="bg-white text-bridge-navy">
      
      {/* SECTION 1: MINIMAL HERO */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 border-b border-slate-100">
        <span className="text-[10px] tracking-[0.6em] uppercase font-bold text-bridge-emerald mb-8 block">
          Established 2026 / Global Initiative
        </span>
        <h1 className="text-7xl md:text-[12rem] font-bold leading-[0.85] tracking-tighter mb-12">
          FUND THE <br />
          <span className="font-serif italic font-light text-bridge-emerald">FUTURE.</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <p className="text-xl md:text-3xl leading-tight tracking-tight text-bridge-slate max-w-xl">
            We provide high-performance hardware and financial liquidity to university students who lead with ambition but lack the tools.
          </p>
          <div className="flex flex-col gap-4">
            {/* LINKED TO THE NEW APPLICATION PAGE */}
            <Link 
              href="/apply" 
              className="w-full md:w-80 bg-bridge-navy text-white py-6 text-center tracking-[0.3em] uppercase text-[10px] font-bold hover:bg-bridge-emerald transition-all duration-300"
            >
              Apply for Support
            </Link>
           
          </div>
        </div>
      </section>

      {/* SECTION 2: BENTO IMPACT GRID */}
      <section className="p-6 md:p-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-slate-50 p-12 flex flex-col justify-between min-h-[400px]">
          <h2 className="text-4xl font-serif italic text-bridge-navy">The Digital Divide</h2>
          <p className="max-w-md text-bridge-slate leading-relaxed">
            Over 40% of students in developing regions struggle to complete degrees due to lack of personal computing power. We bridge that gap directly.
          </p>
        </div>
        
        <div className="bg-bridge-navy text-white p-12 flex flex-col justify-between min-h-[400px]">
          <span className="text-6xl md:text-7xl font-bold tracking-tighter text-bridge-emerald">2.4k</span>
          <p className="text-[10px] tracking-[0.3em] uppercase opacity-60 font-bold">Laptops Shipped</p>
        </div>

        <div className="bg-bridge-emerald text-white p-12 flex flex-col justify-between min-h-[400px]">
          <span className="text-6xl md:text-7xl font-bold tracking-tighter">$1.2M</span>
          <p className="text-[10px] tracking-[0.3em] uppercase opacity-80 font-bold">Grants Disbursed</p>
        </div>

        <div className="md:col-span-2 bg-slate-900 text-white p-12 flex flex-col justify-center items-center text-center min-h-[400px] border border-white/10">
          <h3 className="text-3xl font-bold mb-4 tracking-tight uppercase">Privacy First Verification</h3>
          <p className="max-w-md opacity-70 mb-8 leading-relaxed">
            Verification is handled through secure institutional channels. No accounts, no persistent tracking, and zero friction.
          </p>
          <div className="h-px w-20 bg-bridge-emerald"></div>
        </div>
      </section>

      {/* SECTION 3: THE PROCESS BLOCK */}
      <section className="px-6 md:px-20 py-32 bg-white">
        <div className="border-t border-bridge-navy pt-12 flex flex-col md:flex-row justify-between gap-20">
          <h2 className="text-5xl font-bold tracking-tighter uppercase">How it <br />Works</h2>
          <div className="space-y-20 max-w-2xl">
            <div className="group">
              <span className="text-bridge-emerald font-bold font-serif italic text-2xl mr-4">01</span>
              <h4 className="inline text-2xl font-bold uppercase tracking-widest">Submit Identity</h4>
              <p className="mt-4 text-bridge-slate leading-relaxed">Provide your institutional credentials and a brief statement of your current hardware or funding needs.</p>
            </div>
            <div className="group">
              <span className="text-bridge-emerald font-bold font-serif italic text-2xl mr-4">02</span>
              <h4 className="inline text-2xl font-bold uppercase tracking-widest">Review & Approval</h4>
              <p className="mt-4 text-bridge-slate leading-relaxed">Our board reviews applications within 72 hours based on academic standing and financial urgency.</p>
            </div>
            <div className="group">
              <span className="text-bridge-emerald font-bold font-serif italic text-2xl mr-4">03</span>
              <h4 className="inline text-2xl font-bold uppercase tracking-widest">Express Logistics</h4>
              <p className="mt-4 text-bridge-slate leading-relaxed">Hardware is shipped via express courier or funds are wired directly to your student ledger.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PREMIUM CTA BLOCK (REPLACED FORM) */}
      <section className="px-6 md:px-20 py-40 bg-slate-50 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase text-bridge-navy mb-8">
            Ready to <span className="font-serif italic font-light">Begin?</span>
          </h2>
          <p className="text-bridge-slate mb-12 max-w-lg mx-auto leading-relaxed">
            Direct support for direct impact. If you are an enrolled student in need of tools for excellence, the bridge is open.
          </p>
          <Link 
            href="/apply" 
            className="inline-block bg-bridge-navy text-white px-20 py-6 tracking-[0.3em] uppercase text-[10px] font-bold hover:bg-bridge-emerald transition-all duration-300 shadow-xl shadow-navy/10"
          >
            Open Application
          </Link>
          <p className="text-[9px] tracking-[0.2em] uppercase font-medium text-bridge-slate mt-8 opacity-60">
            No registration required • Secure verification
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="p-20 bg-white flex flex-col items-center border-t border-slate-100">
        <p className="text-[10px] tracking-[1em] uppercase font-bold text-bridge-slate/50">
          fundedubridge.online
        </p>
      </footer>
    </main>
  );
}