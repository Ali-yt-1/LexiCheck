import {
  ADJ_SET,
  ADVERBS,
  AUXILIARIES,
  CONJUNCTIONS,
  DETERMINERS,
  DICTIONARY_ARRAY,
  DICTIONARY_SET,
  HIGH_FREQUENCY_WORDS,
  IRREGULAR_VERBS,
  NOUN_SET,
  NUM_SET,
  PREPOSITIONS,
  PRONOUNS,
  STOP_WORDS,
  VERB_SET,
} from './dictionary';

export type IssueCategory = 'spelling' | 'grammar' | 'punctuation';
export type IssueEngine = 'Local Spell Engine' | 'Local Grammar Rule' | 'LanguageTool Public API';

export interface LinguisticToken {
  index: number;
  text: string;
  lower: string;
  start: number;
  end: number;
  pos: 'PRON' | 'DET' | 'ADP' | 'CONJ' | 'AUX' | 'VERB' | 'NOUN' | 'ADJ' | 'ADV' | 'NUM' | 'PUNCT' | 'SYM';
  lemma: string;
  isStopWord: boolean;
  isWord: boolean;
}

export interface TextIssue {
  id: string;
  category: IssueCategory;
  engine: IssueEngine;
  ruleId: string;
  message: string;
  shortLabel: string;
  start: number;
  end: number;
  originalText: string;
  suggestions: string[];
}

export interface TextStatistics {
  charactersWithSpaces: number;
  charactersWithoutSpaces: number;
  wordCount: number;
  uniqueWordCount: number;
  sentenceCount: number;
  averageWordsPerSentence: number;
  averageWordLength: number;
  lexicalDiversity: number; // Type-Token Ratio (0..1)
  stopWordCount: number;
  fleschReadingEase: number;
  estimatedReadingTimeSec: number;
  posCounts: Record<string, number>;
}

export interface AnalysisResult {
  originalText: string;
  tokens: LinguisticToken[];
  sentences: string[];
  issues: TextIssue[];
  stats: TextStatistics;
  usedLanguageToolApi: boolean;
  apiFallbackNotice: string | null;
}

export interface DiffSegment {
  type: 'equal' | 'delete' | 'insert';
  text: string;
}

// Damerau-Levenshtein distance with early exit threshold for fast spell suggestions
export function damerauLevenshtein(a: string, b: string, maxDist = 2): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > maxDist) return maxDist + 1;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1, // deletion
        dp[i][j - 1] + 1, // insertion
        dp[i - 1][j - 1] + cost // substitution
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1); // transposition
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }
  return dp[m][n];
}

function matchCasing(source: string, suggestion: string): string {
  if (!source) return suggestion;
  if (source === source.toUpperCase() && source.length > 1) {
    return suggestion.toUpperCase();
  }
  if (source[0] === source[0].toUpperCase() && source[0] !== source[0].toLowerCase()) {
    return suggestion[0].toUpperCase() + suggestion.slice(1);
  }
  return suggestion;
}

export function getSpellingSuggestions(word: string, maxSuggestions = 5): string[] {
  const lower = word.toLowerCase();
  const candidates: Array<{ word: string; dist: number; freqBonus: number; prefixMatch: number }> = [];

  for (let i = 0; i < DICTIONARY_ARRAY.length; i++) {
    const dictWord = DICTIONARY_ARRAY[i];
    if (Math.abs(dictWord.length - lower.length) > 2) continue;
    const dist = damerauLevenshtein(lower, dictWord, 2);
    if (dist <= 2) {
      candidates.push({
        word: dictWord,
        dist,
        freqBonus: HIGH_FREQUENCY_WORDS.has(dictWord) ? 0 : 1,
        prefixMatch: dictWord[0] === lower[0] ? 0 : 1,
      });
    }
  }

  candidates.sort((a, b) => {
    if (a.dist !== b.dist) return a.dist - b.dist;
    if (a.prefixMatch !== b.prefixMatch) return a.prefixMatch - b.prefixMatch;
    if (a.freqBonus !== b.freqBonus) return a.freqBonus - b.freqBonus;
    return Math.abs(a.word.length - lower.length) - Math.abs(b.word.length - lower.length);
  });

  const unique: string[] = [];
  for (const item of candidates) {
    const formatted = matchCasing(word, item.word);
    if (!unique.includes(formatted)) {
      unique.push(formatted);
    }
    if (unique.length >= maxSuggestions) break;
  }
  return unique;
}

