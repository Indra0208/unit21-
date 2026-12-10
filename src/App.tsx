import { useEffect, useState } from 'react';
import { ArrowRight, FileText, UserCheck } from 'lucide-react';
import { Header } from './components/Header';
import { ConceptExplorer } from './components/ConceptExplorer';
import { SectorDeepDives } from './components/SectorDeepDives';
import { ImpactMatrix } from './components/ImpactMatrix';
import { ImplementationAdvisory } from './components/ImplementationAdvisory';
import { CriteriaAndRefs } from './components/CriteriaAndRefs';
import { ExportModal } from './components/ExportModal';
import { REPORT_BRIEF } from './data/reportData';
import { downloadWordDocument, ExportMetadata } from './utils/exportReport';

const STORAGE_KEY = 'btec_unit21_report_meta_v1';

function getInitialMetadata(): ExportMetadata {
  const defaults: ExportMetadata = {
    studentName: '',
    assessorName: '',
    submissionDate: '10 December 2026',
    companyName: 'Independent Bespoke Software Ltd'
  };

  if (typeof window === 'undefined') return defaults;

  const params = new URLSearchParams(window.location.search);
  let saved: Partial<ExportMetadata> = {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw) as Partial<ExportMetadata>;
  } catch {
    saved = {};
  }

  return {
    studentName: params.get('student') ?? saved.studentName ?? defaults.studentName,
    assessorName: params.get('assessor') ?? saved.assessorName ?? defaults.assessorName,
    submissionDate: params.get('date') ?? saved.submissionDate ?? defaults.submissionDate,
    companyName: params.get('company') ?? saved.companyName ?? defaults.companyName
  };
}

