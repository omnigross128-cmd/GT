

export default function Home() {
  return (
    <>
    
    
    
    <main className="bg-[#020617] text-white selection:bg-blue-500/30">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
        {/* Ambient Background Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 mb-8 px-3 py-1 rounded-full border border-slate-800 bg-slate-900/50 backdrop-blur-md text-slate-300 text-xs font-medium tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Next-Gen Growth Partner
            </div>

            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9] mb-8">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500">
                Digital Presence
              </span>
            </h1>

            <p className="text-xl text-slate-400 max-w-lg leading-relaxed mb-10">
              GT Marketing transcends traditional agency boundaries, merging data science with creative excellence to scale global brands.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-blue-500 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-2xl shadow-white/10">
                Start a Project
              </button>
              <button className="px-8 py-4 rounded-full border border-slate-700 font-semibold hover:bg-slate-800/50 transition-all">
                Our Methodology
              </button>
            </div>
          </div>

          {/* RIGHT VISUAL - Glass Card Effect */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden aspect-square flex items-center justify-center">
               <img 
                src="https://placehold.co/800x800/1e293b/white?text=Premium+Visual" 
                alt="Growth Analytics" 
                className="object-cover w-full h-full opacity-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST RIBBON (The Stats) ================= */}
      <section className="py-12 border-y border-slate-900 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              ["$150M+", "Revenue Generated"],
              ["500%", "Avg. Growth Rate"],
              ["120+", "Global Partnerships"],
              ["24/7", "Real-time Analytics"]
            ].map(([v, l]) => (
              <div key={l} className="text-center group">
                <div className="text-3xl font-light tracking-tighter mb-1 group-hover:text-blue-400 transition-colors">{v}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES (Bento Grid) ================= */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-4xl md:text-6xl font-bold max-w-xl">
              Precision Services for <span className="text-blue-500">Elite Growth.</span>
            </h2>
            <p className="text-slate-500 max-w-xs pb-2 border-b border-slate-800">
              We specialize in complex growth systems that competitors can't replicate.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: "Performance Marketing", d: "Algorithm-driven media buying that prioritizes unit economics over vanity metrics.", size: "md:col-span-2" },
              { t: "Brand Architecture", d: "Building visual identities that demand market premium.", size: "md:col-span-1" },
              { t: "Conversion Engineering", d: "Merging psychology with UX to turn traffic into brand advocates.", size: "md:col-span-1" },
              { t: "Revenue Ops", d: "Full-stack marketing automation and CRM integration for seamless scaling.", size: "md:col-span-2" },
            ].map((s) => (
              <div
                key={s.t}
                className={`${s.size} group relative p-10 rounded-3xl bg-slate-900/40 border border-slate-800/50 hover:bg-slate-800/40 transition-all duration-500`}
              >
                <div className="mb-20 w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  →
                </div>
                <h3 className="text-2xl font-bold mb-4">{s.t}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA (High Impact) ================= */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto rounded-[3rem] bg-blue-600 p-12 md:p-24 overflow-hidden relative text-center">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 rounded-full border border-white/10" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 rounded-full border border-white/10" />

          <h2 className="text-4xl md:text-7xl font-bold mb-8 relative z-10">
            Let’s define the future <br /> of your brand.
          </h2>
          <button className="px-12 py-6 rounded-full bg-slate-950 text-white font-bold text-lg hover:scale-105 transition transform relative z-10">
            Secure Your Strategy Call
          </button>
        </div>
      </section>

    </main>
    </>
  );
}