function lemmatizeWord(lower: string, pos: LinguisticToken['pos']): string {
  if (IRREGULAR_VERBS[lower]) return IRREGULAR_VERBS[lower];
  if (pos === 'AUX') {
    if (['am', 'is', 'are', 'was', 'were', 'been', 'being'].includes(lower)) return 'be';
    if (['has', 'had', 'having'].includes(lower)) return 'have';
    if (['does', 'did', 'doing', 'done'].includes(lower)) return 'do';
  }
  if (pos === 'VERB') {
    if (lower.endsWith('ies') && lower.length > 4) return `${lower.slice(0, -3)}y`;
    if (lower.endsWith('ied') && lower.length > 4) return `${lower.slice(0, -3)}y`;
    if (lower.endsWith('ing') && lower.length > 5) {
      const stem = lower.slice(0, -3);
      if (DICTIONARY_SET.has(`${stem}e`)) return `${stem}e`;
      if (DICTIONARY_SET.has(stem)) return stem;
    }
    if (lower.endsWith('ed') && lower.length > 4) {
      const stem = lower.slice(0, -2);
      if (DICTIONARY_SET.has(stem)) return stem;
      const stemE = lower.slice(0, -1);
      if (DICTIONARY_SET.has(stemE)) return stemE;
    }
    if (lower.endsWith('es') && lower.length > 4) {
      const stem = lower.slice(0, -2);
      if (DICTIONARY_SET.has(stem)) return stem;
    }
    if (lower.endsWith('s') && lower.length > 3 && !lower.endsWith('ss')) {
      const stem = lower.slice(0, -1);
      if (DICTIONARY_SET.has(stem)) return stem;
    }
  }
  if (pos === 'NOUN') {
    if (lower.endsWith('ies') && lower.length > 4) return `${lower.slice(0, -3)}y`;
    if (lower.endsWith('es') && lower.length > 4 && DICTIONARY_SET.has(lower.slice(0, -2))) {
      return lower.slice(0, -2);
    }
    if (lower.endsWith('s') && lower.length > 3 && !lower.endsWith('ss') && DICTIONARY_SET.has(lower.slice(0, -1))) {
      return lower.slice(0, -1);
    }
  }
  return lower;
}

function assignPos(word: string, prevPos: LinguisticToken['pos'] | null): LinguisticToken['pos'] {
  const lower = word.toLowerCase();
  if (/^\d+(?:[.,]\d+)?$/.test(lower) || NUM_SET.has(lower)) return 'NUM';
  if (PRONOUNS.has(lower)) return 'PRON';
  if (DETERMINERS.has(lower)) return 'DET';
  if (AUXILIARIES.has(lower)) return 'AUX';
  if (PREPOSITIONS.has(lower)) return 'ADP';
  if (CONJUNCTIONS.has(lower)) return 'CONJ';
  if (ADVERBS.has(lower)) return 'ADV';

  // Contextual disambiguation when word appears in multiple sets
  const isNoun = NOUN_SET.has(lower);
  const isVerb = VERB_SET.has(lower);
  const isAdj = ADJ_SET.has(lower);

  if (prevPos === 'DET' || prevPos === 'ADJ' || prevPos === 'ADP') {
    if (isAdj && !isNoun) return 'ADJ';
    if (isNoun) return 'NOUN';
  }
  if (prevPos === 'PRON' || prevPos === 'AUX') {
    if (isVerb) return 'VERB';
  }

  if (isVerb && !isNoun && !isAdj) return 'VERB';
  if (isAdj && !isNoun) return 'ADJ';
  if (isNoun) return 'NOUN';
  if (isVerb) return 'VERB';

  // Morphological suffix heuristics (similar to fallback POS tagging)
  if (lower.endsWith('ly') && lower.length > 4) return 'ADV';
  if (/(tion|sion|ment|ness|ity|ism|ist|ance|ence|ship|ology)$/.test(lower)) return 'NOUN';
  if (/(able|ible|al|ful|ic|ive|less|ous|ary|ory)$/.test(lower)) return 'ADJ';
  if (/(ize|ise|ify|ate|ing|ed)$/.test(lower)) return 'VERB';
  return 'NOUN';
}

