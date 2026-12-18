import React, { useMemo, useState } from 'react';
import { AnalysisResult } from '../nlp/textProcessor';

interface LinguisticsViewProps {
  analysis: AnalysisResult | null;
}

const POS_DESCRIPTIONS: Record<string, string> = {
  NOUN: 'Noun',
  VERB: 'Verb',
  ADJ: 'Adjective',
  ADV: 'Adverb',
  PRON: 'Pronoun',
  DET: 'Determiner',
  ADP: 'Preposition',
  CONJ: 'Conjunction',
  AUX: 'Auxiliary Verb',
  NUM: 'Numeral',
  PUNCT: 'Punctuation',
  SYM: 'Symbol',
};

export const LinguisticsView: React.FC<LinguisticsViewProps> = ({ analysis }) => {
  const [hideStopWords, setHideStopWords] = useState(false);
  const [hidePunct, setHidePunct] = useState(false);

  const filteredTokens = useMemo(() => {
    if (!analysis) return [];
    return analysis.tokens.filter((t) => {
      if (hideStopWords && t.isStopWord) return false;
      if (hidePunct && t.pos === 'PUNCT') return false;
      return true;
    });
  }, [analysis, hideStopWords, hidePunct]);

  const posDistribution = useMemo(() => {
    if (!analysis) return [];
    const total = Math.max(1, analysis.tokens.length);
    return Object.entries(analysis.stats.posCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([tag, count]) => ({
        tag,
        name: POS_DESCRIPTIONS[tag] || tag,
        count,
        percent: (count / total) * 100,
      }));
  }, [analysis]);

  if (!analysis || !analysis.originalText.trim()) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No Text Analyzed Yet</h2>
        <p className="mt-1 text-sm text-slate-600">
          Switch to the Checker tab and run an analysis to inspect sentences, tokens, lemmas, stop words, and POS tags.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium text-[#1D4ED8] mb-1">
          Preprocessing & Linguistic Pipeline · Equivalent to NLTK + spaCy
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
          Tokenization, POS Tagging, and Lemmatization
        </h1>
        <p className="mt-1.5 text-sm md:text-[15px] text-slate-600 max-w-3xl leading-relaxed">
          Inspect how raw text is segmented into sentences, split into tokens, filtered for stop words, lemmatized to base dictionary forms, and tagged with Universal Parts of Speech.
        </p>
      </div>

      {/* Sentence Segmentation + POS Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-900">Sentence Segmentation</h2>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              {analysis.sentences.length} sentence{analysis.sentences.length === 1 ? '' : 's'}
            </span>
          </div>
          <ol className="divide-y divide-slate-100">
            {analysis.sentences.map((sent, idx) => (
              <li key={idx} className="py-3 flex items-start gap-3 text-sm">
                <span className="font-mono text-xs text-slate-400 tabular-nums pt-0.5 shrink-0">
                  S{idx + 1}
                </span>
                <span className="text-slate-800 leading-relaxed">{sent}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-900">POS Tag Distribution</h2>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              {analysis.tokens.length} tokens
            </span>
          </div>
          <div className="space-y-3">
            {posDistribution.map((item) => (
              <div key={item.tag}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-700 font-medium">
                    <span className="font-mono text-slate-900">{item.tag}</span> · {item.name}
                  </span>
                  <span className="font-mono text-slate-500 tabular-nums">
                    {item.count} ({item.percent.toFixed(0)}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1D4ED8] rounded-full transition-all"
                    style={{ width: `${Math.max(4, item.percent)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Token Inspection Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Token-Level Linguistic Table</h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              Showing {filteredTokens.length} of {analysis.tokens.length} extracted tokens
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setHideStopWords(!hideStopWords)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                hideStopWords
                  ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E40AF]'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {hideStopWords ? 'Stop Words Hidden' : 'Hide Stop Words'}
            </button>
            <button
              type="button"
              onClick={() => setHidePunct(!hidePunct)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                hidePunct
                  ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E40AF]'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {hidePunct ? 'Punctuation Hidden' : 'Hide Punctuation'}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left text-xs md:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-2.5 px-3 font-medium">#</th>
                <th className="py-2.5 px-3 font-medium">Token</th>
                <th className="py-2.5 px-3 font-medium">Lemma</th>
                <th className="py-2.5 px-3 font-medium">POS Tag</th>
                <th className="py-2.5 px-3 font-medium">Stop Word</th>
                <th className="py-2.5 px-3 font-medium text-right">Char Span</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTokens.map((tok) => (
                <tr key={tok.index} className="hover:bg-slate-50/70">
                  <td className="py-2 px-3 font-mono text-slate-400 tabular-nums">{tok.index + 1}</td>
                  <td className="py-2 px-3 font-mono font-medium text-slate-900">{tok.text}</td>
                  <td className="py-2 px-3 font-mono text-slate-700">{tok.lemma}</td>
                  <td className="py-2 px-3 font-mono text-[#1D4ED8]">
                    {tok.pos} <span className="font-sans text-slate-400">· {POS_DESCRIPTIONS[tok.pos]}</span>
                  </td>
                  <td className="py-2 px-3 text-slate-600">
                    {tok.isStopWord ? 'Yes' : 'No'}
                  </td>
                  <td className="py-2 px-3 font-mono text-slate-500 text-right tabular-nums">
                    {tok.start}–{tok.end}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
