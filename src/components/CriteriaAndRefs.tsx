import React from 'react';
import { CRITERIA_MAPPINGS, REFERENCES } from '../data/reportData';

export const CriteriaAndRefs: React.FC = () => {
  return (
    <section id="criteria" className="py-16 scroll-mt-20">
      <div className="mb-10">
        <p className="font-mono text-xs tracking-widest uppercase text-stone-500">
          Section 05 · BTEC Assessment Verification &amp; Bibliography
        </p>
        <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-stone-900">
          Assessment Criteria Alignment &amp; References
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-stone-600">
          Verification matrix mapping Learning Aim A Pass, Merit, and Distinction criteria directly to the evidence presented across this report.
        </p>
      </div>

      {/* Criteria Matrix */}
      <div className="bg-white border border-stone-200 rounded-lg overflow-hidden mb-14 print-break-inside-avoid">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBF9F5] border-b border-stone-200 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <th className="py-3.5 px-6">Criterion</th>
                <th className="py-3.5 px-4">Band</th>
                <th className="py-3.5 px-4">Pearson BTEC Requirement</th>
                <th className="py-3.5 px-6">Report Evidence Location &amp; Coverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {CRITERIA_MAPPINGS.map((item) => (
                <tr key={item.code} className="hover:bg-[#FBF9F5]/60 transition-colors">
                  <td className="py-4 px-6 font-mono font-semibold text-[#1E3A8A] tabular-nums whitespace-nowrap">
                    {item.code}
                  </td>
                  <td className="py-4 px-4 font-medium text-stone-800 whitespace-nowrap">
                    {item.level}
                  </td>
                  <td className="py-4 px-4 text-stone-800 leading-relaxed">{item.requirement}</td>
                  <td className="py-4 px-6">
                    <p className="font-semibold text-stone-900 text-xs uppercase tracking-wider">
                      {item.reportSection}
                    </p>
                    <p className="mt-1 text-stone-600 leading-relaxed">{item.evidenceSummary}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bibliography */}
      <div className="bg-white border border-stone-200 rounded-lg p-6 lg:p-8 print-break-inside-avoid">
        <h3 className="font-serif text-xl font-semibold text-stone-900 mb-4">
          Sources of Information &amp; References
        </h3>
        <ol className="space-y-4 text-sm text-stone-700">
          {REFERENCES.map((ref, idx) => (
            <li key={ref.id} className="leading-relaxed">
              <span className="font-mono text-xs text-stone-500 mr-2 tabular-nums">[{idx + 1}]</span>
              <span className="font-medium text-stone-900">{ref.citation}</span>
              <span className="block text-xs text-stone-500 mt-0.5 ml-7">{ref.note}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