export function tokenizeAndTag(text: string): LinguisticToken[] {
  const regex = /[A-Za-z]+(?:'[A-Za-z]+)?|\d+(?:\.\d+)?|[.,!?;:()"'-]/g;
  const tokens: LinguisticToken[] = [];
  let match: RegExpExecArray | null;
  let prevPos: LinguisticToken['pos'] | null = null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    const raw = match[0];
    const start = match.index;
    const end = start + raw.length;
    const isWord = /[A-Za-z0-9]/.test(raw);
    const lower = raw.toLowerCase();

    let pos: LinguisticToken['pos'];
    if (!isWord) {
      pos = /^[.,!?;:()"'-]+$/.test(raw) ? 'PUNCT' : 'SYM';
    } else {
      pos = assignPos(raw, prevPos);
    }

    const lemma = isWord ? lemmatizeWord(lower, pos) : raw;
    tokens.push({
      index: idx++,
      text: raw,
      lower,
      start,
      end,
      pos,
      lemma,
      isStopWord: isWord && STOP_WORDS.has(lower),
      isWord,
    });
    prevPos = pos;
  }

  return tokens;
}

export function segmentSentences(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  return trimmed
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function countSyllables(word: string): number {
  const cleaned = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!cleaned) return 0;
  if (cleaned.length <= 3) return 1;
  const reduced = cleaned.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const matches = reduced.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

export function computeStatistics(text: string, tokens: LinguisticToken[], sentences: string[]): TextStatistics {
  const wordTokens = tokens.filter((t) => t.isWord && /[A-Za-z]/.test(t.text));
  const wordCount = wordTokens.length;
  const uniqueWords = new Set(wordTokens.map((t) => t.lower));
  const sentenceCount = sentences.length;
  const charactersWithSpaces = text.length;
  const charactersWithoutSpaces = text.replace(/\s/g, '').length;
  const totalWordChars = wordTokens.reduce((acc, t) => acc + t.text.length, 0);
  const stopWordCount = wordTokens.filter((t) => t.isStopWord).length;
  const totalSyllables = wordTokens.reduce((acc, t) => acc + countSyllables(t.text), 0);

  const avgWordsPerSentence = sentenceCount > 0 ? wordCount / sentenceCount : 0;
  const avgWordLength = wordCount > 0 ? totalWordChars / wordCount : 0;
  const lexicalDiversity = wordCount > 0 ? uniqueWords.size / wordCount : 0;

  // Standard Flesch Reading Ease formula
  let flesch = 0;
  if (wordCount > 0 && sentenceCount > 0) {
    flesch = 206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (totalSyllables / wordCount);
    flesch = Math.max(0, Math.min(100, flesch));
  }

  const posCounts: Record<string, number> = {};
  for (const t of tokens) {
    posCounts[t.pos] = (posCounts[t.pos] || 0) + 1;
  }

  return {
    charactersWithSpaces,
    charactersWithoutSpaces,
    wordCount,
    uniqueWordCount: uniqueWords.size,
    sentenceCount,
    averageWordsPerSentence: avgWordsPerSentence,
    averageWordLength: avgWordLength,
    lexicalDiversity,
    stopWordCount,
    fleschReadingEase: flesch,
    estimatedReadingTimeSec: Math.ceil((wordCount / 200) * 60),
    posCounts,
  };
}

// Deterministic local spelling + grammar + punctuation analysis
export function runLocalRules(text: string, tokens: LinguisticToken[]): TextIssue[] {
  const issues: TextIssue[] = [];
  let seq = 1;
  const nextId = (prefix: string) => `${prefix}-${seq++}`;

  const CONTRACTION_MAP: Record<string, string> = {
    dont: "don't",
    doesnt: "doesn't",
    didnt: "didn't",
    cant: "can't",
    couldnt: "couldn't",
    wont: "won't",
    wouldnt: "wouldn't",
    shouldnt: "shouldn't",
    isnt: "isn't",
    arent: "aren't",
    wasnt: "wasn't",
    werent: "weren't",
    havent: "haven't",
    hasnt: "hasn't",
    hadnt: "hadn't",
    im: "I'm",
    ive: "I've",
    alot: 'a lot',
  };

  // 1. Token-level checks: spelling, missing apostrophes, standalone lowercase 'i'
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok.isWord || /^\d/.test(tok.text)) continue;

    // Standalone lowercase pronoun 'i'
    if (tok.text === 'i') {
      issues.push({
        id: nextId('case'),
        category: 'punctuation',
        engine: 'Local Grammar Rule',
        ruleId: 'UPPERCASE_PRONOUN_I',
        shortLabel: 'Capitalize pronoun "I"',
        message: 'The personal pronoun "I" is always capitalized in English.',
        start: tok.start,
        end: tok.end,
        originalText: tok.text,
        suggestions: ['I'],
      });
      continue;
    }

    // Missing apostrophe contractions & common fused word 'alot'
    if (CONTRACTION_MAP[tok.lower]) {
      const replacement = matchCasing(tok.text, CONTRACTION_MAP[tok.lower]);
      issues.push({
        id: nextId('contraction'),
        category: 'grammar',
        engine: 'Local Grammar Rule',
        ruleId: 'MISSING_APOSTROPHE',
        shortLabel: 'Contraction / word spacing',
        message: `"${tok.text}" should be written as "${replacement}".`,
        start: tok.start,
        end: tok.end,
        originalText: tok.text,
        suggestions: [replacement],
      });
      continue;
    }

    // Spell check (skip single letters, acronyms like NLP/AI, and known dictionary words)
    const isAllCapsAcronym = tok.text.length <= 5 && tok.text === tok.text.toUpperCase();
    const isProperNounMidSentence =
      i > 0 &&
      tokens[i - 1].text !== '.' &&
      tokens[i - 1].text !== '!' &&
      tokens[i - 1].text !== '?' &&
      tok.text[0] === tok.text[0].toUpperCase() &&
      tok.text.slice(1) === tok.text.slice(1).toLowerCase() &&
      tok.text.length > 2;

    if (
      tok.lower.length > 2 &&
      !isAllCapsAcronym &&
      !DICTIONARY_SET.has(tok.lower) &&
      !isProperNounMidSentence
    ) {
      const suggestions = getSpellingSuggestions(tok.text, 5);
      issues.push({
        id: nextId('spell'),
        category: 'spelling',
        engine: 'Local Spell Engine',
        ruleId: 'EDIT_DISTANCE_SPELL',
        shortLabel: 'Possible spelling error',
        message:
          suggestions.length > 0
            ? `"${tok.text}" was not found in the lexicon. Closest edit-distance suggestions are listed below.`
            : `"${tok.text}" was not found in the built-in lexicon.`,
        start: tok.start,
        end: tok.end,
        originalText: tok.text,
        suggestions,
      });
    }
  }

  // 2. Repeated consecutive words (e.g., "the the")
  const wordTokens = tokens.filter((t) => t.isWord);
  for (let i = 1; i < wordTokens.length; i++) {
    const prev = wordTokens[i - 1];
    const curr = wordTokens[i];
    const between = text.slice(prev.end, curr.start);
    if (prev.lower === curr.lower && /^\s+$/.test(between)) {
      issues.push({
        id: nextId('repeat'),
        category: 'grammar',
        engine: 'Local Grammar Rule',
        ruleId: 'REPEATED_WORD',
        shortLabel: 'Repeated word',
        message: `The word "${curr.text}" is repeated consecutively.`,
        start: prev.start,
        end: curr.end,
        originalText: text.slice(prev.start, curr.end),
        suggestions: [prev.text],
      });
    }
  }

  // 3. Indefinite article rule: "a" vs "an"
  const vowelSoundExceptionsAn = new Set(['hour', 'hours', 'honest', 'honor', 'honour', 'heir']);
  const consonantSoundExceptionsA = new Set([
    'university', 'universities', 'user', 'users', 'unit', 'units', 'useful',
    'unique', 'uniform', 'european', 'one', 'usage',
  ]);

  for (let i = 0; i < wordTokens.length - 1; i++) {
    const curr = wordTokens[i];
    const next = wordTokens[i + 1];
    const between = text.slice(curr.end, next.start);
    if (!/^\s+$/.test(between)) continue;

    if (curr.lower === 'a' || curr.lower === 'an') {
      const nextLower = next.lower;
      if (!/^[a-z]/.test(nextLower)) continue;
      // Check against closest corrected spelling if next word is misspelled (e.g., "a artifical")
      const effectiveNext = DICTIONARY_SET.has(nextLower)
        ? nextLower
        : (getSpellingSuggestions(nextLower, 1)[0]?.toLowerCase() ?? nextLower);

      const needsAn =
        vowelSoundExceptionsAn.has(effectiveNext) ||
        (/^[aeiou]/.test(effectiveNext) && !consonantSoundExceptionsA.has(effectiveNext));

      if (curr.lower === 'a' && needsAn) {
        issues.push({
          id: nextId('article'),
          category: 'grammar',
          engine: 'Local Grammar Rule',
          ruleId: 'EN_A_VS_AN',
          shortLabel: 'Use "an" before vowel sound',
          message: `Use "${matchCasing(curr.text, 'an')}" instead of "${curr.text}" before "${next.text}".`,
          start: curr.start,
          end: curr.end,
          originalText: curr.text,
          suggestions: [matchCasing(curr.text, 'an')],
        });
      } else if (curr.lower === 'an' && !needsAn) {
        issues.push({
          id: nextId('article'),
          category: 'grammar',
          engine: 'Local Grammar Rule',
          ruleId: 'EN_A_VS_AN',
          shortLabel: 'Use "a" before consonant sound',
          message: `Use "${matchCasing(curr.text, 'a')}" instead of "${curr.text}" before "${next.text}".`,
          start: curr.start,
          end: curr.end,
          originalText: curr.text,
          suggestions: [matchCasing(curr.text, 'a')],
        });
      }
    }
  }

  // 4. Subject-verb agreement & colloquial regex patterns
  const grammarPatterns: Array<{
    regex: RegExp;
    ruleId: string;
    shortLabel: string;
    message: string;
    replace: (match: RegExpExecArray) => string;
  }> = [
    {
      regex: /\b(he|she|it)\s+(go|do|have|make|take|write|read|use|work|allow|play|run|want|need|like)\b/gi,
      ruleId: 'SUBJECT_VERB_3SG',
      shortLabel: 'Subject-verb agreement',
      message: 'Singular third-person subject requires the -s/-es verb form.',
      replace: (m) => {
        const subj = m[1];
        const verb = m[2].toLowerCase();
        const irregular3sg: Record<string, string> = { go: 'goes', do: 'does', have: 'has' };
        const fixed = irregular3sg[verb] ?? `${verb}s`;
        return `${subj} ${fixed}`;
      },
    },
    {
      regex: /\b(they|we|you)\s+(is|was|has|does)\b/gi,
      ruleId: 'SUBJECT_VERB_PLURAL',
      shortLabel: 'Subject-verb agreement',
      message: 'Plural/second-person pronoun requires a plural auxiliary verb.',
      replace: (m) => {
        const subj = m[1];
        const auxMap: Record<string, string> = { is: 'are', was: 'were', has: 'have', does: 'do' };
        return `${subj} ${auxMap[m[2].toLowerCase()]}`;
      },
    },
    {
      regex: /\b(he|she|it)\s+(are|were)\b/gi,
      ruleId: 'SUBJECT_VERB_SINGULAR_AUX',
      shortLabel: 'Subject-verb agreement',
      message: 'Singular subject requires a singular auxiliary verb.',
      replace: (m) => `${m[1]} ${m[2].toLowerCase() === 'are' ? 'is' : 'was'}`,
    },
    {
      regex: /\b(I|i)\s+(is|are|were|has|does)\b/g,
      ruleId: 'SUBJECT_VERB_FIRST_PERSON',
      shortLabel: 'First-person agreement',
      message: 'Pronoun "I" pairs with "am", "was", "have", or "do".',
      replace: (m) => {
        const map: Record<string, string> = { is: 'am', are: 'am', were: 'was', has: 'have', does: 'do' };
        return `I ${map[m[2].toLowerCase()]}`;
      },
    },
    {
      regex: /\b(we|they|you|I)\s+(uses|makes|allows|works|reads|writes|checks|analyzes)\b/gi,
      ruleId: 'SUBJECT_VERB_BASE_FORM',
      shortLabel: 'Verb form mismatch',
      message: 'Use the base verb form with plural or first/second-person subjects.',
      replace: (m) => `${m[1]} ${m[2].slice(0, -1)}`,
    },
    {
      regex: /\b(processing|learning|analysis|system|model|language)\s+(allow|improve|require|provide|support|use)\b/gi,
      ruleId: 'SINGULAR_NOUN_VERB',
      shortLabel: 'Singular noun agreement',
      message: 'Singular uncountable/singular noun subject requires the third-person singular verb.',
      replace: (m) => `${m[1]} ${m[2]}s`,
    },
    {
      regex: /\b(should|could|would|must|might)\s+of\b/gi,
      ruleId: 'MODAL_OF_TO_HAVE',
      shortLabel: 'Use "have" after modal',
      message: 'Use "have" instead of "of" after modal verbs like should/could/would.',
      replace: (m) => `${m[1]} have`,
    },
  ];

  for (const pat of grammarPatterns) {
    let m: RegExpExecArray | null;
    while ((m = pat.regex.exec(text)) !== null) {
      issues.push({
        id: nextId('gram'),
        category: 'grammar',
        engine: 'Local Grammar Rule',
        ruleId: pat.ruleId,
        shortLabel: pat.shortLabel,
        message: pat.message,
        start: m.index,
        end: m.index + m[0].length,
        originalText: m[0],
        suggestions: [pat.replace(m)],
      });
    }
  }

  // 5. Punctuation & Formatting rules: sentence capitalization, double spaces, missing terminal punctuation
  const sentenceStartRegex = /(?:^|[.!?]\s+)([a-z][a-zA-Z]*)/g;
  let sm: RegExpExecArray | null;
  while ((sm = sentenceStartRegex.exec(text)) !== null) {
    const word = sm[1];
    const wordStart = sm.index + sm[0].length - word.length;
    if (word === 'i') continue; // already caught by pronoun rule
    issues.push({
      id: nextId('cap'),
      category: 'punctuation',
      engine: 'Local Grammar Rule',
      ruleId: 'SENTENCE_START_CAPITALIZATION',
      shortLabel: 'Sentence capitalization',
      message: 'Sentences should begin with an uppercase letter.',
      start: wordStart,
      end: wordStart + word.length,
      originalText: word,
      suggestions: [word[0].toUpperCase() + word.slice(1)],
    });
  }

  const doubleSpaceRegex = / {2,}/g;
  let dsm: RegExpExecArray | null;
  while ((dsm = doubleSpaceRegex.exec(text)) !== null) {
    issues.push({
      id: nextId('space'),
      category: 'punctuation',
      engine: 'Local Grammar Rule',
      ruleId: 'EXTRA_WHITESPACE',
      shortLabel: 'Extra whitespace',
      message: 'Multiple consecutive spaces detected.',
      start: dsm.index,
      end: dsm.index + dsm[0].length,
      originalText: dsm[0],
      suggestions: [' '],
    });
  }

  const trimmedRight = text.trimEnd();
  if (trimmedRight.length > 15 && !/[.!?]$/.test(trimmedRight)) {
    const lastWordMatch = trimmedRight.match(/([A-Za-z0-9]+)$/);
    if (lastWordMatch) {
      const start = trimmedRight.length - lastWordMatch[1].length;
      issues.push({
        id: nextId('punct'),
        category: 'punctuation',
        engine: 'Local Grammar Rule',
        ruleId: 'MISSING_TERMINAL_PUNCTUATION',
        shortLabel: 'Missing end punctuation',
        message: 'Consider ending the final sentence with a period, question mark, or exclamation mark.',
        start,
        end: trimmedRight.length,
        originalText: lastWordMatch[1],
        suggestions: [`${lastWordMatch[1]}.`],
      });
    }
  }

  return deduplicateIssues(issues);
}