export default function App() {
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [metadata, setMetadata] = useState<ExportMetadata>(getInitialMetadata);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(metadata));
    } catch {
      // Ignore storage errors in restricted contexts
    }

    const url = new URL(window.location.href);
    if (metadata.studentName.trim()) {
      url.searchParams.set('student', metadata.studentName.trim());
    } else {
      url.searchParams.delete('student');
    }
    if (metadata.assessorName.trim()) {
      url.searchParams.set('assessor', metadata.assessorName.trim());
    } else {
      url.searchParams.delete('assessor');
    }
    if (metadata.companyName.trim() && metadata.companyName.trim() !== 'Independent Bespoke Software Ltd') {
      url.searchParams.set('company', metadata.companyName.trim());
    } else {
      url.searchParams.delete('company');
    }
    if (metadata.submissionDate.trim() && metadata.submissionDate.trim() !== '10 December 2026') {
      url.searchParams.set('date', metadata.submissionDate.trim());
    } else {
      url.searchParams.delete('date');
    }
    window.history.replaceState({}, '', url.toString());
  }, [metadata]);

  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] text-stone-900">
      <Header onOpenExport={() => setExportModalOpen(true)} />

      <main className="max-w-6xl mx-auto px-6">
        {/* Editorial Cover & Executive Briefing */}
        <section className="pt-12 pb-16 border-b border-stone-200">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-500 tracking-wide">
            <span>{REPORT_BRIEF.qualification}</span>
            <span aria-hidden="true">·</span>
            <span>{REPORT_BRIEF.unit}</span>
            <span aria-hidden="true">·</span>
            <span>{REPORT_BRIEF.learningAim}</span>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Cover Summary & Brief Memo */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 leading-[1.12]">
                  Artificial Intelligence in Industry: An Evaluative Advisory Report
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-stone-600 max-w-2xl">
                  Evaluating core AI sub-disciplines, sector-wide applications, measurable operational benefits, systemic risks, and commercial implementation strategy for a bespoke software development company.
                </p>
              </div>

              {/* Institutional Accession / Brief Metadata Grid */}
              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 py-5 border-y border-stone-200 text-sm">
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-stone-500">
                    Prepared For
                  </dt>
                  <dd className="mt-1 font-medium text-stone-900">
                    Owner &amp; Managing Director ({metadata.companyName})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-stone-500">
                    Prepared By
                  </dt>
                  <dd className="mt-1 font-medium text-stone-900">
                    {metadata.studentName ? `${metadata.studentName} · ` : ''}
                    {REPORT_BRIEF.authorRole}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-stone-500">
                    {metadata.assessorName ? 'Assessor & Scope' : 'Assessment Scope'}
                  </dt>
                  <dd className="mt-1 text-stone-700">
                    {metadata.assessorName ? `${metadata.assessorName} · ` : ''}
                    Task 1 Evaluative Report (A.P1, A.P2, A.M1, A.D1)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-stone-500">
                    Report Date
                  </dt>
                  <dd className="mt-1 font-mono text-xs text-stone-700 tabular-nums pt-0.5">
                    {metadata.submissionDate}
                  </dd>
                </div>
              </dl>

              <div className="no-print mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setExportModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1E3A8A] rounded-md hover:bg-[#172E6E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <UserCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Personalise &amp; Share Link</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadWordDocument(metadata)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-stone-800 bg-white border border-stone-300 rounded-md hover:bg-stone-50 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Download Word (.doc)</span>
                </button>
                <a
                  href="#concepts"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-stone-700 hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read Report</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Editorial Plate */}
            <figure className="lg:col-span-5 flex flex-col">
              <div className="flex-1 min-h-[260px] rounded-lg overflow-hidden border border-stone-200 bg-[#F3EFE7]">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/report_cover_editorial_1796900484715.jpg"
                    alt="Editorial architectural engraving illustrating geometric network nodes transitioning into precision gears and neural pathways"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <p className="font-serif text-xl font-semibold text-stone-800">
                      Unit 21 · Learning Aim A
                    </p>
                    <p className="mt-1 text-sm text-stone-600">
                      Artificial Intelligence in Industry
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2 text-xs font-serif italic text-stone-500">
                Fig. 1 — From deterministic rule engines to statistical neural architectures across modern enterprise systems.
              </figcaption>
            </figure>
          </div>

          {/* Full-Width 4-Column Scope Strip Below Hero Split */}
          <div className="mt-10 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-mono text-2xl font-semibold text-stone-900 tabular-nums">06</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-stone-500">
                Core AI Sub-Disciplines
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-stone-900 tabular-nums">04</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-stone-500">
                Industries Evaluated
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-stone-900 tabular-nums">12</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-stone-500">
                Real-World Case Studies
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-[#1E3A8A] tabular-nums">
                A.P1–A.D1
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-stone-500">
                Full Criteria Coverage
              </p>
            </div>
          </div>

          {/* Executive Summary Narrative & Pull Quote */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-4">
                Executive Summary
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-stone-700 max-w-prose">
                {REPORT_BRIEF.executiveSummary.map((paragraph, index) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className={
                      index === 0
                        ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#1E3A8A] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5 py-6 border-y border-stone-300/80">
              <p className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-3">
                Core Strategic Conclusion
              </p>
              <blockquote className="font-serif text-xl italic leading-relaxed text-stone-800">
                “{REPORT_BRIEF.pullQuote}”
              </blockquote>
            </aside>
          </div>
        </section>

        {/* Report Body Sections */}
        <ConceptExplorer />
        <SectorDeepDives />
        <ImpactMatrix />
        <ImplementationAdvisory />
        <CriteriaAndRefs />
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="no-print border-t border-stone-200 bg-[#F3EFE7]/60 mt-12">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-600">
          <div>
            <p className="font-medium text-stone-800">
              Pearson BTEC International Level 3 IT · Unit 21: Introduction to Artificial Intelligence
            </p>
            <p className="mt-0.5 text-stone-500">
              Learning Aim A Evaluative Report · Prepared for Independent Software Company Diversification Review
            </p>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setExportModalOpen(true)}
              className="font-medium text-[#1E3A8A] hover:underline underline-offset-4 cursor-pointer"
            >
              Export Submission File
            </button>
            <a href="#top" className="hover:text-stone-900 hover:underline underline-offset-4">
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      <ExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        metadata={metadata}
        onChangeMetadata={setMetadata}
      />
    </div>
  );
}
