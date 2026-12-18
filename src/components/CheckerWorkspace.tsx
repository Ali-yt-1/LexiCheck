import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCheck,
  Copy,
  Eraser,
  Globe,
  RefreshCw,
  ShieldAlert,
  Wand2,
} from 'lucide-react';
import { SAMPLE_TEST_CASES } from '../nlp/dictionary';
import {
  AnalysisResult,
  applyAllTopSuggestions,
  applySingleSuggestion,
  computeWordDiff,
  IssueCategory,
  TextIssue,
} from '../nlp/textProcessor';

interface CheckerWorkspaceProps {
  inputText: string;
  setInputText: (val: string) => void;
  analysis: AnalysisResult | null;
  isChecking: boolean;
  useLanguageToolApi: boolean;
  setUseLanguageToolApi: (val: boolean) => void;
  onRunCheck: (textOverride?: string, apiOverride?: boolean) => void;
  onReset: () => void;
}

const CATEGORY_LABELS: Record<IssueCategory, { label: string; underline: string; textTone: string; bgTint: string }> = {
  spelling: {
    label: 'Spelling',
    underline: 'decoration-[#DC2626] bg-[#FEF2F2] text-[#991B1B]',
    textTone: 'text-[#DC2626]',
    bgTint: 'bg-[#FEF2F2]',
  },
  grammar: {
    label: 'Grammar',
    underline: 'decoration-[#D97706] bg-[#FFFBEB] text-[#92400E]',
    textTone: 'text-[#B45309]',
    bgTint: 'bg-[#FFFBEB]',
  },
  punctuation: {
    label: 'Punctuation & Case',
    underline: 'decoration-[#0284C7] bg-[#F0F9FF] text-[#075985]',
    textTone: 'text-[#0369A1]',
    bgTint: 'bg-[#F0F9FF]',
  },
};

