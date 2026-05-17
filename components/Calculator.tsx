"use client";
import { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface MonthData {
  month: string;
  base: number;
  bull: number;
  bear: number;
}

function formatCurrency(val: number): string {
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(2)}M`;
  if (val >= 1_000) return `$${(val / 1_000).toFixed(1)}K`;
  return `$${val.toFixed(0)}`;
}

function formatPct(val: number): string {
  return `${val.toFixed(1)}%`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function getMonthLabel(offset: number): string {
  const now = new Date();
  const idx = (now.getMonth() + offset) % 12;
  return MONTHS[idx];
}

function projectARR(
  startingMRR: number,
  growthRate: number, // monthly %
  churnRate: number, // monthly %
  expansionRate: number, // monthly % of existing MRR
  months: number
): number[] {
  const results = [startingMRR * 12];
  let mrr = startingMRR;
  for (let i = 0; i < months; i++) {
    const newMRR = mrr * (growthRate / 100);
    const churnedMRR = mrr * (churnRate / 100);
    const expansionMRR = mrr * (expansionRate / 100);
    mrr = mrr + newMRR - churnedMRR + expansionMRR;
    results.push(mrr * 12);
  }
  return results;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string; color: string }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
        <p className="font-semibold text-slate-700 mb-2">{label}</p>
        {payload.map((p) => (
          <div key={p.name} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }}></div>
            <span className="text-slate-500 capitalize">{p.name}:</span>
            <span className="font-semibold text-slate-800">{formatCurrency(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Calculator() {
  const [currentMRR, setCurrentMRR] = useState(50000);
  const [growthRate, setGrowthRate] = useState(8);
  const [churnRate, setChurnRate] = useState(2);
  const [expansionRate, setExpansionRate] = useState(1.5);

  const chartData: MonthData[] = useMemo(() => {
    const base = projectARR(currentMRR, growthRate, churnRate, expansionRate, 12);
    const bull = projectARR(currentMRR, growthRate * 1.3, churnRate * 0.7, expansionRate * 1.5, 12);
    const bear = projectARR(currentMRR, growthRate * 0.6, churnRate * 1.5, expansionRate * 0.5, 12);
    return base.map((_, i) => ({
      month: i === 0 ? "Now" : getMonthLabel(i),
      base: Math.round(base[i]),
      bull: Math.round(bull[i]),
      bear: Math.round(bear[i]),
    }));
  }, [currentMRR, growthRate, churnRate, expansionRate]);

  const finalBase = chartData[chartData.length - 1].base;
  const finalBull = chartData[chartData.length - 1].bull;
  const finalBear = chartData[chartData.length - 1].bear;
  const currentARR = currentMRR * 12;

  const nrr = useMemo(() => {
    // NRR = (Starting MRR + Expansion - Churn) / Starting MRR * 100
    const annualExpansion = (expansionRate / 100) * 12 * currentMRR;
    const annualChurn = (churnRate / 100) * 12 * currentMRR;
    return ((currentMRR * 12 + annualExpansion - annualChurn) / (currentMRR * 12)) * 100;
  }, [currentMRR, expansionRate, churnRate]);

  const baseGrowth = ((finalBase - currentARR) / currentARR) * 100;

  return (
    <section id="calculator" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-violet-600 uppercase tracking-widest mb-3">Live ARR Calculator</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            See your 12-month forecast now
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Adjust the sliders below. Bear, base, and bull scenarios update in real time.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden">
          <div className="grid lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            {/* Controls */}
            <div className="lg:col-span-2 p-8">
              <h3 className="text-base font-semibold text-slate-900 mb-6">Your inputs</h3>

              <div className="space-y-7">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-700">Current MRR</label>
                    <span className="text-sm font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded">
                      {formatCurrency(currentMRR)}/mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5000}
                    max={500000}
                    step={5000}
                    value={currentMRR}
                    onChange={(e) => setCurrentMRR(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-slate-400">$5K</span>
                    <span className="text-xs text-slate-400">$500K</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-700">Monthly new MRR growth</label>
                    <span className="text-sm font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded">
                      {formatPct(growthRate)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    step={0.5}
                    value={growthRate}
                    onChange={(e) => setGrowthRate(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-slate-400">1%</span>
                    <span className="text-xs text-slate-400">30%</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-700">Monthly churn rate</label>
                    <span className="text-sm font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                      {formatPct(churnRate)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={10}
                    step={0.1}
                    value={churnRate}
                    onChange={(e) => setChurnRate(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-slate-400">0.1%</span>
                    <span className="text-xs text-slate-400">10%</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-700">Monthly expansion rate</label>
                    <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                      {formatPct(expansionRate)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={8}
                    step={0.1}
                    value={expansionRate}
                    onChange={(e) => setExpansionRate(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-slate-400">0%</span>
                    <span className="text-xs text-slate-400">8%</span>
                  </div>
                </div>
              </div>

              {/* Summary stats */}
              <div className="mt-8 pt-6 border-t border-slate-100 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">Current ARR</span>
                  <span className="text-sm font-semibold text-slate-900">{formatCurrency(currentARR)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">Projected ARR (base)</span>
                  <span className="text-sm font-semibold text-violet-600">{formatCurrency(finalBase)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">ARR growth (12 months)</span>
                  <span className={`text-sm font-semibold ${baseGrowth >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                    {baseGrowth >= 0 ? "+" : ""}{formatPct(baseGrowth)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">Net Revenue Retention</span>
                  <span className={`text-sm font-semibold ${nrr >= 100 ? "text-emerald-600" : "text-rose-600"}`}>
                    {formatPct(nrr)}
                  </span>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="lg:col-span-3 p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-base font-semibold text-slate-900">12-Month ARR Projection</h3>
                <div className="flex gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-violet-500"></div>
                    <span className="text-slate-500">Base</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-emerald-500"></div>
                    <span className="text-slate-500">Bull</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-rose-400"></div>
                    <span className="text-slate-500">Bear</span>
                  </div>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorBase" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorBull" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorBear" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis
                    tickFormatter={(v) => formatCurrency(v)}
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    width={70}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="bull" name="bull" stroke="#10b981" strokeWidth={2} fill="url(#colorBull)" dot={false} strokeDasharray="4 2" />
                  <Area type="monotone" dataKey="base" name="base" stroke="#7c3aed" strokeWidth={2.5} fill="url(#colorBase)" dot={false} />
                  <Area type="monotone" dataKey="bear" name="bear" stroke="#f43f5e" strokeWidth={2} fill="url(#colorBear)" dot={false} strokeDasharray="4 2" />
                </AreaChart>
              </ResponsiveContainer>

              {/* Scenario summary */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                {[
                  { label: "Bear case", value: finalBear, color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" },
                  { label: "Base case", value: finalBase, color: "text-violet-700", bg: "bg-violet-50", border: "border-violet-100" },
                  { label: "Bull case", value: finalBull, color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-100" },
                ].map((s) => (
                  <div key={s.label} className={`${s.bg} ${s.border} border rounded-xl p-3 text-center`}>
                    <p className="text-xs text-slate-500 mb-1">{s.label}</p>
                    <p className={`text-base font-bold ${s.color}`}>{formatCurrency(s.value)}</p>
                    <p className="text-xs text-slate-400 mt-0.5">ARR in 12 mo</p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-400 mt-4 text-center">
                Bull = 130% growth, 70% churn, 150% expansion · Bear = 60% growth, 150% churn, 50% expansion
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-slate-500 text-sm mb-4">Want to save this model and collaborate with your team?</p>
          <button className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-violet-200">
            Create your free account →
          </button>
        </div>
      </div>
    </section>
  );
}