function deduplicateIssues(issues: TextIssue[]): TextIssue[] {
  const sorted = [...issues].sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    // Prefer LanguageTool API or longer span when overlapping
    if (a.engine === 'LanguageTool Public API' && b.engine !== 'LanguageTool Public API') return -1;
    if (b.engine === 'LanguageTool Public API' && a.engine !== 'LanguageTool Public API') return 1;
    return b.end - a.end;
  });

  const merged: TextIssue[] = [];
  for (const issue of sorted) {
    const overlaps = merged.some(
      (existing) => !(issue.end <= existing.start || issue.start >= existing.end)
    );
    if (!overlaps) {
      merged.push(issue);
    }
  }
  return merged;
}

interface LanguageToolMatch {
  message: string;
  shortMessage?: string;
  offset: number;
  length: number;
  replacements: Array<{ value: string }>;
  rule: {
    id: string;
    issueType?: string;
    category: { id: string; name: string };
  };
}

function mapLanguageToolCategory(match: LanguageToolMatch): IssueCategory {
  const catId = match.rule.category.id.toUpperCase();
  const issueType = (match.rule.issueType || '').toLowerCase();
  if (catId.includes('TYPOS') || issueType === 'misspelling') return 'spelling';
  if (catId.includes('PUNCTUATION') || catId.includes('CASING') || catId.includes('TYPOGRAPHY')) {
    return 'punctuation';
  }
  return 'grammar';
}

