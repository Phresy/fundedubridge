"use client";

import React, { useState, useEffect } from 'react';
import { sendApplicationEmail } from '@/app/actions/sendEmail';

export default function ApplicationForm() {
  const [step, setStep] = useState(1);
  const [search, setSearch] = useState("");
  const [universities, setUniversities] = useState<string[]>([]);
  const [selectedUni, setSelectedUni] = useState("");
  const [category, setCategory] = useState("");
  const [fullName, setFullName] = useState("");
  const [reason, setReason] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // University Fetcher logic remains the same...
  useEffect(() => {
    const fetchUnis = async () => {
      if (search.length < 3 || selectedUni === search) {
        setUniversities([]);
        return;
      }
      try {
        const res = await fetch(`https://universities.hipo.labs.com/search?name=${encodeURIComponent(search)}`);
        const data = await res.json();
        setUniversities(data.map((u: any) => u.name).slice(0, 5));
      } catch (err) { setUniversities([]); }
    };
    const timer = setTimeout(fetchUnis, 300);
    return () => clearTimeout(timer);
  }, [search, selectedUni]);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = await sendApplicationEmail({
      fullName,
      university: selectedUni,
      category,
      reason
    });

    if (result.success) {
      setIsSubmitted(true);
    } else {
      alert("Submission failed. Please check your connection or try again.");
    }
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-32 text-center animate-in fade-in zoom-in duration-700">
        <div className="w-16 h-0.5 bg-bridge-emerald mx-auto mb-8" />
        <h2 className="text-5xl font-serif italic text-bridge-navy mb-6">Application Logged.</h2>
        <p className="text-bridge-slate leading-relaxed mb-12">
          Thank you, {fullName.split(' ')[0]}. Your statement has been emailed to our review board. 
          Expect a response via your institutional channel within 72 hours.
        </p>
        <button onClick={() => window.location.href = '/'} className="text-[10px] font-bold tracking-[0.3em] uppercase border-b border-bridge-navy pb-2 hover:text-bridge-emerald transition-colors">
          Return to Mission
        </button>
      </div>
    );
  }

  return (
    <section className="py-20 bg-white min-h-[700px]">
      <div className="max-w-2xl mx-auto px-6">
        <div className="flex gap-2 mb-16">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`h-1 flex-1 transition-all duration-700 ${step >= i ? 'bg-bridge-navy' : 'bg-slate-100'}`} />
          ))}
        </div>

        <form onSubmit={step === 3 ? handleFinalSubmit : handleNext}>
          {/* PHASE 1: IDENTITY */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h2 className="text-4xl font-serif italic mb-8 text-bridge-navy text-center">Student Identity</h2>
              <div className="space-y-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-bridge-slate">Full Legal Name</label>
                  <input required type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="border-b border-slate-200 py-4 focus:border-bridge-navy outline-none transition-all" placeholder="As it appears on your ID" />
                </div>
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-bridge-slate">University</label>
                  <input required type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="border-b border-slate-200 py-4 focus:border-bridge-navy outline-none" placeholder="Search institution..." />
                  {universities.length > 0 && (
                    <div className="absolute top-full w-full bg-white border border-slate-100 shadow-2xl z-50">
                      {universities.map((uni) => (
                        <button key={uni} type="button" onClick={() => { setSelectedUni(uni); setSearch(uni); setUniversities([]); }} className="w-full text-left px-4 py-3 text-xs hover:bg-slate-50 border-b border-slate-50">
                          {uni}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PHASE 2: CATEGORY & JUSTIFICATION */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h2 className="text-4xl font-serif italic mb-8 text-bridge-navy text-center">Requirement</h2>
              <div className="grid grid-cols-2 gap-4 mb-10">
                {['Laptop Provision', 'Financial Grant'].map((cat) => (
                  <button key={cat} type="button" onClick={() => setCategory(cat)} className={`p-6 text-left border transition-all duration-300 ${category === cat ? 'border-bridge-navy bg-slate-50' : 'border-slate-100'}`}>
                    <span className="text-[9px] font-bold uppercase tracking-[0.1em] block mb-1 opacity-50">Type</span>
                    <span className="text-sm font-bold">{cat}</span>
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-bridge-slate mb-2">Statement of Need</label>
                <textarea required rows={5} value={reason} onChange={(e) => setReason(e.target.value)} className="w-full border border-slate-200 p-6 focus:border-bridge-navy outline-none resize-none text-sm leading-relaxed" placeholder="Explain how this support will impact your academic performance..." />
              </div>
            </div>
          )}

          {/* PHASE 3: SUMMARY */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h2 className="text-4xl font-serif italic mb-8 text-bridge-navy text-center">Review Details</h2>
              <div className="bg-slate-50 p-8 border border-slate-100 space-y-6 mb-8">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-bridge-slate tracking-widest block mb-1">Applicant</span>
                    <span className="text-xs font-medium">{fullName}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-bridge-slate tracking-widest block mb-1">Request</span>
                    <span className="text-xs font-medium">{category}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold text-bridge-slate tracking-widest block mb-1">Statement</span>
                  <p className="text-xs font-medium text-bridge-navy line-clamp-3 leading-relaxed italic">"{reason}"</p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-16 flex justify-between items-center border-t border-slate-100 pt-8">
            {step > 1 && (
              <button type="button" onClick={() => setStep(step - 1)} className="text-[10px] font-bold tracking-widest uppercase text-bridge-slate hover:text-bridge-navy">
                Back
              </button>
            )}
            <div className="flex-1" />
            <button 
              type="submit"
              disabled={(step === 2 && (!category || reason.length < 10)) || isSubmitting}
              className={`px-12 py-5 text-[10px] font-bold tracking-widest uppercase transition-all ${
                (step === 2 && (!category || reason.length < 10)) || isSubmitting ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-bridge-navy text-white hover:bg-bridge-emerald shadow-lg'
              }`}
            >
              {isSubmitting ? "Sending..." : step === 3 ? "Submit Application" : "Continue"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}