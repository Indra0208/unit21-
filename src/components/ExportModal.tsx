import React, { useMemo, useState } from 'react';
import { Check, Copy, FileText, Link2, Printer, X } from 'lucide-react';
import {
  buildPlainTextReport,
  downloadWordDocument,
  ExportMetadata
} from '../utils/exportReport';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  metadata: ExportMetadata;
  onChangeMetadata: (next: ExportMetadata) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  metadata,
  onChangeMetadata
}) => {
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const url = new URL(window.location.href);
    url.search = '';
    if (metadata.studentName.trim()) url.searchParams.set('student', metadata.studentName.trim());
    if (metadata.assessorName.trim()) url.searchParams.set('assessor', metadata.assessorName.trim());
    if (metadata.companyName.trim()) url.searchParams.set('company', metadata.companyName.trim());
    if (metadata.submissionDate.trim()) url.searchParams.set('date', metadata.submissionDate.trim());
    return url.toString();
  }, [metadata]);

  if (!isOpen) return null;

  const handlePrintPdf = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleDownloadWord = () => {
    downloadWordDocument(metadata);
  };

  const copyString = async (value: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(value);
      onSuccess();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      onSuccess();
    }
  };

  const handleCopyText = () => {
    copyString(buildPlainTextReport(metadata), () => {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2500);
    });
  };

  const handleCopyLink = () => {
    copyString(shareUrl, () => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    });
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-stone-900/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg max-w-lg w-full p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-stone-500">
              Personalise &amp; Submit
            </p>
            <h2 id="export-modal-title" className="mt-1 font-serif text-xl font-semibold text-stone-900">
              Export or Share Report with Assessor
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="p-2 text-stone-500 hover:text-stone-900 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="student-name" className="block text-xs font-medium text-stone-700 mb-1">
                Your Full Name
              </label>
              <input
                id="student-name"
                type="text"
                value={metadata.studentName}
                onChange={(e) => onChangeMetadata({ ...metadata, studentName: e.target.value })}
                placeholder="Enter your full name"
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md text-stone-900 focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
            <div>
              <label htmlFor="assessor-name" className="block text-xs font-medium text-stone-700 mb-1">
                Assessor Name (Optional)
              </label>
              <input
                id="assessor-name"
                type="text"
                value={metadata.assessorName}
                onChange={(e) => onChangeMetadata({ ...metadata, assessorName: e.target.value })}
                placeholder="Assessor full name"
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md text-stone-900 focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="company-name" className="block text-xs font-medium text-stone-700 mb-1">
                Host Software Company
              </label>
              <input
                id="company-name"
                type="text"
                value={metadata.companyName}
                onChange={(e) => onChangeMetadata({ ...metadata, companyName: e.target.value })}
                placeholder="Independent Software Ltd"
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md text-stone-900 focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
            <div>
              <label htmlFor="submission-date" className="block text-xs font-medium text-stone-700 mb-1">
                Submission Date
              </label>
              <input
                id="submission-date"
                type="text"
                value={metadata.submissionDate}
                onChange={(e) => onChangeMetadata({ ...metadata, submissionDate: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md text-stone-900 focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-stone-200 space-y-2.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1E3A8A] rounded-md hover:bg-[#172E6E] transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Copied Personalised Website Link</span>
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" aria-hidden="true" />
                <span>Copy Personalised Website Link for Teacher</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadWord}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-stone-800 bg-white border border-stone-300 rounded-md hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download Word Document (.doc)</span>
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-stone-800 bg-white border border-stone-300 rounded-md hover:bg-stone-50 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-stone-800 bg-white border border-stone-300 rounded-md hover:bg-stone-50 transition-colors cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>Copied Full Text</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Report Text</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
