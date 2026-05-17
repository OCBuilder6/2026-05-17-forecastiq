const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "For early-stage startups building their first real model.",
    features: [
      "Up to 3 revenue models",
      "Bear / base / bull scenarios",
      "12-month projections",
      "CSV export",
      "1 user",
      "Email support",
    ],
    cta: "Start free trial",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$149",
    period: "/month",
    description: "For scaling teams who need live data and collaboration.",
    features: [
      "Unlimited revenue models",
      "Stripe & Chargebee sync",
      "36-month projections",
      "Cohort & NRR analysis",
      "5 team members",
      "PDF board reports",
      "Variance alerts",
      "Priority support",
    ],
    cta: "Start free trial",
    highlight: true,
    badge: "Most popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For finance teams and multi-product companies.",
    features: [
      "Everything in Growth",
      "Salesforce CRM integration",
      "Custom metrics & KPIs",
      "Unlimited team members",
      "SSO / SAML",
      "Custom data retention",
      "Dedicated CSM",
      "SLA guarantee",
    ],
    cta: "Talk to sales",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-violet-600 uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            All plans include a 14-day free trial. No credit card required to start.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 border flex flex-col ${
                plan.highlight
                  ? "border-violet-500 bg-violet-600 shadow-2xl shadow-violet-200"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-white text-violet-600 text-xs font-bold px-3 py-1 rounded-full border border-violet-200 shadow-sm">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className={`text-sm font-semibold mb-1 ${plan.highlight ? "text-violet-200" : "text-slate-500"}`}>
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? "text-violet-300" : "text-slate-400"}`}>
                    {plan.period}
                  </span>
                </div>
                <p className={`text-sm mt-2 ${plan.highlight ? "text-violet-200" : "text-slate-500"}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? "text-violet-300" : "text-violet-500"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className={`text-sm ${plan.highlight ? "text-violet-100" : "text-slate-600"}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl text-sm font-semibold transition-colors ${
                  plan.highlight
                    ? "bg-white text-violet-600 hover:bg-violet-50"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-400 mt-10">
          All prices in USD. Annual billing saves 20%. Need a custom plan?{" "}
          <a href="#" className="text-violet-600 hover:underline">Contact us</a>.
        </p>
      </div>
    </section>
  );
}
