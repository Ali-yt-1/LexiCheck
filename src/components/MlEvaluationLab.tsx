import React, { useMemo, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import {
  ERROR_CLASSES,
  LABELED_ERROR_DATASET,
  trainAndEvaluateNaiveBayes,
} from '../nlp/mlClassifier';

export const MlEvaluationLab: React.FC = () => {
  const [trainRatio, setTrainRatio] = useState(0.75);
  const [alpha, setAlpha] = useState(1.0);
  const [seed, setSeed] = useState(42);
  const [customSentence, setCustomSentence] = useState(
    'He go to the library and read an book about nlp.'
  );
  const [showTestRows, setShowTestRows] = useState(true);

  const summary = useMemo(
    () => trainAndEvaluateNaiveBayes(trainRatio, alpha, seed),
    [trainRatio, alpha, seed]
  );

  const livePrediction = useMemo(() => {
    if (!customSentence.trim()) return null;
    return summary.predict(customSentence);
  }, [summary, customSentence]);

  const maxMatrixCell = useMemo(() => {
    let maxVal = 1;
    for (const row of summary.confusionMatrix) {
      for (const cell of row) {
        if (cell > maxVal) maxVal = cell;
      }
    }
    return maxVal;
  }, [summary.confusionMatrix]);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium text-[#1D4ED8] mb-1">
          Genuine Trainable ML Component · Strictly Separate from External Rule-Based Tools
        </p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
          Multinomial Naive Bayes Error-Type Classifier
        </h1>
        <p className="mt-1.5 text-sm md:text-[15px] text-slate-600 max-w-3xl leading-relaxed">
          PySpellChecker and LanguageTool are external rule/dictionary systems—not models you train. This lab demonstrates a genuine supervised ML pipeline trained strictly on the training split of an 80-sentence labeled corpus, evaluated honestly on the unseen holdout test split.
        </p>
      </div>

      {/* Hyperparameter Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Experiment Configuration
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              Dataset: {LABELED_ERROR_DATASET.length} labeled sentences (20 per class) · Stratified Train: {summary.trainSize} · Holdout Test: {summary.testSize} · Learned Vocab: {summary.vocabularySize} features
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setTrainRatio(0.75);
              setAlpha(1.0);
              setSeed(42);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="split-slider" className="font-medium text-slate-700">
                Train Split Ratio
              </label>
              <span className="font-mono text-slate-900 tabular-nums">
                {Math.round(trainRatio * 100)}% Train / {Math.round((1 - trainRatio) * 100)}% Test
              </span>
            </div>
            <input
              id="split-slider"
              type="range"
              min={0.6}
              max={0.85}
              step={0.05}
              value={trainRatio}
              onChange={(e) => setTrainRatio(parseFloat(e.target.value))}
              className="w-full accent-[#1D4ED8] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="alpha-slider" className="font-medium text-slate-700">
                Laplace Smoothing (α)
              </label>
              <span className="font-mono text-slate-900 tabular-nums">
                α = {alpha.toFixed(1)}
              </span>
            </div>
            <input
              id="alpha-slider"
              type="range"
              min={0.1}
              max={2.0}
              step={0.1}
              value={alpha}
              onChange={(e) => setAlpha(parseFloat(e.target.value))}
              className="w-full accent-[#1D4ED8] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="seed-select" className="font-medium text-slate-700">
                Random Split Seed
              </label>
              <span className="font-mono text-slate-900 tabular-nums">seed = {seed}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {[42, 7, 101, 2026].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeed(s)}
                  className={`flex-1 py-1.5 text-xs font-mono rounded-md border transition-colors cursor-pointer ${
                    seed === s
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Real Evaluation Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Holdout Accuracy</p>
          <p className="mt-1 text-2xl font-bold font-mono text-slate-900 tabular-nums">
            {(summary.accuracy * 100).toFixed(1)}%
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {summary.testPredictions.filter((p) => p.correct).length} / {summary.testSize} test sentences
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Macro Precision</p>
          <p className="mt-1 text-2xl font-bold font-mono text-slate-900 tabular-nums">
            {(summary.macroPrecision * 100).toFixed(1)}%
          </p>
          <p className="mt-1 text-xs text-slate-500">Mean across 4 classes</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Macro Recall</p>
          <p className="mt-1 text-2xl font-bold font-mono text-slate-900 tabular-nums">
            {(summary.macroRecall * 100).toFixed(1)}%
          </p>
          <p className="mt-1 text-xs text-slate-500">True error coverage</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Macro F1-Score</p>
          <p className="mt-1 text-2xl font-bold font-mono text-[#1D4ED8] tabular-nums">
            {(summary.macroF1 * 100).toFixed(1)}%
          </p>
          <p className="mt-1 text-xs text-slate-500">Harmonic mean P & R</p>
        </div>
      </div>

      {/* Classification Report + Confusion Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-1">
            Per-Class Classification Report
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Computed dynamically on the unseen holdout test set (zero data leakage)
          </p>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left text-xs md:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 px-3 font-medium">Class</th>
                  <th className="py-2.5 px-3 font-medium text-right">Precision</th>
                  <th className="py-2.5 px-3 font-medium text-right">Recall</th>
                  <th className="py-2.5 px-3 font-medium text-right">F1-Score</th>
                  <th className="py-2.5 px-3 font-medium text-right">Support</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {summary.classMetrics.map((m) => (
                  <tr key={m.label}>
                    <td className="py-2.5 px-3 font-medium text-slate-900">{m.label}</td>
                    <td className="py-2.5 px-3 font-mono text-right text-slate-700 tabular-nums">
                      {(m.precision * 100).toFixed(1)}%
                    </td>
                    <td className="py-2.5 px-3 font-mono text-right text-slate-700 tabular-nums">
                      {(m.recall * 100).toFixed(1)}%
                    </td>
                    <td className="py-2.5 px-3 font-mono text-right font-semibold text-slate-900 tabular-nums">
                      {(m.f1 * 100).toFixed(1)}%
                    </td>
                    <td className="py-2.5 px-3 font-mono text-right text-slate-500 tabular-nums">
                      {m.support}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-1">
            Confusion Matrix
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Rows = Actual Class · Columns = Predicted Class (diagonal = correct predictions)
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr>
                  <th className="py-2 px-2 text-left text-slate-500 font-medium">Actual \ Pred</th>
                  {ERROR_CLASSES.map((cls) => (
                    <th key={cls} className="py-2 px-2 text-center text-slate-700 font-medium">
                      {cls.split(' ')[0]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ERROR_CLASSES.map((actualCls, rowIdx) => (
                  <tr key={actualCls}>
                    <td className="py-2.5 px-2 font-medium text-slate-800 whitespace-nowrap">
                      {actualCls}
                    </td>
                    {ERROR_CLASSES.map((predCls, colIdx) => {
                      const val = summary.confusionMatrix[rowIdx][colIdx];
                      const isDiag = rowIdx === colIdx;
                      const intensity = val / maxMatrixCell;
                      const bgClass =
                        val === 0
                          ? 'bg-slate-50 text-slate-400'
                          : isDiag
                          ? intensity > 0.6
                            ? 'bg-[#1D4ED8] text-white font-semibold'
                            : 'bg-[#DBEAFE] text-[#1E3A8A] font-semibold'
                          : 'bg-[#FEE2E2] text-[#991B1B] font-semibold';
                      return (
                        <td
                          key={predCls}
                          className={`py-2.5 px-2 text-center font-mono tabular-nums border border-white rounded ${bgClass}`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Live Inference Tester */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-1">
          <Play className="w-4 h-4 text-[#1D4ED8]" />
          <h2 className="text-sm font-semibold text-slate-900">
            Live Inference on Unseen Sentence
          </h2>
        </div>
        <p className="text-xs text-slate-500 mb-3">
          Enter any sentence to inspect the trained Naive Bayes classifier posterior probabilities and extracted linguistic signals.
        </p>

        <input
          type="text"
          value={customSentence}
          onChange={(e) => setCustomSentence(e.target.value)}
          placeholder="Type a test sentence..."
          className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
        />

        {livePrediction && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 space-y-2.5">
              <p className="text-xs font-medium text-slate-500">
                Predicted Error Category:{' '}
                <strong className="text-slate-900">{livePrediction.predicted}</strong>
              </p>
              {livePrediction.probabilities.map((p) => (
                <div key={p.label}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">{p.label}</span>
                    <span className="font-mono text-slate-600 tabular-nums">
                      {(p.probability * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        p.label === livePrediction.predicted ? 'bg-[#1D4ED8]' : 'bg-slate-300'
                      }`}
                      style={{ width: `${Math.max(2, p.probability * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="md:col-span-5 rounded-lg bg-[#F8FAFC] border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-900 mb-2">
                Extracted Feature Signals
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {livePrediction.extractedSignals.map((sig, i) => (
                  <li key={i}>• {sig}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Holdout Test Split Audit Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Holdout Test Set Predictions Audit
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Every prediction made on the {summary.testSize} unseen test sentences (transparency check)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowTestRows(!showTestRows)}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showTestRows ? 'Hide Rows' : 'Show Rows'}
          </button>
        </div>

        {showTestRows && (
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 px-3 font-medium">ID</th>
                  <th className="py-2.5 px-3 font-medium">Test Sentence</th>
                  <th className="py-2.5 px-3 font-medium">Actual</th>
                  <th className="py-2.5 px-3 font-medium">Predicted</th>
                  <th className="py-2.5 px-3 font-medium text-right">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {summary.testPredictions.map((row) => (
                  <tr key={row.id}>
                    <td className="py-2 px-3 font-mono text-slate-400 tabular-nums">#{row.id}</td>
                    <td className="py-2 px-3 text-slate-800 max-w-md">{row.text}</td>
                    <td className="py-2 px-3 text-slate-600 whitespace-nowrap">{row.actual}</td>
                    <td className="py-2 px-3 text-slate-900 font-medium whitespace-nowrap">{row.predicted}</td>
                    <td
                      className={`py-2 px-3 text-right font-medium whitespace-nowrap ${
                        row.correct ? 'text-[#047857]' : 'text-[#DC2626]'
                      }`}
                    >
                      {row.correct ? 'Correct' : 'Missed'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