export const CheckerWorkspace: React.FC<CheckerWorkspaceProps> = ({
  inputText,
  setInputText,
  analysis,
  isChecking,
  useLanguageToolApi,
  setUseLanguageToolApi,
  onRunCheck,
  onReset,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | IssueCategory>('all');
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [comparisonView, setComparisonView] = useState<'side-by-side' | 'diff'>('side-by-side');
  const [copied, setCopied] = useState(false);

  const issues = analysis?.issues ?? [];

  const counts = useMemo(() => {
    return {
      all: issues.length,
      spelling: issues.filter((i) => i.category === 'spelling').length,
      grammar: issues.filter((i) => i.category === 'grammar').length,
      punctuation: issues.filter((i) => i.category === 'punctuation').length,
    };
  }, [issues]);

  const filteredIssues = useMemo(() => {
    if (selectedFilter === 'all') return issues;
    return issues.filter((i) => i.category === selectedFilter);
  }, [issues, selectedFilter]);

  const autoCorrectedText = useMemo(() => {
    if (!analysis) return inputText;
    return applyAllTopSuggestions(analysis.originalText, analysis.issues);
  }, [analysis, inputText]);

  const diffSegments = useMemo(() => {
    if (!analysis) return [];
    return computeWordDiff(analysis.originalText, autoCorrectedText);
  }, [analysis, autoCorrectedText]);

  const handleApplySuggestion = (issue: TextIssue, replacement: string) => {
    if (!analysis) return;
    const updated = applySingleSuggestion(analysis.originalText, issue, replacement);
    setInputText(updated);
    setSelectedIssueId(null);
    onRunCheck(updated);
  };

  const handleApplyAll = () => {
    if (!analysis || issues.length === 0) return;
    setInputText(autoCorrectedText);
    setSelectedIssueId(null);
    onRunCheck(autoCorrectedText);
  };

  const handleCopyCorrected = async () => {
    try {
      await navigator.clipboard.writeText(autoCorrectedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  // Build highlighted spans cleanly from original checked text
  const highlightedNodes = useMemo(() => {
    if (!analysis) return null;
    const source = analysis.originalText;
    if (analysis.issues.length === 0) {
      return <span className="text-slate-800">{source}</span>;
    }

    const nodes: React.ReactNode[] = [];
    let cursor = 0;

    for (const issue of analysis.issues) {
      if (issue.start > cursor) {
        nodes.push(
          <span key={`plain-${cursor}`}>{source.slice(cursor, issue.start)}</span>
        );
      }
      const style = CATEGORY_LABELS[issue.category];
      const isSelected = selectedIssueId === issue.id;
      nodes.push(
        <button
          key={issue.id}
          type="button"
          onClick={() => {
            setSelectedIssueId(issue.id);
            setSelectedFilter('all');
          }}
          title={`${style.label}: ${issue.shortLabel}`}
          className={`inline rounded px-0.5 underline decoration-wavy decoration-2 underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${style.underline} ${
            isSelected ? 'ring-2 ring-[#1D4ED8] ring-offset-1' : ''
          }`}
        >
          {source.slice(issue.start, issue.end) || '␣'}
        </button>
      );
      cursor = issue.end;
    }

    if (cursor < source.length) {
      nodes.push(<span key={`plain-end-${cursor}`}>{source.slice(cursor)}</span>);
    }
    return nodes;
  }, [analysis, selectedIssueId]);

  const isStale = analysis !== null && analysis.originalText !== inputText;

  return (
    <div className="space-y-8">
      {/* Intro Heading Row */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#1D4ED8] mb-1">
            Interactive NLP Workbench · Rule-Based Spell & Grammar Pipeline
          </p>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            Grammar and Spell Checker
          </h1>
          <p className="mt-1.5 text-sm md:text-[15px] text-slate-600 leading-relaxed">
            Test real tokenization, edit-distance spell correction, and rule-based grammar detection with optional LanguageTool API checks and automatic offline fallback.
          </p>
        </div>

        {/* Engine Mode Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              const next = !useLanguageToolApi;
              setUseLanguageToolApi(next);
              if (inputText.trim()) {
                onRunCheck(inputText, next);
              }
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              useLanguageToolApi
                ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E40AF]'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span>{useLanguageToolApi ? 'LanguageTool API: On' : 'Offline Local Engine Only'}</span>
          </button>
        </div>
      </div>

      {/* Fallback notice if LanguageTool API failed */}
      {analysis?.apiFallbackNotice && (
        <div
          role="status"
          className="flex items-start gap-3 p-4 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-sm text-[#92400E]"
        >
          <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0 text-[#B45309]" />
          <div>
            <p className="font-semibold text-[#78350F]">Automatic Offline Fallback Active</p>
            <p className="mt-0.5 text-xs md:text-sm text-[#92400E]">{analysis.apiFallbackNotice}</p>
          </div>
        </div>
      )}

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone (7 cols): Editor, Highlighted Preview, Before/After */}
        <div className="lg:col-span-7 space-y-6">
          {/* Input Editor Surface */}
          <section className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <label htmlFor="nlp-text-input" className="text-sm font-semibold text-slate-900">
                Input Document
              </label>

              {/* Sample Selector Buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                {SAMPLE_TEST_CASES.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setInputText(sample.text);
                      setSelectedIssueId(null);
                      onRunCheck(sample.text);
                    }}
                    className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {sample.label.split(' ')[0]} {sample.label.split(' ')[1]}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              id="nlp-text-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={6}
              placeholder="Type or paste an English paragraph here to detect spelling, grammar, and punctuation issues..."
              className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-[15px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8] transition-colors resize-y"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500 tabular-nums">
                <span>{inputText.trim() ? inputText.trim().split(/\s+/).length : 0} words</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{inputText.length} characters</span>
                {isStale && (
                  <>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="text-[#B45309] font-medium">Edited since last check</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIssueId(null);
                    onReset();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  disabled={isChecking || !inputText.trim()}
                  onClick={() => onRunCheck()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
                  <span>{isChecking ? 'Analyzing...' : 'Check Text'}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Inline Error Highlighting Preview */}
          {analysis && analysis.originalText.trim().length > 0 && (
            <section className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="text-sm font-semibold text-slate-900">
                  Highlighted Error Preview
                </h2>
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <span className="underline decoration-[#DC2626] decoration-wavy decoration-2 underline-offset-4">
                    Spelling
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="underline decoration-[#D97706] decoration-wavy decoration-2 underline-offset-4">
                    Grammar
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="underline decoration-[#0284C7] decoration-wavy decoration-2 underline-offset-4">
                    Punctuation
                  </span>
                </div>
              </div>

              <div className="rounded-lg bg-[#F8FAFC] border border-slate-200 p-4 text-[15px] leading-8 text-slate-800 whitespace-pre-wrap">
                {highlightedNodes}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  Active engine:{' '}
                  <strong className="font-medium text-slate-700">
                    {analysis.usedLanguageToolApi
                      ? 'LanguageTool Public API + Local Spell/Grammar Rules'
                      : 'Local Offline Edit-Distance Spell & Grammar Rules'}
                  </strong>
                </span>
                <span>Click any underlined span to inspect suggestions</span>
              </div>
            </section>
          )}

          {/* Before / After Comparison */}
          {analysis && analysis.originalText.trim().length > 0 && (
            <section className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Before and After Comparison
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Previewing all top-ranked suggestions applied automatically
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setComparisonView('side-by-side')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        comparisonView === 'side-by-side'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Side by Side
                    </button>
                    <button
                      type="button"
                      onClick={() => setComparisonView('diff')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        comparisonView === 'diff'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Word Diff
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCorrected}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#047857]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Corrected'}</span>
                  </button>
                </div>
              </div>

              {comparisonView === 'side-by-side' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-2">Original Text</p>
                    <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 min-h-[110px] whitespace-pre-wrap">
                      {analysis.originalText}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#047857] mb-2">Corrected Preview</p>
                    <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-900 min-h-[110px] whitespace-pre-wrap">
                      {autoCorrectedText}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-sm leading-7 whitespace-pre-wrap">
                  {diffSegments.map((seg, idx) => {
                    if (seg.type === 'delete') {
                      return (
                        <del
                          key={idx}
                          className="bg-[#FEE2E2] text-[#991B1B] px-1 rounded mx-0.5"
                        >
                          {seg.text}
                        </del>
                      );
                    }
                    if (seg.type === 'insert') {
                      return (
                        <ins
                          key={idx}
                          className="bg-[#DCFCE7] text-[#166534] no-underline font-medium px-1 rounded mx-0.5"
                        >
                          {seg.text}
                        </ins>
                      );
                    }
                    return <span key={idx} className="text-slate-700">{seg.text}</span>;
                  })}
                </div>
              )}
            </section>
          )}
        </div>

        {/* Right Zone (5 cols): Suggestions & Text Statistics */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Detected Issues Deck */}
          <section className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Detected Issues
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  {counts.all} total · {counts.spelling} spelling · {counts.grammar} grammar · {counts.punctuation} punctuation
                </p>
              </div>

              {issues.some((i) => i.suggestions.length > 0) && (
                <button
                  type="button"
                  onClick={handleApplyAll}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] bg-[#EFF6FF] rounded-lg hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Apply All</span>
                </button>
              )}
            </div>

            {/* Interactive Category Filter Controls */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-4 overflow-x-auto">
              {(
                [
                  { id: 'all', label: `All (${counts.all})` },
                  { id: 'spelling', label: `Spelling (${counts.spelling})` },
                  { id: 'grammar', label: `Grammar (${counts.grammar})` },
                  { id: 'punctuation', label: `Punctuation (${counts.punctuation})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    selectedFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {!analysis || !analysis.originalText.trim() ? (
              <div className="py-10 text-center text-sm text-slate-500">
                Enter text and select <strong className="text-slate-700">Check Text</strong> to inspect spelling and grammar issues.
              </div>
            ) : filteredIssues.length === 0 ? (
              <div className="py-8 px-4 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] text-center">
                <CheckCheck className="w-5 h-5 text-[#047857] mx-auto mb-2" />
                <p className="text-sm font-semibold text-[#065F46]">
                  Clean · No issues found in this category
                </p>
                <p className="text-xs text-[#047857] mt-1">
                  All checked tokens passed the active ruleset.
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                {filteredIssues.map((issue) => {
                  const meta = CATEGORY_LABELS[issue.category];
                  const isFocused = selectedIssueId === issue.id;
                  return (
                    <div
                      key={issue.id}
                      className={`rounded-lg border p-3.5 transition-colors ${
                        isFocused
                          ? 'border-[#1D4ED8] bg-[#F8FAFC]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className={`font-semibold ${meta.textTone}`}>
                          {meta.label} · {issue.shortLabel}
                        </span>
                        <span className="text-slate-400 font-mono text-[11px] truncate max-w-[160px]">
                          {issue.engine}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {issue.message}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs line-through text-[#991B1B] bg-[#FEF2F2] px-1.5 py-0.5 rounded">
                          {issue.originalText === '  ' ? '[double space]' : issue.originalText}
                        </span>
                        {issue.suggestions.length > 0 ? (
                          <>
                            <span className="text-xs text-slate-400" aria-hidden="true">→</span>
                            {issue.suggestions.map((sugg) => (
                              <button
                                key={sugg}
                                type="button"
                                onClick={() => handleApplySuggestion(issue, sugg)}
                                className="px-2.5 py-1 text-xs font-medium font-mono rounded-md border border-[#BFDBFE] bg-[#EFF6FF] text-[#1E40AF] hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                {sugg === ' ' ? '[single space]' : sugg}
                              </button>
                            ))}
                          </>
                        ) : (
                          <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            No dictionary candidate within edit distance 2
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Compact Real Text Statistics */}
          {analysis && (
            <section className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                Text Statistics
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-3">
                <div>
                  <p className="text-xs text-slate-500">Words</p>
                  <p className="text-lg font-semibold text-slate-900 font-mono tabular-nums mt-0.5">
                    {analysis.stats.wordCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Sentences</p>
                  <p className="text-lg font-semibold text-slate-900 font-mono tabular-nums mt-0.5">
                    {analysis.stats.sentenceCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Unique Words</p>
                  <p className="text-lg font-semibold text-slate-900 font-mono tabular-nums mt-0.5">
                    {analysis.stats.uniqueWordCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Lexical Diversity</p>
                  <p className="text-lg font-semibold text-slate-900 font-mono tabular-nums mt-0.5">
                    {(analysis.stats.lexicalDiversity * 100).toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Avg Words / Sent</p>
                  <p className="text-lg font-semibold text-slate-900 font-mono tabular-nums mt-0.5">
                    {analysis.stats.averageWordsPerSentence.toFixed(1)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Flesch Ease</p>
                  <p className="text-lg font-semibold text-slate-900 font-mono tabular-nums mt-0.5">
                    {analysis.stats.fleschReadingEase.toFixed(1)}
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 tabular-nums">
                <span>{analysis.stats.charactersWithSpaces} chars (with spaces)</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{analysis.stats.charactersWithoutSpaces} chars (no spaces)</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>~{analysis.stats.estimatedReadingTimeSec}s read</span>
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
};
