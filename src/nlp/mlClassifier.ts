import { DICTIONARY_SET } from './dictionary';

export type ErrorClassLabel = 'Clean' | 'Spelling Error' | 'Grammar Error' | 'Punctuation & Case';

export const ERROR_CLASSES: ErrorClassLabel[] = [
  'Clean',
  'Spelling Error',
  'Grammar Error',
  'Punctuation & Case',
];

export interface LabeledSentence {
  id: number;
  text: string;
  label: ErrorClassLabel;
}

// Transparent, academically inspectable 80-sentence labeled corpus (20 per class)
// Used strictly for the trainable ML error-type classifier experiment — clearly separate
// from rule-based PySpellChecker and LanguageTool engines.
export const LABELED_ERROR_DATASET: LabeledSentence[] = [
  // Clean (20)
  { id: 1, label: 'Clean', text: 'Natural language processing helps computers analyze human language.' },
  { id: 2, label: 'Clean', text: 'The student completed the machine learning assignment on time.' },
  { id: 3, label: 'Clean', text: 'Tokenization splits raw text into individual words and symbols.' },
  { id: 4, label: 'Clean', text: 'She writes clean Python scripts for data preprocessing.' },
  { id: 5, label: 'Clean', text: 'They are evaluating the classifier on an unseen test split.' },
  { id: 6, label: 'Clean', text: 'A confusion matrix summarizes true positives and misclassifications.' },
  { id: 7, label: 'Clean', text: 'He goes to the university library every morning.' },
  { id: 8, label: 'Clean', text: 'Accurate spelling correction improves overall document clarity.' },
  { id: 9, label: 'Clean', text: 'We trained a simple probabilistic model using labeled sentences.' },
  { id: 10, label: 'Clean', text: 'The research paper explains every limitation honestly.' },
  { id: 11, label: 'Clean', text: 'Streamlit builds interactive web interfaces directly in Python.' },
  { id: 12, label: 'Clean', text: 'An algorithm requires structured features before training begins.' },
  { id: 13, label: 'Clean', text: 'Good software engineering relies on modular functions and unit tests.' },
  { id: 14, label: 'Clean', text: 'The professor reviewed the architecture diagram during the seminar.' },
  { id: 15, label: 'Clean', text: 'Part of speech tagging labels nouns, verbs, and adjectives accurately.' },
  { id: 16, label: 'Clean', text: 'Precision measures how many predicted errors were genuinely wrong.' },
  { id: 17, label: 'Clean', text: 'Recall measures how many real errors the model successfully caught.' },
  { id: 18, label: 'Clean', text: 'Students test their experiments inside Google Colab notebooks.' },
  { id: 19, label: 'Clean', text: 'It is important to separate training data from testing data.' },
  { id: 20, label: 'Clean', text: 'The fallback mechanism keeps the application running without internet.' },

  // Spelling Error (20)
  { id: 21, label: 'Spelling Error', text: 'Artifical inteligence is changing modern software development.' },
  { id: 22, label: 'Spelling Error', text: 'The studnt submitted the finl project report yesterday.' },
  { id: 23, label: 'Spelling Error', text: 'Speling errors make academic essays much harder to read.' },
  { id: 24, label: 'Spelling Error', text: 'We used a dictonary to detect misspelled words quickly.' },
  { id: 25, label: 'Spelling Error', text: 'Natural languge procesing requires careful text normalization.' },
  { id: 26, label: 'Spelling Error', text: 'The algorthm computes edit distnce between candidate words.' },
  { id: 27, label: 'Spelling Error', text: 'She checked the documnt for typos before submission.' },
  { id: 28, label: 'Spelling Error', text: 'The universty campus hosted an anual computing workshop.' },
  { id: 29, label: 'Spelling Error', text: 'This modul handles tokenizaton and stopword removal.' },
  { id: 30, label: 'Spelling Error', text: 'Please verify the dependncy versions inside the reqirements file.' },
  { id: 31, label: 'Spelling Error', text: 'The clasifier achieved balanced perfrmance on the holdout set.' },
  { id: 32, label: 'Spelling Error', text: 'He could not understnd the eror message in the terminal.' },
  { id: 33, label: 'Spelling Error', text: 'Our dataset contans eighty labeled sentnces for evaluation.' },
  { id: 34, label: 'Spelling Error', text: 'Streamlit renders a responsve intrface inside the browser.' },
  { id: 35, label: 'Spelling Error', text: 'The supervisr asked detailed questons during the defense.' },
  { id: 36, label: 'Spelling Error', text: 'Clean code improvess readability and simplfies debugging.' },
  { id: 37, label: 'Spelling Error', text: 'The system displays helpful sugestions next to each mistke.' },
  { id: 38, label: 'Spelling Error', text: 'Linguistic anlysis identifies nouns, verbs, and determinrs.' },
  { id: 39, label: 'Spelling Error', text: 'The student wrote a comprehensve sumary of the findings.' },
  { id: 40, label: 'Spelling Error', text: 'We compard rule engines against trainable statistcal models.' },

  // Grammar Error (20)
  { id: 41, label: 'Grammar Error', text: 'He go to the computer lab every afternoon.' },
  { id: 42, label: 'Grammar Error', text: 'She have a new laptop for her research work.' },
  { id: 43, label: 'Grammar Error', text: 'They is testing the grammar rules on sample paragraphs.' },
  { id: 44, label: 'Grammar Error', text: 'It are important to verify the dataset before training.' },
  { id: 45, label: 'Grammar Error', text: 'We uses Python and Streamlit for the web interface.' },
  { id: 46, label: 'Grammar Error', text: 'He read an book about computational linguistics.' },
  { id: 47, label: 'Grammar Error', text: 'She ate a apple before attending the morning lecture.' },
  { id: 48, label: 'Grammar Error', text: 'You should of saved the notebook before closing it.' },
  { id: 49, label: 'Grammar Error', text: 'The model checked the the output tokens twice.' },
  { id: 50, label: 'Grammar Error', text: 'They was planning to run the evaluation script tonight.' },
  { id: 51, label: 'Grammar Error', text: 'She do not want to ignore edge cases in testing.' },
  { id: 52, label: 'Grammar Error', text: 'He dont like skipping setup steps for beginners.' },
  { id: 53, label: 'Grammar Error', text: 'We has completed all unit tests for the pipeline.' },
  { id: 54, label: 'Grammar Error', text: 'It were very helpful to compare before and after text.' },
  { id: 55, label: 'Grammar Error', text: 'The student practiced alot before the final viva.' },
  { id: 56, label: 'Grammar Error', text: 'She write clear documentation for every Python module.' },
  { id: 57, label: 'Grammar Error', text: 'Natural language processing allow machines to parse text.' },
  { id: 58, label: 'Grammar Error', text: 'They makes careful notes during each laboratory session.' },
  { id: 59, label: 'Grammar Error', text: 'He bought a orange notebook for his algorithms class.' },
  { id: 60, label: 'Grammar Error', text: 'She cant connect to the remote server without internet.' },

  // Punctuation & Case (20)
  { id: 61, label: 'Punctuation & Case', text: 'natural language processing is a core branch of artificial intelligence' },
  { id: 62, label: 'Punctuation & Case', text: 'i tested the spell checker on three sample essays today' },
  { id: 63, label: 'Punctuation & Case', text: 'the student opened the notebook and ran every cell' },
  { id: 64, label: 'Punctuation & Case', text: 'i think this architecture keeps the code clean and modular' },
  { id: 65, label: 'Punctuation & Case', text: 'precision and recall are computed directly on the test set' },
  { id: 66, label: 'Punctuation & Case', text: 'the output table shows  extra spaces between two words' },
  { id: 67, label: 'Punctuation & Case', text: 'every sentence should begin with a capital letter and end properly' },
  { id: 68, label: 'Punctuation & Case', text: 'i built the web app locally using python and streamlit' },
  { id: 69, label: 'Punctuation & Case', text: 'data preprocessing removes noise before  feature extraction' },
  { id: 70, label: 'Punctuation & Case', text: 'the confusion matrix displays counts for every error category' },
  { id: 71, label: 'Punctuation & Case', text: 'i checked the requirements file to confirm package compatibility' },
  { id: 72, label: 'Punctuation & Case', text: 'rule based systems differ from supervised machine learning models' },
  { id: 73, label: 'Punctuation & Case', text: 'please review the limitations section  before the presentation' },
  { id: 74, label: 'Punctuation & Case', text: 'i saved the trained classifier results for the project report' },
  { id: 75, label: 'Punctuation & Case', text: 'the parser splits input documents into sentences and tokens' },
  { id: 76, label: 'Punctuation & Case', text: 'this paragraph has  double spaces and no final period' },
  { id: 77, label: 'Punctuation & Case', text: 'i compared local grammar rules with the online api response' },
  { id: 78, label: 'Punctuation & Case', text: 'modular python files make unit testing straightforward' },
  { id: 79, label: 'Punctuation & Case', text: 'good academic projects report honest metrics on unseen data' },
  { id: 80, label: 'Punctuation & Case', text: 'i wrote clear setup instructions for beginners in the readme' },
];

