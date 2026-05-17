export default function CTA() {
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-gradient-to-br from-violet-600 to-violet-800 rounded-3xl p-12 shadow-2xl shadow-violet-200">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            Stop guessing. Start forecasting.
          </h2>
          <p className="text-violet-200 text-lg mb-8 max-w-xl mx-auto">
            Join 2,400+ SaaS teams who replaced their broken spreadsheets with ForecastIQ.
            Set up in minutes, present with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="bg-white text-violet-700 hover:bg-violet-50 px-8 py-3.5 rounded-xl font-semibold text-base transition-colors shadow-lg">
              Start your free trial →
            </button>
            <button className="bg-violet-700/50 hover:bg-violet-700/70 border border-violet-500 text-white px-8 py-3.5 rounded-xl font-semibold text-base transition-colors">
              Book a demo
            </button>
          </div>
          <p className="text-violet-300 text-sm mt-6">
            14-day free trial · No credit card required · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
