import React, { useState } from 'react';
import { AI_FOUNDATIONS, LEARNING_PARADIGMS, SUB_DISCIPLINES } from '../data/reportData';

export const ConceptExplorer: React.FC = () => {
  const [selectedParadigmId, setSelectedParadigmId] = useState<string>('all');
  const [selectedDisciplineId, setSelectedDisciplineId] = useState<string>('all');

  const visibleParadigms =
    selectedParadigmId === 'all'
      ? LEARNING_PARADIGMS
      : LEARNING_PARADIGMS.filter((p) => p.id === selectedParadigmId);

  const visibleDisciplines =
    selectedDisciplineId === 'all'
      ? SUB_DISCIPLINES
      : SUB_DISCIPLINES.filter((d) => d.id === selectedDisciplineId);

  return (
    <section id="concepts" className="py-16 border-b border-stone-200 scroll-mt-20">
      <div className="mb-10">
        <p className="font-mono text-xs tracking-widest uppercase text-stone-500">
          Section 01 · Criterion A.P1 · Theoretical Foundations
        </p>
        <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-stone-900">
          Fundamental Concepts of Artificial Intelligence &amp; Sub-Disciplines
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-stone-600">
          Before advising commercial clients on AI adoption, our engineering team must distinguish marketing rhetoric from concrete computational capabilities. Modern enterprise AI relies on specialised sub-disciplines designed to solve well-bounded operational problems.
        </p>
      </div>

      {/* 1.1 Narrow vs Strong AI */}
      <div className="mb-14">
        <h3 className="font-serif text-xl font-semibold text-stone-900 mb-5">
          1.1 Artificial Narrow Intelligence (ANI) versus Artificial General Intelligence (AGI)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AI_FOUNDATIONS.narrowVsStrong.map((item) => (
            <div
              key={item.classification}
              className="bg-white border border-stone-200 rounded-lg p-6 print-break-inside-avoid"
            >
              <p className="font-mono text-xs text-[#1E3A8A] uppercase tracking-wider">
                {item.scope}
              </p>
              <h4 className="mt-1.5 font-serif text-lg font-semibold text-stone-900">
                {item.classification}
              </h4>
              <p className="mt-2 text-sm font-medium text-stone-800">{item.currentReality}</p>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.characteristics}</p>
              <div className="mt-4 pt-4 border-t border-stone-100">
                <p className="text-xs font-semibold text-stone-700">Advisory Relevance</p>
                <p className="mt-1 text-sm text-stone-600 leading-relaxed">{item.commercialRelevance}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 1.2 Symbolic vs Statistical Callout (top/bottom hairline, no left accent stripe) */}
        <div className="mt-8 py-6 border-y border-stone-300/80">
          <p className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-2">
            1.2 Paradigm Shift · Symbolic Logic to Statistical Learning
          </p>
          <p className="text-base leading-relaxed text-stone-700 max-w-4xl">
            {AI_FOUNDATIONS.symbolicVsStatistical}
          </p>
        </div>
      </div>

      {/* 1.3 Learning Paradigms */}
      <div className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
          <div>
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              1.3 Core Machine Learning Paradigms
            </h3>
            <p className="text-sm text-stone-600 mt-1">
              Comparing data prerequisites, mathematical mechanisms, and commercial trade-offs across all three paradigms.
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Machine learning paradigms"
            className="no-print inline-flex flex-wrap items-center p-1 bg-[#F3EFE7] border border-stone-200 rounded-lg shrink-0"
          >
            <button
              role="tab"
              aria-selected={selectedParadigmId === 'all'}
              type="button"
              onClick={() => setSelectedParadigmId('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedParadigmId === 'all'
                  ? 'bg-white text-[#1E3A8A] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Paradigms
            </button>
            {LEARNING_PARADIGMS.map((p) => {
              const active = p.id === selectedParadigmId;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedParadigmId(p.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#1E3A8A] shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {p.name.replace(' (RL)', '')}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          {visibleParadigms.map((paradigm) => (
            <div
              key={paradigm.id}
              className="bg-white border border-stone-200 rounded-lg p-6 lg:p-7 print-break-inside-avoid"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-stone-500 uppercase tracking-wider">
                    Data Prerequisite · {paradigm.dataRequirement}
                  </p>
                  <h4 className="mt-2 font-serif text-xl font-semibold text-stone-900">
                    {paradigm.name}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-700">
                    {paradigm.mechanism}
                  </p>
                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Representative Algorithms
                    </p>
                    <p className="mt-1 font-mono text-xs leading-relaxed text-stone-700">
                      {paradigm.typicalAlgorithms}
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-5 lg:border-l lg:border-stone-200 lg:pl-8 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                      Verified Industry Use Cases
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-stone-700">
                      {paradigm.businessUseCases.map((uc) => (
                        <li key={uc} className="leading-relaxed">
                          • {uc}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                      Primary Operational Limitation
                    </p>
                    <p className="mt-1 text-xs text-stone-700 leading-relaxed">
                      {paradigm.keyLimitation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 1.4 Six Core AI Sub-Disciplines */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
          <div>
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              1.4 Core AI Sub-Disciplines &amp; Specific Industry Needs Solved
            </h3>
            <p className="text-sm text-stone-600 mt-1">
              Full technical breakdown of all six AI sub-disciplines and the commercial bottlenecks they resolve.
            </p>
          </div>
          <div className="no-print inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE7] border border-stone-200 rounded-lg">
            <button
              type="button"
              onClick={() => setSelectedDisciplineId('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedDisciplineId === 'all'
                  ? 'bg-white text-[#1E3A8A] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All 6 Disciplines
            </button>
            {SUB_DISCIPLINES.map((disc) => (
              <button
                key={disc.id}
                type="button"
                onClick={() => setSelectedDisciplineId(disc.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedDisciplineId === disc.id
                    ? 'bg-white text-[#1E3A8A] shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {disc.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleDisciplines.map((disc) => (
            <article
              key={disc.id}
              className={`bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between print-break-inside-avoid ${
                visibleDisciplines.length === 1 ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <span className="font-mono tabular-nums">Sub-Discipline {disc.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{disc.category}</span>
                </div>
                <h4 className="mt-2 font-serif text-xl font-semibold text-stone-900">
                  {disc.name}
                </h4>

                <div className="mt-4 space-y-3.5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Technical Definition &amp; Mechanism
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stone-800">{disc.definition}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{disc.mechanism}</p>
                  </div>

                  <div className="pt-3 border-t border-stone-100">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                      Specific Industry Need Solved (A.P1)
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stone-700">
                      {disc.industryNeedSolved}
                    </p>
                  </div>

                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Real-World Proof · {disc.realWorldExample.organisation}
                    </p>
                    <p className="mt-1 text-sm font-medium text-stone-900">
                      {disc.realWorldExample.application}
                    </p>
                    <p className="mt-1 text-xs text-stone-600 leading-relaxed">
                      Outcome: {disc.realWorldExample.outcome}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                  Software Firm Positioning
                </p>
                <p className="mt-1 text-xs text-stone-700 leading-relaxed">
                  {disc.suitabilityForBespokeFirm}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
