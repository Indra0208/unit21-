import React, { useState } from 'react';
import { BENEFIT_RISK_PAIRS, INDUSTRY_SECTORS } from '../data/reportData';

export const ImpactMatrix: React.FC = () => {
  const [selectedPairId, setSelectedPairId] = useState<string>('all');

  const filteredPairs =
    selectedPairId === 'all'
      ? BENEFIT_RISK_PAIRS
      : BENEFIT_RISK_PAIRS.filter((p) => p.id === selectedPairId);

  return (
    <section id="impact" className="py-16 border-b border-stone-200 scroll-mt-20">
      <div className="mb-10">
        <p className="font-mono text-xs tracking-widest uppercase text-stone-500">
          Section 03 · Criteria A.P2, A.M1 &amp; A.D1 · Analytical Synthesis
        </p>
        <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-stone-900">
          Comparative Analysis of Benefits, Risks &amp; Cross-Industry Impact
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-stone-600">
          Merit and Distinction analysis requires examining how AI benefits and drawbacks interact as coupled trade-offs—and why the net balance differs sharply between tightly regulated human-safety sectors and commercial digital ecosystems.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="no-print mb-8 flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFE7] border border-stone-200 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setSelectedPairId('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
            selectedPairId === 'all'
              ? 'bg-white text-[#1E3A8A] shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          All Trade-Off Dimensions
        </button>
        {BENEFIT_RISK_PAIRS.map((pair) => (
          <button
            key={pair.id}
            type="button"
            onClick={() => setSelectedPairId(pair.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPairId === pair.id
                ? 'bg-white text-[#1E3A8A] shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {pair.dimension.split(' vs. ')[0]}
          </button>
        ))}
      </div>

      {/* Paired Tension Analysis */}
      <div className="space-y-6 mb-14">
        {filteredPairs.map((pair) => (
          <div
            key={pair.id}
            className="bg-white border border-stone-200 rounded-lg p-6 lg:p-7 print-break-inside-avoid"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-100">
              <h3 className="font-serif text-xl font-semibold text-stone-900">
                {pair.dimension}
              </h3>
              <span className="text-xs text-stone-500">
                Primary Exposure · {pair.sectorsMostAffected}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                  Operational Upside · {pair.benefitTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  {pair.benefitAnalysis}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                  Systemic Drawback · {pair.riskTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  {pair.riskAnalysis}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-baseline gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] shrink-0">
                Engineering Mitigation:
              </span>
              <span className="text-sm text-stone-700 leading-relaxed">
                {pair.mitigationStrategy}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Cross-Sector Comparative Impact Table */}
      <div className="bg-white border border-stone-200 rounded-lg overflow-hidden print-break-inside-avoid">
        <div className="px-6 py-5 border-b border-stone-200">
          <h3 className="font-serif text-xl font-semibold text-stone-900">
            Cross-Sector Impact &amp; Commercial Entry Matrix (A.M1 / A.D1)
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            Comparing operational return, statutory friction, and strategic viability for an independent bespoke software firm.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBF9F5] border-b border-stone-200 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <th className="py-3.5 px-6">Industry Sector</th>
                <th className="py-3.5 px-4">Operational ROI</th>
                <th className="py-3.5 px-4">Regulatory Burden</th>
                <th className="py-3.5 px-4">Build Complexity</th>
                <th className="py-3.5 px-4">Typical Time to Value</th>
                <th className="py-3.5 px-6">Strategic Entry Advice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {INDUSTRY_SECTORS.map((sec) => {
                const entryAdvice =
                  sec.id === 'retail'
                    ? 'Immediate Target — RAG search, demand forecasting & personalisation'
                    : sec.id === 'finance'
                    ? 'Strong Target — RegTech NLP & explainable risk dashboards'
                    : sec.id === 'manufacturing'
                    ? 'Selective Target — Route/inventory ML & edge CV (avoid robotics hardware)'
                    : 'Cautious Entry — Focus on admin/scheduling AI over diagnostic medical devices';

                return (
                  <tr key={sec.id} className="hover:bg-[#FBF9F5]/60 transition-colors">
                    <td className="py-4 px-6 font-semibold text-stone-900">{sec.name}</td>
                    <td className="py-4 px-4 text-stone-800">{sec.impactProfile.operationalROI}</td>
                    <td className="py-4 px-4 text-stone-800">{sec.impactProfile.regulatoryBurden}</td>
                    <td className="py-4 px-4 text-stone-800">{sec.impactProfile.implementationComplexity}</td>
                    <td className="py-4 px-4 font-mono text-xs tabular-nums text-stone-700">
                      {sec.impactProfile.timeToValue}
                    </td>
                    <td className="py-4 px-6 text-stone-700 leading-relaxed">{entryAdvice}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
