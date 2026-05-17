export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-100 rounded-full px-4 py-1.5 mb-8">
          <div className="w-1.5 h-1.5 rounded-full bg-violet-500"></div>
          <span className="text-xs font-medium text-violet-700 tracking-wide uppercase">Built for SaaS founders & CFOs</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight mb-6">
          Revenue forecasting
          <br />
          <span className="text-violet-600">that actually makes sense</span>
        </h1>

        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Model your ARR growth, stress-test scenarios, and walk into every board meeting with numbers you can defend.
          No spreadsheets required.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-16">
          <a href="#calculator">
            <button className="w-full sm:w-auto bg-violet-600 hover:bg-violet-700 text-white px-8 py-3.5 rounded-xl font-semibold text-base transition-colors shadow-lg shadow-violet-200">
              Try the live calculator →
            </button>
          </a>
          <a href="#how-it-works">
            <button className="w-full sm:w-auto bg-slate-50 hover:bg-slate-100 text-slate-700 px-8 py-3.5 rounded-xl font-semibold text-base transition-colors border border-slate-200">
              See how it works
            </button>
          </a>
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            No credit card required
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            14-day free trial
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Trusted by 2,400+ SaaS teams
          </div>
        </div>
      </div>

      {/* Dashboard preview */}
      <div className="max-w-5xl mx-auto mt-16">
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl border border-slate-200 p-1 shadow-2xl shadow-slate-200">
          <div className="bg-white rounded-xl border border-slate-100 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="flex-1 bg-slate-100 rounded-md h-6 flex items-center px-3">
                <span className="text-xs text-slate-400">app.forecastiq.com/dashboard</span>
              </div>
            </div>

            {/* Mock dashboard content */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: "Current ARR", value: "$2.4M", delta: "+34%", color: "text-emerald-600" },
                { label: "Projected ARR (12mo)", value: "$6.1M", delta: "+154%", color: "text-violet-600" },
                { label: "Net Revenue Retention", value: "118%", delta: "+8pp", color: "text-blue-600" },
              ].map((stat) => (
                <div key={stat.label} className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                  <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className={`text-xs font-medium mt-1 ${stat.color}`}>{stat.delta} vs last period</p>
                </div>
              ))}
            </div>

            {/* Mock chart bars */}
            <div className="bg-slate-50 rounded-lg border border-slate-100 p-4 h-32 flex items-end gap-1.5">
              {[30, 38, 42, 50, 55, 62, 70, 80, 88, 96, 105, 120].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-sm ${i >= 7 ? "bg-violet-300" : "bg-violet-500"}`}
                    style={{ height: `${h}%` }}
                  ></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 px-1">
              {["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"].map((m) => (
                <span key={m} className="text-xs text-slate-400">{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
