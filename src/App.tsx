import { useCallback, useEffect, useState } from 'react';
import { CheckerWorkspace } from './components/CheckerWorkspace';
import { SAMPLE_TEST_CASES } from './nlp/dictionary';
import { AnalysisResult, analyzeText } from './nlp/textProcessor';

export default function App() {
  const [sampleIndex, setSampleIndex] = useState(0);
  const [inputText, setInputText] = useState(SAMPLE_TEST_CASES[0].text);
  const [useLanguageToolApi, setUseLanguageToolApi] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const runCheck = useCallback(
    async (textOverride?: string, apiOverride?: boolean) => {
      const targetText = textOverride !== undefined ? textOverride : inputText;
      const targetApi = apiOverride !== undefined ? apiOverride : useLanguageToolApi;
      setIsChecking(true);
      try {
        const result = await analyzeText(targetText, { useLanguageToolApi: targetApi });
        setAnalysis(result);
      } finally {
        setIsChecking(false);
      }
    },
    [inputText, useLanguageToolApi]
  );

  // Run initial deterministic offline analysis on first mount so workspace is immediately populated
  useEffect(() => {
    void runCheck(SAMPLE_TEST_CASES[0].text, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLoadNextSample = () => {
    const nextIdx = (sampleIndex + 1) % SAMPLE_TEST_CASES.length;
    setSampleIndex(nextIdx);
    const nextText = SAMPLE_TEST_CASES[nextIdx].text;
    setInputText(nextText);
    void runCheck(nextText, useLanguageToolApi);
  };

  const handleReset = () => {
    setInputText('');
    setAnalysis(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Clean Top Navigation Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            LexiCheck NLP
          </span>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleLoadNextSample}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Load Sample
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8">
        <CheckerWorkspace
          inputText={inputText}
          setInputText={setInputText}
          analysis={analysis}
          isChecking={isChecking}
          useLanguageToolApi={useLanguageToolApi}
          setUseLanguageToolApi={setUseLanguageToolApi}
          onRunCheck={(t, api) => void runCheck(t, api)}
          onReset={handleReset}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>LexiCheck NLP · Grammar and Spell Checker</span>
          <span>Spelling, Grammar, Punctuation & Readability Analysis</span>
        </div>
      </footer>
    </div>
  );
}