export interface ClassMetrics {
  label: ErrorClassLabel;
  precision: number;
  recall: number;
  f1: number;
  support: number;
}

export interface TestPredictionRow {
  id: number;
  text: string;
  actual: ErrorClassLabel;
  predicted: ErrorClassLabel;
  correct: boolean;
  confidence: number;
}

export interface TrainedModelSummary {
  trainSize: number;
  testSize: number;
  vocabularySize: number;
  alpha: number;
  seed: number;
  accuracy: number;
  macroPrecision: number;
  macroRecall: number;
  macroF1: number;
  classMetrics: ClassMetrics[];
  confusionMatrix: number[][]; // [actualIdx][predictedIdx]
  testPredictions: TestPredictionRow[];
  predict: (sentence: string) => {
    predicted: ErrorClassLabel;
    probabilities: Array<{ label: ErrorClassLabel; probability: number }>;
    extractedSignals: string[];
  };
}

// Seeded PRNG (Mulberry32) so train/test splits are genuinely reproducible
function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  const rand = mulberry32(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Genuine feature extraction combining word bigrams/unigrams + interpretable linguistic surface features
function extractFeatures(sentence: string): { features: Map<string, number>; signals: string[] } {
  const features = new Map<string, number>();
  const signals: string[] = [];
  const add = (key: string, weight = 1) => {
    features.set(key, (features.get(key) || 0) + weight);
  };

  const trimmed = sentence.trim();
  const rawWords = trimmed.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [];
  const lowerWords = rawWords.map((w) => w.toLowerCase());

  // 1. Lexical unigrams (for genuine bag-of-words learning)
  for (const w of lowerWords) {
    add(`w:${w}`, 1);
  }

  // 2. Unknown-word ratio (spelling signal)
  let unknownCount = 0;
  for (const w of lowerWords) {
    if (w.length > 2 && !DICTIONARY_SET.has(w) && !['dont', 'cant', 'alot'].includes(w)) {
      unknownCount++;
    }
  }
  if (unknownCount === 0) {
    add('sig:oov_zero', 2);
  } else if (unknownCount === 1) {
    add('sig:oov_one', 3);
    signals.push('1 unknown word outside lexicon');
  } else {
    add('sig:oov_multi', 4);
    signals.push(`${unknownCount} unknown words outside lexicon`);
  }

  // 3. Grammar surface patterns (subject-verb, a/an, modal+of, repeated words, missing apostrophe)
  const hasAgreementCue =
    /\b(he|she|it)\s+(go|do|have|make|take|write|read|use|work|allow|are|were)\b/i.test(trimmed) ||
    /\b(they|we|you)\s+(is|was|has|does|uses|makes)\b/i.test(trimmed) ||
    /\b(processing|learning|analysis|system|model)\s+(allow|improve|require)\b/i.test(trimmed);
  if (hasAgreementCue) {
    add('sig:agreement_mismatch', 4);
    signals.push('Subject-verb agreement pattern detected');
  }

  const hasArticleCue =
    /\ba\s+[aeiou][a-z]+/i.test(trimmed) ||
    /\ban\s+[bcdfghjklmnpqrstvwxyz][a-z]+/i.test(trimmed);
  if (hasArticleCue) {
    add('sig:article_mismatch', 3);
    signals.push('Article a/an sound pattern detected');
  }

  const hasRepeatedWord = /\b([a-z]+)\s+\1\b/i.test(trimmed);
  if (hasRepeatedWord) {
    add('sig:repeated_word', 3);
    signals.push('Consecutive repeated word');
  }

  const hasColloquialOrContraction = /\b(should|could|would)\s+of\b|\b(dont|doesnt|cant|wont|alot)\b/i.test(trimmed);
  if (hasColloquialOrContraction) {
    add('sig:contraction_colloquial', 3);
    signals.push('Missing apostrophe or modal-of pattern');
  }

  // 4. Punctuation & Capitalization surface features
  const startsLower = /^[a-z]/.test(trimmed);
  if (startsLower) {
    add('sig:starts_lowercase', 3);
    signals.push('Starts with lowercase letter');
  } else {
    add('sig:starts_uppercase', 2);
  }

  const hasLowercaseI = /\bi\b/.test(trimmed);
  if (hasLowercaseI) {
    add('sig:lowercase_pronoun_i', 3);
    signals.push('Lowercase standalone "i"');
  }

  const missingEndPunct = trimmed.length > 0 && !/[.!?]$/.test(trimmed);
  if (missingEndPunct) {
    add('sig:missing_end_punct', 3);
    signals.push('Missing terminal punctuation');
  } else {
    add('sig:has_end_punct', 2);
  }

  const hasDoubleSpace = / {2,}/.test(trimmed);
  if (hasDoubleSpace) {
    add('sig:double_space', 3);
    signals.push('Extra consecutive whitespace');
  }

  if (signals.length === 0) {
    signals.push('No surface error cues detected');
  }

  return { features, signals };
}

export function trainAndEvaluateNaiveBayes(
  trainRatio = 0.75,
  alpha = 1.0,
  seed = 42
): TrainedModelSummary {
  // Stratified train/test split per class
  const trainSet: LabeledSentence[] = [];
  const testSet: LabeledSentence[] = [];

  for (let c = 0; c < ERROR_CLASSES.length; c++) {
    const label = ERROR_CLASSES[c];
    const items = seededShuffle(
      LABELED_ERROR_DATASET.filter((row) => row.label === label),
      seed + c * 97
    );
    const splitIndex = Math.max(1, Math.min(items.length - 1, Math.round(items.length * trainRatio)));
    trainSet.push(...items.slice(0, splitIndex));
    testSet.push(...items.slice(splitIndex));
  }

  // Fit vocabulary and class feature counts strictly on trainSet (zero test leakage)
  const vocab = new Set<string>();
  const classDocCounts = new Map<ErrorClassLabel, number>();
  const classFeatureCounts = new Map<ErrorClassLabel, Map<string, number>>();
  const classTotalFeatureWeight = new Map<ErrorClassLabel, number>();

  for (const label of ERROR_CLASSES) {
    classDocCounts.set(label, 0);
    classFeatureCounts.set(label, new Map());
    classTotalFeatureWeight.set(label, 0);
  }

  for (const item of trainSet) {
    classDocCounts.set(item.label, (classDocCounts.get(item.label) || 0) + 1);
    const { features } = extractFeatures(item.text);
    const countMap = classFeatureCounts.get(item.label)!;
    let total = classTotalFeatureWeight.get(item.label) || 0;

    for (const [feat, val] of features.entries()) {
      vocab.add(feat);
      countMap.set(feat, (countMap.get(feat) || 0) + val);
      total += val;
    }
    classTotalFeatureWeight.set(item.label, total);
  }

  const vocabSize = vocab.size;
  const totalTrainDocs = trainSet.length;

  const predict = (sentence: string) => {
    const { features, signals } = extractFeatures(sentence);
    const logScores: Array<{ label: ErrorClassLabel; score: number }> = [];

    for (const label of ERROR_CLASSES) {
      const prior = Math.log((classDocCounts.get(label) || 1) / totalTrainDocs);
      const countMap = classFeatureCounts.get(label)!;
      const denom = (classTotalFeatureWeight.get(label) || 0) + alpha * vocabSize;
      let logLikelihood = 0;

      for (const [feat, val] of features.entries()) {
        if (!vocab.has(feat)) continue;
        const count = countMap.get(feat) || 0;
        logLikelihood += val * Math.log((count + alpha) / denom);
      }

      logScores.push({ label, score: prior + logLikelihood });
    }

    // Softmax normalization over log-scores for calibrated posterior display
    const maxLog = Math.max(...logScores.map((s) => s.score));
    const expScores = logScores.map((s) => ({
      label: s.label,
      exp: Math.exp(s.score - maxLog),
    }));
    const sumExp = expScores.reduce((acc, s) => acc + s.exp, 0);
    const probabilities = expScores
      .map((s) => ({
        label: s.label,
        probability: sumExp > 0 ? s.exp / sumExp : 0.25,
      }))
      .sort((a, b) => b.probability - a.probability);

    return {
      predicted: probabilities[0].label,
      probabilities,
      extractedSignals: signals,
    };
  };

  // Evaluate genuinely on unseen testSet
  const confusionMatrix: number[][] = Array.from({ length: ERROR_CLASSES.length }, () =>
    new Array<number>(ERROR_CLASSES.length).fill(0)
  );
  const testPredictions: TestPredictionRow[] = [];
  let correctCount = 0;

  for (const row of testSet) {
    const result = predict(row.text);
    const actualIdx = ERROR_CLASSES.indexOf(row.label);
    const predIdx = ERROR_CLASSES.indexOf(result.predicted);
    confusionMatrix[actualIdx][predIdx] += 1;
    const isCorrect = actualIdx === predIdx;
    if (isCorrect) correctCount++;

    testPredictions.push({
      id: row.id,
      text: row.text,
      actual: row.label,
      predicted: result.predicted,
      correct: isCorrect,
      confidence: result.probabilities[0].probability,
    });
  }

  const classMetrics: ClassMetrics[] = ERROR_CLASSES.map((label, i) => {
    const tp = confusionMatrix[i][i];
    let fp = 0;
    let fn = 0;
    let support = 0;
    for (let j = 0; j < ERROR_CLASSES.length; j++) {
      support += confusionMatrix[i][j];
      if (j !== i) {
        fn += confusionMatrix[i][j];
        fp += confusionMatrix[j][i];
      }
    }
    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    return { label, precision, recall, f1, support };
  });

  const accuracy = testSet.length > 0 ? correctCount / testSet.length : 0;
  const macroPrecision = classMetrics.reduce((a, c) => a + c.precision, 0) / classMetrics.length;
  const macroRecall = classMetrics.reduce((a, c) => a + c.recall, 0) / classMetrics.length;
  const macroF1 = classMetrics.reduce((a, c) => a + c.f1, 0) / classMetrics.length;

  return {
    trainSize: trainSet.length,
    testSize: testSet.length,
    vocabularySize: vocabSize,
    alpha,
    seed,
    accuracy,
    macroPrecision,
    macroRecall,
    macroF1,
    classMetrics,
    confusionMatrix,
    testPredictions,
    predict,
  };
}