export async function analyzeText(
  text: string,
  options: { useLanguageToolApi: boolean }
): Promise<AnalysisResult> {
  const tokens = tokenizeAndTag(text);
  const sentences = segmentSentences(text);
  const stats = computeStatistics(text, tokens, sentences);

  if (!text.trim()) {
    return {
      originalText: text,
      tokens,
      sentences,
      issues: [],
      stats,
      usedLanguageToolApi: false,
      apiFallbackNotice: null,
    };
  }

  const localIssues = runLocalRules(text, tokens);

  if (!options.useLanguageToolApi) {
    return {
      originalText: text,
      tokens,
      sentences,
      issues: localIssues,
      stats,
      usedLanguageToolApi: false,
      apiFallbackNotice: null,
    };
  }

  // Real call to LanguageTool Public API with automatic offline fallback
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);

    const body = new URLSearchParams();
    body.set('text', text);
    body.set('language', 'en-US');

    const response = await fetch('https://api.languagetool.org/v2/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = (await response.json()) as { matches?: LanguageToolMatch[] };
    const apiMatches = data.matches || [];

    const ltIssues: TextIssue[] = apiMatches.map((m, idx) => ({
      id: `lt-${idx + 1}`,
      category: mapLanguageToolCategory(m),
      engine: 'LanguageTool Public API',
      ruleId: m.rule.id,
      shortLabel: m.shortMessage || m.rule.category.name,
      message: m.message,
      start: m.offset,
      end: m.offset + m.length,
      originalText: text.slice(m.offset, m.offset + m.length),
      suggestions: m.replacements.slice(0, 5).map((r) => r.value),
    }));

    // Merge LanguageTool API results with local rules (LanguageTool takes precedence on overlapping spans)
    const combined = deduplicateIssues([...ltIssues, ...localIssues]);
    return {
      originalText: text,
      tokens,
      sentences,
      issues: combined,
      stats,
      usedLanguageToolApi: true,
      apiFallbackNotice: null,
    };
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Network unavailable';
    return {
      originalText: text,
      tokens,
      sentences,
      issues: localIssues,
      stats,
      usedLanguageToolApi: false,
      apiFallbackNotice: `LanguageTool public API could not be reached (${reason}). Automatically fell back to the local offline spelling and grammar rules.`,
    };
  }
}

