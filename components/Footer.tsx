export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <span className="text-white font-semibold text-lg">ForecastIQ</span>
            </div>
            <p className="text-sm text-slate-500 max-w-xs">
              Revenue forecasting and scenario planning for SaaS founders and CFOs.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 text-sm">
            <div>
              <p className="text-slate-300 font-medium mb-3">Product</p>
              <div className="space-y-2">
                <p><a href="#features" className="hover:text-slate-200 transition-colors">Features</a></p>
                <p><a href="#calculator" className="hover:text-slate-200 transition-colors">Calculator</a></p>
                <p><a href="#pricing" className="hover:text-slate-200 transition-colors">Pricing</a></p>
                <p><a href="#" className="hover:text-slate-200 transition-colors">Changelog</a></p>
              </div>
            </div>
            <div>
              <p className="text-slate-300 font-medium mb-3">Company</p>
              <div className="space-y-2">
                <p><a href="#" className="hover:text-slate-200 transition-colors">About</a></p>
                <p><a href="#" className="hover:text-slate-200 transition-colors">Blog</a></p>
                <p><a href="#" className="hover:text-slate-200 transition-colors">Careers</a></p>
                <p><a href="#" className="hover:text-slate-200 transition-colors">Contact</a></p>
              </div>
            </div>
            <div>
              <p className="text-slate-300 font-medium mb-3">Legal</p>
              <div className="space-y-2">
                <p><a href="#" className="hover:text-slate-200 transition-colors">Privacy</a></p>
                <p><a href="#" className="hover:text-slate-200 transition-colors">Terms</a></p>
                <p><a href="#" className="hover:text-slate-200 transition-colors">Security</a></p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-600">© 2026 ForecastIQ. All rights reserved.</p>
          <p className="text-xs text-slate-600">Built by <span className="text-slate-500">RichF Labs</span></p>
        </div>
      </div>
    </footer>
  );
}
