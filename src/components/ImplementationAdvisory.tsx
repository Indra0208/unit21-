import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  ARCHITECTURE_OPTIONS,
  IMPLEMENTATION_FACTORS,
  ROADMAP_PHASES
} from '../data/reportData';

export const ImplementationAdvisory: React.FC = () => {
  const [selectedFactorId, setSelectedFactorId] = useState<string>('all');
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  const visibleFactors =
    selectedFactorId === 'all'
      ? IMPLEMENTATION_FACTORS
      : IMPLEMENTATION_FACTORS.filter((f) => f.id === selectedFactorId);

  const toggleQuestion = (questionText: string) => {
    setCheckedQuestions((prev) => ({
      ...prev,
      [questionText]: !prev[questionText]
    }));
  };

  return (
    <section id="strategy" className="py-16 border-b border-stone-200 scroll-mt-20">
      <div className="mb-10">
        <p className="font-mono text-xs tracking-widest uppercase text-stone-500">
          Section 04 · Criteria A.M1 &amp; A.D1 · Strategic Advisory for the Company Owner
        </p>
        <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-stone-900">
          Implementation Factors &amp; Diversification Strategy
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-stone-600">
          Expanding a bespoke software company into AI fails if models are treated like deterministic CRUD software. Delivering durable client value requires governing data quality, architecture economics, statutory compliance, and ongoing MLOps drift monitoring.
        </p>
      </div>

      {/* 4.1 Six Implementation Factors */}
      <div className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
          <div>
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              4.1 Six Critical Factors in Organisational AI Adoption
            </h3>
            <p className="text-sm text-stone-600 mt-1">
              Technical, legal, and organisational prerequisites assessed prior to commissioning bespoke AI builds.
            </p>
          </div>
          <div className="no-print inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE7] border border-stone-200 rounded-lg">
            <button
              type="button"
              onClick={() => setSelectedFactorId('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedFactorId === 'all'
                  ? 'bg-white text-[#1E3A8A] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All 6 Factors
            </button>
            {IMPLEMENTATION_FACTORS.map((factor) => (
              <button
                key={factor.id}
                type="button"
                onClick={() => setSelectedFactorId(factor.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedFactorId === factor.id
                    ? 'bg-white text-[#1E3A8A] shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {factor.index}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleFactors.map((factor) => (
            <article
              key={factor.id}
              className={`bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between print-break-inside-avoid ${
                visibleFactors.length === 1 ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-stone-500 tabular-nums">
                  Implementation Factor {factor.index}
                </p>
                <h4 className="mt-1.5 font-serif text-xl font-semibold text-stone-900">
                  {factor.title}
                </h4>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-stone-800">
                  {factor.summary}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {factor.technicalDetail}
                </p>

                <div className="mt-4 p-3.5 bg-[#FBF9F5] border border-stone-200 rounded-md">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                    Commercial Implication for Our Firm
                  </p>
                  <p className="mt-1 text-xs text-stone-700 leading-relaxed">
                    {factor.commercialImplication}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                  Pre-Build Due-Diligence Checklist
                </p>
                <div className="space-y-1.5">
                  {factor.checklistQuestions.map((q) => {
                    const checked = !!checkedQuestions[q];
                    return (
                      <button
                        key={q}
                        type="button"
                        onClick={() => toggleQuestion(q)}
                        className="w-full text-left flex items-start gap-2.5 p-1.5 rounded-md hover:bg-[#FBF9F5] transition-colors cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                              : 'bg-white border-stone-300'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                        </span>
                        <span className={`text-xs leading-relaxed ${checked ? 'text-stone-500 line-through' : 'text-stone-700'}`}>
                          {q}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 4.2 Build vs Fine-Tune vs API Economics */}
      <div className="mb-14 bg-white border border-stone-200 rounded-lg overflow-hidden print-break-inside-avoid">
        <div className="px-6 py-5 border-b border-stone-200">
          <h3 className="font-serif text-xl font-semibold text-stone-900">
            4.2 Technical Delivery Economics: Build vs. Fine-Tune vs. API Integration
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            Capital efficiency analysis guiding how our software engineering team should architect client AI projects.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBF9F5] border-b border-stone-200 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <th className="py-3.5 px-6">Architecture Approach</th>
                <th className="py-3.5 px-4">Upfront Cost</th>
                <th className="py-3.5 px-4">Deployment Time</th>
                <th className="py-3.5 px-4">Data Control</th>
                <th className="py-3.5 px-6">Strategic Verdict for Our Firm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {ARCHITECTURE_OPTIONS.map((opt) => (
                <tr key={opt.id} className="hover:bg-[#FBF9F5]/60 transition-colors">
                  <td className="py-4 px-6">
                    <p className="font-semibold text-stone-900">{opt.approach}</p>
                    <p className="text-xs text-stone-500 mt-0.5">{opt.bestSuitedFor}</p>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs tabular-nums text-stone-800 whitespace-nowrap">
                    {opt.upfrontCost}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs tabular-nums text-stone-800 whitespace-nowrap">
                    {opt.timeToDeploy}
                  </td>
                  <td className="py-4 px-4 text-xs text-stone-700">{opt.dataControl}</td>
                  <td className="py-4 px-6 text-stone-700 leading-relaxed">{opt.recommendationForFirm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4.3 18-Month Diversification Roadmap */}
      <div>
        <h3 className="font-serif text-xl font-semibold text-stone-900 mb-2">
          4.3 Recommended 18-Month Diversification Roadmap for the Company Owner
        </h3>
        <p className="text-sm text-stone-600 mb-6 max-w-3xl">
          Rather than attempting costly bespoke deep-learning research, the company should leverage its existing full-stack integration strengths across three staged phases.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ROADMAP_PHASES.map((phase) => (
            <div
              key={phase.phase}
              className="bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between print-break-inside-avoid"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-stone-500 tabular-nums">
                  <span>{phase.phase}</span>
                  <span>{phase.timeframe}</span>
                </div>
                <h4 className="mt-2 font-serif text-lg font-semibold text-stone-900">
                  {phase.title}
                </h4>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">{phase.focus}</p>
                <ul className="mt-4 space-y-2 text-sm text-stone-700">
                  {phase.deliverables.map((item) => (
                    <li key={item} className="leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-stone-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                  Commercial Risk Control
                </p>
                <p className="mt-1 text-xs text-stone-600 leading-relaxed">{phase.riskControl}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