export function applyAllTopSuggestions(text: string, issues: TextIssue[]): string {
  const actionable = issues
    .filter((i) => i.suggestions.length > 0)
    .sort((a, b) => b.start - a.start);

  let updated = text;
  let lastStart = Infinity;
  for (const issue of actionable) {
    if (issue.end <= lastStart) {
      updated = updated.slice(0, issue.start) + issue.suggestions[0] + updated.slice(issue.end);
      lastStart = issue.start;
    }
  }
  return updated;
}

export function applySingleSuggestion(text: string, issue: TextIssue, replacement: string): string {
  return text.slice(0, issue.start) + replacement + text.slice(issue.end);
}

// Word-level LCS diff for clear before/after visual comparison
export function computeWordDiff(beforeText: string, afterText: string): DiffSegment[] {
  const a = beforeText.match(/\S+|\s+/g) || [];
  const b = afterText.match(/\S+|\s+/g) || [];
  const m = a.length;
  const n = b.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const rawSegments: DiffSegment[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      rawSegments.push({ type: 'equal', text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rawSegments.push({ type: 'delete', text: a[i] });
      i++;
    } else {
      rawSegments.push({ type: 'insert', text: b[j] });
      j++;
    }
  }
  while (i < m) rawSegments.push({ type: 'delete', text: a[i++] });
  while (j < n) rawSegments.push({ type: 'insert', text: b[j++] });

  // Merge adjacent segments of same type
  const merged: DiffSegment[] = [];
  for (const seg of rawSegments) {
    const prev = merged[merged.length - 1];
    if (prev && prev.type === seg.type) {
      prev.text += seg.text;
    } else {
      merged.push({ ...seg });
    }
  }
  return merged;
}
