const steps = [
  {
    number: "01",
    title: "Connect your data",
    description: "Link Stripe, Chargebee, or enter your MRR manually. ForecastIQ pulls your real metrics as the starting point.",
  },
  {
    number: "02",
    title: "Set your assumptions",
    description: "Define growth rates, churn rates, expansion targets, and sales capacity. Model each driver independently.",
  },
  {
    number: "03",
    title: "Run scenarios",
    description: "Stress-test your plan. What if churn doubles? What if you hit 150% of quota? Get answers in seconds, not days.",
  },
  {
    number: "04",
    title: "Share & align",
    description: "Export a board deck, share a live link with your CFO, or embed charts into Notion. Everyone sees the same numbers.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-violet-600 uppercase tracking-widest mb-3">How it works</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            From raw data to board-ready forecast
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Set up in under 10 minutes. No finance degree required.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-violet-200 to-transparent z-0 -translate-x-4" />
              )}
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-violet-600 text-white flex items-center justify-center text-lg font-bold mb-4 shadow-lg shadow-violet-200">
                  {step.number}
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
