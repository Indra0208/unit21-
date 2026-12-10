import React, { useState } from 'react';
import { INDUSTRY_SECTORS } from '../data/reportData';

export const SectorDeepDives: React.FC = () => {
  const [selectedSector, setSelectedSector] = useState<string>('all');
  const [imgError, setImgError] = useState(false);

  const visibleSectors =
    selectedSector === 'all'
      ? INDUSTRY_SECTORS
      : INDUSTRY_SECTORS.filter((sec) => sec.id === selectedSector);

  return (
    <section id="sectors" className="py-16 border-b border-stone-200 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-widest uppercase text-stone-500">
            Section 02 · Criteria A.P1, A.P2 &amp; A.D1 · Multi-Sector Investigation
          </p>
          <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-stone-900">
            AI Deployment Across Four Major Industries
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stone-600 max-w-2xl">
            While the brief requires examining at least three industries, this evaluation investigates four distinct sectors—Healthcare, Financial Services, Manufacturing and Logistics, and Retail—to contrast how data availability, physical hardware dependency, and statutory regulation shape AI outcomes.
          </p>
        </div>

        <figure className="lg:col-span-5">
          {!imgError ? (
            <img
              src="/src/assets/images/industry_systems_plate_1796900485409.jpg"
              alt="Isometric architectural illustration connecting healthcare diagnostics, financial data streams, robotic manufacturing arms, and retail supply chains"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full aspect-[4/3] object-cover rounded-lg border border-stone-200"
            />
          ) : (
            <div className="w-full aspect-[4/3] rounded-lg border border-stone-200 bg-[#F3EFE7] flex flex-col items-center justify-center p-6 text-center">
              <p className="font-serif text-lg font-semibold text-stone-800">Four-Sector AI Architecture</p>
              <p className="text-xs text-stone-600 mt-1">Healthcare · Finance · Manufacturing · Retail</p>
            </div>
          )}
          <figcaption className="mt-2 text-xs font-serif italic text-stone-500">
            Fig. 2 — Intersecting AI topologies across clinical diagnostics, banking telemetry, robotics, and supply chains.
          </figcaption>
        </figure>
      </div>

      {/* Interactive Sector Filter Bar */}
      <div className="no-print mb-8 flex flex-wrap items-center gap-2 p-1.5 bg-[#F3EFE7] border border-stone-200 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setSelectedSector('all')}
          className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
            selectedSector === 'all'
              ? 'bg-white text-[#1E3A8A] shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          All Four Sectors
        </button>
        {INDUSTRY_SECTORS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setSelectedSector(sec.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              selectedSector === sec.id
                ? 'bg-white text-[#1E3A8A] shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {sec.shortName}
          </button>
        ))}
      </div>

      {/* Sector Articles (Screen uses filter; Print renders all sectors) */}
      <div className="space-y-12">
        {(typeof window !== 'undefined' ? visibleSectors : INDUSTRY_SECTORS).map((sec) => (
          <article
            key={sec.id}
            className="bg-white border border-stone-200 rounded-lg p-6 lg:p-8 print-break-inside-avoid"
          >
            {/* Header & Operational Profile */}
            <div className="pb-6 border-b border-stone-200">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="font-mono tabular-nums">Sector 2.{sec.index}</span>
                <span aria-hidden="true">·</span>
                <span>ROI: {sec.impactProfile.operationalROI}</span>
                <span aria-hidden="true">·</span>
                <span>Regulation: {sec.impactProfile.regulatoryBurden}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Time to Value: {sec.impactProfile.timeToValue}</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl lg:text-3xl font-semibold text-stone-900">
                {sec.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#1E3A8A]">
                Primary Problem Solved: {sec.primaryNeed}
              </p>
              <p className="mt-4 text-base leading-relaxed text-stone-700 max-w-4xl">
                {sec.overview}
              </p>
            </div>

            {/* AI Technologies Deployed */}
            <div className="py-5 border-b border-stone-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
                Core AI Systems &amp; Architectures Deployed
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {sec.aiTypesDeployed.map((tech) => (
                  <p key={tech} className="text-sm text-stone-700 leading-relaxed">
                    • {tech}
                  </p>
                ))}
              </div>
            </div>

            {/* Verified Real-World Case Studies */}
            <div className="py-6 border-b border-stone-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-4">
                Specific Real-World Examples &amp; Measurable Outcomes
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {sec.caseStudies.map((cs) => (
                  <div
                    key={cs.systemName}
                    className="bg-[#FBF9F5] border border-stone-200 rounded-md p-4 flex flex-col justify-between"
                  >
                    <div>
                      <p className="font-mono text-xs text-stone-500">{cs.organisation}</p>
                      <h4 className="mt-1 font-serif text-base font-semibold text-stone-900">
                        {cs.systemName}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-[#1E3A8A]">{cs.aiType}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-stone-600">
                        {cs.problemSolved}
                      </p>
                    </div>
                    <p className="mt-3 pt-3 border-t border-stone-200 text-xs font-medium leading-relaxed text-stone-800">
                      Impact: {cs.verifiedImpact}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits vs Risks Side-by-Side */}
            <div className="py-6 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-stone-200">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D] mb-3">
                  Sector Benefits (A.P2)
                </p>
                <div className="space-y-3.5">
                  {sec.benefits.map((b) => (
                    <div key={b.title}>
                      <h4 className="text-sm font-semibold text-stone-900">{b.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-stone-600">{b.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] mb-3">
                  Risks &amp; Drawbacks (A.P2)
                </p>
                <div className="space-y-3.5">
                  {sec.risksAndDrawbacks.map((r) => (
                    <div key={r.title}>
                      <h4 className="text-sm font-semibold text-stone-900">{r.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-stone-600">{r.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Evaluative Verdict */}
            <div className="pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                Evaluative Impact Verdict (A.D1)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-800">
                {sec.evaluativeVerdict}
              </p>
            </div>
          </article>
        ))}

        {/* Ensure filtered-out sectors still print when printing via CSS */}
        {selectedSector !== 'all' && (
          <div className="hidden print-only space-y-8">
            {INDUSTRY_SECTORS.filter((s) => s.id !== selectedSector).map((sec) => (
              <article key={sec.id} className="border border-stone-300 p-6 rounded print-break-inside-avoid">
                <h3 className="font-serif text-2xl font-semibold text-stone-900">
                  Sector 2.{sec.index} — {sec.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-stone-700">Primary Need: {sec.primaryNeed}</p>
                <p className="mt-2 text-sm text-stone-700">{sec.overview}</p>
                <p className="mt-2 text-xs text-stone-600">
                  <strong>Case Studies:</strong>{' '}
                  {sec.caseStudies.map((c) => `${c.organisation} (${c.systemName}): ${c.verifiedImpact}`).join(' | ')}
                </p>
                <p className="mt-2 text-xs text-stone-600">
                  <strong>Benefits:</strong> {sec.benefits.map((b) => `${b.title} (${b.detail})`).join('; ')}
                </p>
                <p className="mt-2 text-xs text-stone-600">
                  <strong>Risks:</strong> {sec.risksAndDrawbacks.map((r) => `${r.title} (${r.detail})`).join('; ')}
                </p>
                <p className="mt-2 text-sm text-stone-800">
                  <strong>Evaluative Verdict:</strong> {sec.evaluativeVerdict}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
