import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';
import {
  ARCHITECTURE_LAYERS,
  DEPENDENCY_COMPATIBILITY,
  PROJECT_FOLDER_TREE,
  PROJECT_LIMITATIONS,
  REPORT_OUTLINE,
  STAGE_CODE_FILES,
  VIVA_QA_LIST,
} from '../data/projectBlueprint';

export const ProjectBlueprintView: React.FC = () => {
  const [languageMode, setLanguageMode] = useState<'both' | 'en' | 'ru'>('both');
  const [openVivaIdx, setOpenVivaIdx] = useState<number | null>(0);
  const [copiedTree, setCopiedTree] = useState(false);
  const [activeFileId, setActiveFileId] = useState<string>(STAGE_CODE_FILES[0].id);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeFile = STAGE_CODE_FILES.find((f) => f.id === activeFileId) ?? STAGE_CODE_FILES[0];

  const handleCopyTree = async () => {
    try {
      await navigator.clipboard.writeText(PROJECT_FOLDER_TREE);
      setCopiedTree(true);
      setTimeout(() => setCopiedTree(false), 1800);
    } catch {
      setCopiedTree(false);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header + Bilingual Toggle */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#1D4ED8] mb-1">
            BS Artificial Intelligence · Stage 1 Architecture & Academic Reference
          </p>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            Python, Colab & Streamlit Project Blueprint
          </h1>
          <p className="mt-1.5 text-sm md:text-[15px] text-slate-600 leading-relaxed">
            Modular folder architecture, dependency compatibility checks, bilingual English + Roman Urdu explanations, viva preparation, and final report outline.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
          {(
            [
              { id: 'both', label: 'English + Roman Urdu' },
              { id: 'en', label: 'English Only' },
              { id: 'ru', label: 'Roman Urdu' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setLanguageMode(mode.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                languageMode === mode.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Modular Pipeline Architecture + Folder Tree */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">
            End-to-End NLP & ML Architecture
          </h2>
          <div className="divide-y divide-slate-100">
            {ARCHITECTURE_LAYERS.map((layer) => (
              <div key={layer.step} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {layer.step}. {layer.title}
                  </h3>
                  <span className="text-xs font-mono text-slate-500">
                    {layer.type} · {layer.tool}
                  </span>
                </div>
                {(languageMode === 'both' || languageMode === 'en') && (
                  <p className="mt-1.5 text-xs md:text-sm text-slate-700 leading-relaxed">
                    {layer.english}
                  </p>
                )}
                {(languageMode === 'both' || languageMode === 'ru') && (
                  <p className="mt-1 text-xs md:text-sm text-slate-500 leading-relaxed italic">
                    Roman Urdu: {layer.romanUrdu}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-sm font-semibold text-slate-900">
              VS Code Folder Structure
            </h2>
            <button
              type="button"
              onClick={handleCopyTree}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedTree ? <Check className="w-3.5 h-3.5 text-[#047857]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedTree ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <pre className="rounded-lg bg-[#0F172A] text-slate-100 p-4 text-xs font-mono leading-relaxed overflow-x-auto">
            {PROJECT_FOLDER_TREE}
          </pre>

          <div className="mt-4 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-900 mb-2">
              Honest Limitations to Mention in Viva & Report
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
              {PROJECT_LIMITATIONS.map((lim, i) => (
                <li key={i}>• {lim}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Runnable Python Project Files (Synced by Stage) */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Runnable Python Project Files
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a completed file to inspect or copy directly into VS Code
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5 text-[#047857]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCode ? 'Copied File' : `Copy ${activeFile.filename}`}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg mb-4">
          {STAGE_CODE_FILES.map((file) => (
            <button
              key={file.id}
              type="button"
              onClick={() => {
                setActiveFileId(file.id);
                setCopiedCode(false);
              }}
              className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeFile.id === file.id
                  ? 'bg-white text-slate-900 font-medium shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {file.filename}
            </button>
          ))}
        </div>

        <div className="mb-3 space-y-1">
          <p className="text-xs text-slate-500 font-mono">
            {activeFile.stage} · {activeFile.filename}
          </p>
          {(languageMode === 'both' || languageMode === 'en') && (
            <p className="text-xs md:text-sm text-slate-700">{activeFile.summaryEn}</p>
          )}
          {(languageMode === 'both' || languageMode === 'ru') && (
            <p className="text-xs md:text-sm text-slate-500 italic">
              Roman Urdu: {activeFile.summaryRu}
            </p>
          )}
        </div>

        <pre className="rounded-lg bg-[#0F172A] text-slate-100 p-4 text-xs font-mono leading-relaxed overflow-x-auto max-h-[420px]">
          {activeFile.content}
        </pre>
      </section>

      {/* Dependency Compatibility Matrix */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-1">
          Python Dependency Compatibility Matrix
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Verified versions and fallback notes to avoid common beginner installation errors on Windows, macOS, and Google Colab.
        </p>
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left text-xs md:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-2.5 px-3 font-medium">Component</th>
                <th className="py-2.5 px-3 font-medium">Recommended Version</th>
                <th className="py-2.5 px-3 font-medium">Role</th>
                <th className="py-2.5 px-3 font-medium">Compatibility & Fallback Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DEPENDENCY_COMPATIBILITY.map((dep) => (
                <tr key={dep.packageName}>
                  <td className="py-2.5 px-3 font-mono font-medium text-slate-900 whitespace-nowrap">
                    {dep.packageName}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[#1D4ED8] whitespace-nowrap">
                    {dep.recommended}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap">{dep.purpose}</td>
                  <td className="py-2.5 px-3 text-slate-600 leading-relaxed">{dep.compatibilityNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Viva Q&A + Final Project Report Outline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-1">
            BS AI Viva Questions and Answers
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Click any question to view clear academic answers in English and Roman Urdu
          </p>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
            {VIVA_QA_LIST.map((item, idx) => {
              const isOpen = openVivaIdx === idx;
              return (
                <div key={idx} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenVivaIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left text-xs md:text-sm font-medium text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span>
                      Q{idx + 1}. {item.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 bg-[#F8FAFC] border-t border-slate-100 space-y-2">
                      {(languageMode === 'both' || languageMode === 'en') && (
                        <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                          {item.en}
                        </p>
                      )}
                      {(languageMode === 'both' || languageMode === 'ru') && (
                        <p className="text-xs md:text-sm text-slate-500 leading-relaxed italic">
                          Roman Urdu: {item.ru}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-1">
            Final Project Report Outline
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Standard 6-chapter BS Artificial Intelligence academic structure
          </p>
          <div className="space-y-4">
            {REPORT_OUTLINE.map((sec) => (
              <div key={sec.chapter} className="pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                <h3 className="text-xs md:text-sm font-semibold text-slate-900">{sec.chapter}</h3>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                  {sec.items.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
