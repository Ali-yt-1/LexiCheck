export interface ArchitectureLayer {
  step: string;
  title: string;
  tool: string;
  type: 'Preprocessing' | 'Rule-Based / External Tool' | 'Trainable ML Model' | 'Web UI';
  english: string;
  romanUrdu: string;
}

export interface VivaQuestion {
  q: string;
  en: string;
  ru: string;
}

export const PROJECT_FOLDER_TREE = `grammar-spell-checker/
├── app.py                        # Streamlit web interface (entry point)
├── requirements.txt              # Pinned, compatible Python dependencies
├── README.md                     # Setup, architecture, run & fallback guide
├── notebooks/
│   └── nlp_experiments_colab.ipynb  # Google Colab notebook (EDA + ML training)
├── src/
│   ├── __init__.py
│   ├── preprocessor.py           # NLTK tokenization + spaCy POS/lemma + stats
│   ├── spell_checker.py          # PySpellChecker spelling detection & suggestions
│   ├── grammar_checker.py        # LanguageTool + automatic offline rule fallback
│   ├── highlighter.py            # Safe HTML error highlighting & before/after diff
│   └── ml_error_classifier.py    # Genuine scikit-learn TF-IDF + Naive Bayes/LogReg
├── data/
│   └── error_classification_dataset.csv  # Labeled dataset for ML evaluation
└── tests/
    └── test_pipeline.py          # pytest automated unit & integration tests`;

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    step: '01',
    title: 'Text Preprocessing & Tokenization',
    tool: 'NLTK (punkt_tab, stopwords)',
    type: 'Preprocessing',
    english: 'Segments raw paragraphs into sentences and clean word tokens while computing word, character, and lexical diversity statistics.',
    romanUrdu: 'Raw text ko sentences aur words (tokens) mein todta hai aur basic text statistics (words, sentences, characters) nikalta hai.',
  },
  {
    step: '02',
    title: 'Linguistic Analysis & POS Tagging',
    tool: 'spaCy (en_core_web_sm)',
    type: 'Preprocessing',
    english: 'Performs Part-of-Speech (POS) tagging, lemmatization, and syntactic inspection so grammar issues can be explained linguistically.',
    romanUrdu: 'Har word ka Part of Speech (Noun, Verb, Adjective) aur base form (lemma) nikalta hai taake sentence ka structure samajh aaye.',
  },
  {
    step: '03',
    title: 'Dictionary & Edit-Distance Spell Checking',
    tool: 'PySpellChecker (Levenshtein Distance)',
    type: 'Rule-Based / External Tool',
    english: 'Uses Levenshtein edit distance (edits <= 2) against an English frequency dictionary to flag unknown words and rank candidate corrections.',
    romanUrdu: 'Dictionary aur Levenshtein edit distance use karke galat spellings pakadta hai aur sab se qareebi sahi suggestions deta hai.',
  },
  {
    step: '04',
    title: 'Rule-Based Grammar Checking + Fallback',
    tool: 'LanguageTool (Local/Public API + Offline Fallback)',
    type: 'Rule-Based / External Tool',
    english: 'Checks subject-verb agreement, articles, punctuation, and style using LanguageTool, with automatic fallback to local Python rules if Java or internet fails.',
    romanUrdu: 'LanguageTool ke zariye grammar ki galtiyan dhoondta hai; agar internet ya Java server na chale to local offline rules automatically chal jate hain.',
  },
  {
    step: '05',
    title: 'Genuine Trainable ML Error Classifier',
    tool: 'scikit-learn (TF-IDF + MultinomialNB / LogReg)',
    type: 'Trainable ML Model',
    english: 'Trained separately on a labeled error-type dataset with a real train/test split, computing genuine Precision, Recall, F1-Score, and Confusion Matrix.',
    romanUrdu: 'External tools se alag ek asli Machine Learning model train hota hai jo labeled dataset par Precision, Recall, F1 aur Confusion Matrix calculate karta hai.',
  },
  {
    step: '06',
    title: 'Interactive Web Interface',
    tool: 'Streamlit',
    type: 'Web UI',
    english: 'Provides text input, sample loader, Check/Reset controls, color-coded error highlighting, clickable suggestions, before/after comparison, and statistics.',
    romanUrdu: 'User-friendly Streamlit web app jahan text likh kar check button dabaya jata hai, errors highlight hote hain, aur corrected text samne aata hai.',
  },
];

export const DEPENDENCY_COMPATIBILITY = [
  {
    packageName: 'Python Runtime',
    recommended: '3.10 or 3.11',
    purpose: 'Core language runtime',
    compatibilityNote: 'spaCy and language-tool-python wheels install most reliably on Python 3.10/3.11 (avoid bleeding-edge 3.13 if C-build tools are missing).',
  },
  {
    packageName: 'nltk',
    recommended: '3.9.1',
    purpose: 'Sentence/word tokenization & stopwords',
    compatibilityNote: 'NLTK 3.9+ requires downloading "punkt_tab" (not only legacy "punkt"). Handle both safely in code.',
  },
  {
    packageName: 'spacy + en_core_web_sm',
    recommended: 'spacy==3.7.5',
    purpose: 'POS tagging & lemmatization',
    compatibilityNote: 'Run python -m spacy download en_core_web_sm after pip install. Falls back gracefully if model is missing.',
  },
  {
    packageName: 'pyspellchecker',
    recommended: '0.8.1',
    purpose: 'Levenshtein spelling detection',
    compatibilityNote: 'Pure Python, zero external server or Java requirement. Works 100% offline.',
  },
  {
    packageName: 'language-tool-python',
    recommended: '2.8.1 (or Public REST API)',
    purpose: 'Rule-based grammar checking',
    compatibilityNote: 'Local mode needs Java 17+. Public API mode needs internet (rate-limited). Our architecture wraps both with a deterministic offline fallback.',
  },
  {
    packageName: 'scikit-learn & pandas',
    recommended: 'scikit-learn==1.5.2',
    purpose: 'Genuine ML training & evaluation',
    compatibilityNote: 'Used in Google Colab & src/ml_error_classifier.py for TF-IDF, train_test_split, classification_report, and confusion_matrix.',
  },
  {
    packageName: 'streamlit',
    recommended: '1.39.0',
    purpose: 'Interactive web frontend',
    compatibilityNote: 'Runs cleanly via "streamlit run app.py" in VS Code terminal.',
  },
];

export const PROJECT_LIMITATIONS = [
  'Dictionary-based spell checkers (PySpellChecker) cannot detect real-word errors (e.g., typing "form" instead of "from" or "their" instead of "there") without contextual grammar rules.',
  'LanguageTool public API is rate-limited (~20 requests/minute) and requires internet; local LanguageTool server requires Java 17+ and ~250MB RAM.',
  'The trainable ML classifier uses a compact educational labeled dataset for sentence error categorization—not full neural sequence-to-sequence grammar correction (which requires millions of sentence pairs).',
  'Domain-specific proper nouns, Pakistani/Urdu names, and rare technical acronyms may occasionally be flagged as spelling issues unless added to a custom ignore list.',
];

export const VIVA_QA_LIST: VivaQuestion[] = [
  {
    q: 'What is the difference between PySpellChecker/LanguageTool and your trained ML model?',
    en: 'PySpellChecker (dictionary + Levenshtein edit distance) and LanguageTool (curated linguistic rules) are external rule/lexicon-based systems—they are NOT trained by us. Our trainable ML model (TF-IDF + Multinomial Naive Bayes / Logistic Regression) is genuinely trained on a labeled sentence dataset using a train/test split to classify error types and compute real Precision, Recall, F1, and Confusion Matrix.',
    ru: 'PySpellChecker aur LanguageTool external rule-based / dictionary tools hain jo hum ne train nahi kiye. Hamara trainable ML model alag hai jo labeled dataset par train aur test split karke asli Precision, Recall, F1 aur Confusion Matrix nikalta hai.',
  },
  {
    q: 'How does Levenshtein / Damerau-Levenshtein edit distance work in spell checking?',
    en: 'It counts the minimum number of single-character operations—insertions, deletions, substitutions, and adjacent transpositions—needed to transform a misspelled word into a valid dictionary word. Candidates at distance 1 or 2 are ranked by corpus word frequency.',
    ru: 'Edit distance ginta hai ke ek galat word ko sahi dictionary word banane ke liye kam se kam kitni tabdeeliyan (insert, delete, replace, swap) karni padengi. Distance 1 ya 2 wale words ko frequency ke hisaab se rank kiya jata hai.',
  },
  {
    q: 'Why do we use both NLTK and spaCy in the same project?',
    en: 'NLTK is ideal for transparent educational preprocessing (sentence/word tokenization, stopword filtering) while spaCy provides fast, industrial-grade linguistic annotations (Universal POS tags, lemmatization, morphological features) through a unified Doc pipeline.',
    ru: 'NLTK tokenization aur preprocessing concepts seekhne ke liye behtareen hai, jabke spaCy fast aur accurate POS tagging aur lemmatization deta hai.',
  },
  {
    q: 'What happens if the internet disconnects or LanguageTool Java server fails during demo?',
    en: 'Our grammar module catches connection timeouts, HTTP errors, and missing Java exceptions, then seamlessly activates a deterministic offline Python rule engine (checking articles, subject-verb agreement, repeated words, capitalization, and spacing) while displaying a clear notice to the user.',
    ru: 'Agar internet band ho jaye ya Java server fail ho jaye, to try/except error handling foran local offline grammar rules chala deti hai aur user ko clear message dikhati hai taake app crash na ho.',
  },
  {
    q: 'Why is Accuracy alone not enough to evaluate an NLP classifier?',
    en: 'If a dataset has imbalanced classes (for example, 90% clean sentences), a dummy model predicting "Clean" always gets 90% accuracy but 0% recall on actual errors. Precision, Recall, F1-Score, and the Confusion Matrix expose per-class strengths and mistakes.',
    ru: 'Agar dataset imbalanced ho to sirf Accuracy dhoka de sakti hai. Precision, Recall, F1-Score aur Confusion Matrix batate hain ke model har error category ko kitni sahi tarah pakad raha hai.',
  },
  {
    q: 'What is data leakage and how did you prevent it in your ML pipeline?',
    en: 'Data leakage happens when information from the test set influences training (e.g., fitting TF-IDF vectorizer on the entire dataset before splitting). We prevent it by splitting into Train/Test FIRST and fitting the vectorizer and classifier strictly on X_train.',
    ru: 'Data leakage tab hoti hai jab test data ki information training mein shamil ho jaye. Is se bachne ke liye hum pehle Train/Test split karte hain aur vectorizer + model sirf training data par fit karte hain.',
  },
];

export const REPORT_OUTLINE = [
  { chapter: 'Chapter 1: Introduction', items: ['Problem Statement & Motivation', 'Project Objectives & Scope', 'Honest Distinction: Rule-Based NLP vs. Trainable ML'] },
  { chapter: 'Chapter 2: Literature Review & Tools', items: ['Edit Distance & Peter Norvig Spell Correction', 'Rule-Based Grammar Engines (LanguageTool)', 'NLTK, spaCy, scikit-learn, and Streamlit Comparison'] },
  { chapter: 'Chapter 3: System Architecture & Methodology', items: ['Modular Pipeline Diagram', 'Preprocessing & Linguistic Analysis Workflow', 'Fallback & Error-Handling Design', 'ML Dataset Construction & Feature Extraction'] },
  { chapter: 'Chapter 4: Implementation Details', items: ['Google Colab Experiments & EDA', 'VS Code Modular Python Modules', 'Streamlit UI/UX Design & Highlighting'] },
  { chapter: 'Chapter 5: Testing & Evaluation Results', items: ['Functional Sample Test Cases (Before/After)', 'Unit Tests (pytest)', 'ML Evaluation: Precision, Recall, F1 & Confusion Matrix'] },
  { chapter: 'Chapter 6: Limitations & Future Work', items: ['Real-Word Contextual Error Limitations', 'Rate Limits & Offline Trade-offs', 'Future Transformer-Based GEC (T5/GECToR) Integration'] },
];

export interface StageCodeFile {
  id: string;
  stage: string;
  filename: string;
  language: string;
  summaryEn: string;
  summaryRu: string;
  content: string;
}

export const STAGE_CODE_FILES: StageCodeFile[] = [
  {
    id: 'requirements',
    stage: 'Stage 2',
    filename: 'requirements.txt',
    language: 'text',
    summaryEn: 'Compatible Python package ranges for Streamlit, NLTK, spaCy, PySpellChecker, LanguageTool, scikit-learn, and pytest.',
    summaryRu: 'Tamam zaroori Python libraries aur unke compatible versions taake VS Code aur Colab mein installation error na aaye.',
    content: `# Core Web Interface
streamlit>=1.38.0,<2.0.0

# NLP Preprocessing & Linguistic Analysis
nltk>=3.9.1,<4.0.0
spacy>=3.7.5,<3.9.0

# External Rule-Based & Dictionary Checking Tools
pyspellchecker>=0.8.1,<1.0.0
language-tool-python>=2.8.1,<3.0.0
requests>=2.32.0,<3.0.0

# Genuine Trainable ML Pipeline & Evaluation
scikit-learn>=1.5.0,<2.0.0
pandas>=2.2.0,<3.0.0
numpy>=1.26.4,<3.0.0
matplotlib>=3.9.0,<4.0.0

# Automated Unit Testing
pytest>=8.3.0,<9.0.0
`,
  },
  {
    id: 'src-init',
    stage: 'Stage 2',
    filename: 'src/__init__.py',
    language: 'python',
    summaryEn: 'Marks the src/ folder as a proper Python package so imports like "from src.preprocessor import TextPreprocessor" work cleanly.',
    summaryRu: 'src folder ko Python package banata hai taake app.py aur tests iske andar ke modules easily import kar saken.',
    content: `"""Core NLP modules for the Grammar and Spell Checker BS AI project."""
`,
  },
  {
    id: 'src-preprocessor',
    stage: 'Stage 2',
    filename: 'src/preprocessor.py',
    language: 'python',
    summaryEn: 'Combines NLTK (tokenization, sentence splitting, stopwords) and spaCy (POS tagging, lemmatization) with offline fallbacks and real text statistics.',
    summaryRu: 'NLTK se sentences/tokens aur spaCy se POS tags aur lemmas nikalta hai, plus text statistics aur offline fallback handling shamil hai.',
    content: `"""
Text Preprocessing, Linguistic Analysis, and Statistics Module.

Uses:
- NLTK for sentence segmentation, word tokenization, and stopword lookup
- spaCy (en_core_web_sm) for POS tagging, lemmatization, and dependency roles
Includes graceful fallback handling if NLTK corpora or spaCy models are missing.
"""

from __future__ import annotations

import math
import re
from dataclasses import dataclass, field
from typing import Dict, List, Optional, Tuple

import nltk
from nltk.corpus import stopwords
from nltk.tokenize import sent_tokenize, word_tokenize

try:
    import spacy
except ImportError:  # pragma: no cover
    spacy = None


FALLBACK_STOPWORDS = {
    "a", "an", "and", "are", "as", "at", "be", "but", "by", "for", "from",
    "has", "have", "he", "her", "his", "i", "in", "is", "it", "its", "of",
    "on", "or", "she", "that", "the", "their", "them", "they", "this", "to",
    "was", "we", "were", "with", "you", "your",
}


@dataclass
class TokenInfo:
    """Linguistic metadata for a single token."""

    index: int
    text: str
    lemma: str
    pos: str
    pos_explanation: str
    is_stop: bool
    is_alpha: bool
    start_char: int
    end_char: int


@dataclass
class TextStats:
    """Quantitative text and readability statistics."""

    char_count_with_spaces: int
    char_count_without_spaces: int
    word_count: int
    unique_word_count: int
    sentence_count: int
    avg_words_per_sentence: float
    avg_word_length: float
    lexical_diversity: float
    stopword_count: int
    flesch_reading_ease: float
    estimated_reading_time_sec: int
    pos_distribution: Dict[str, int] = field(default_factory=dict)


@dataclass
class PreprocessingResult:
    """Combined output of preprocessing and linguistic inspection."""

    cleaned_text: str
    sentences: List[str]
    nltk_tokens: List[str]
    tokens: List[TokenInfo]
    stats: TextStats
    spacy_available: bool
    warnings: List[str] = field(default_factory=list)


def ensure_nltk_resources() -> List[str]:
    """Ensure required NLTK data packages exist; return any warning messages."""
    warnings: List[str] = []
    required = [
        ("tokenizers/punkt_tab", "punkt_tab"),
        ("tokenizers/punkt", "punkt"),
        ("corpora/stopwords", "stopwords"),
    ]
    for path, pkg in required:
        try:
            nltk.data.find(path)
        except LookupError:
            try:
                nltk.download(pkg, quiet=True)
            except Exception as exc:
                warnings.append(
                    f"Could not download NLTK '{pkg}' ({exc}). Using local regex fallback."
                )
    return warnings


def count_syllables(word: str) -> int:
    """Estimate syllable count in an English word for Flesch Reading Ease."""
    cleaned = re.sub(r"[^a-z]", "", word.lower())
    if not cleaned:
        return 0
    if len(cleaned) <= 3:
        return 1
    reduced = re.sub(r"(?:[^laeiouy]es|ed|[^laeiouy]e)$", "", cleaned)
    reduced = re.sub(r"^y", "", reduced)
    vowel_groups = re.findall(r"[aeiouy]{1,2}", reduced)
    return max(1, len(vowel_groups))


class TextPreprocessor:
    """Handles NLTK preprocessing, spaCy linguistic tagging, and text metrics."""

    def __init__(self, spacy_model: str = "en_core_web_sm") -> None:
        self.init_warnings: List[str] = ensure_nltk_resources()
        self.stop_words = self._load_stopwords()
        self.nlp, spacy_warn = self._load_spacy(spacy_model)
        if spacy_warn:
            self.init_warnings.append(spacy_warn)

    @staticmethod
    def _load_stopwords() -> set:
        try:
            return set(stopwords.words("english"))
        except LookupError:
            return set(FALLBACK_STOPWORDS)

    @staticmethod
    def _load_spacy(model_name: str) -> Tuple[Optional[object], Optional[str]]:
        if spacy is None:
            return None, "spaCy is not installed. POS tagging will use a basic fallback."
        try:
            return spacy.load(model_name), None
        except OSError:
            return (
                None,
                f"spaCy model '{model_name}' not found. Run: python -m spacy download {model_name}",
            )

    @staticmethod
    def normalize_whitespace(text: str) -> str:
        """Trim outer whitespace while preserving internal text for error indexing."""
        return text.replace("\\r\\n", "\\n").strip()

    def segment_sentences(self, text: str) -> List[str]:
        """Split text into sentences using NLTK with regex fallback."""
        if not text.strip():
            return []
        try:
            return [s.strip() for s in sent_tokenize(text) if s.strip()]
        except LookupError:
            parts = re.split(r"(?<=[.!?])\\s+|\\n+", text.strip())
            return [p.strip() for p in parts if p.strip()]

    def tokenize_words(self, text: str) -> List[str]:
        """Split text into word/punctuation tokens using NLTK with regex fallback."""
        if not text.strip():
            return []
        try:
            return word_tokenize(text)
        except LookupError:
            return re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)?|\\d+(?:\\.\\d+)?|[^\\w\\s]", text)

    def analyze_tokens(self, text: str) -> List[TokenInfo]:
        """Extract POS tags, lemmas, and character spans using spaCy or fallback."""
        if not text.strip():
            return []

        if self.nlp is not None:
            doc = self.nlp(text)
            result: List[TokenInfo] = []
            for idx, tok in enumerate(doc):
                if tok.is_space:
                    continue
                explanation = spacy.explain(tok.pos_) if spacy else tok.pos_
                result.append(
                    TokenInfo(
                        index=idx,
                        text=tok.text,
                        lemma=tok.lemma_,
                        pos=tok.pos_,
                        pos_explanation=explanation or tok.pos_,
                        is_stop=bool(tok.is_stop),
                        is_alpha=bool(tok.is_alpha),
                        start_char=tok.idx,
                        end_char=tok.idx + len(tok.text),
                    )
                )
            return result

        # Fallback token analysis when spaCy model is unavailable
        fallback_tokens: List[TokenInfo] = []
        pattern = re.compile(r"[A-Za-z]+(?:'[A-Za-z]+)?|\\d+(?:\\.\\d+)?|[^\\w\\s]")
        for idx, match in enumerate(pattern.finditer(text)):
            raw = match.group(0)
            is_alpha = bool(re.match(r"^[A-Za-z]+(?:'[A-Za-z]+)?$", raw))
            pos = "WORD" if is_alpha else ("NUM" if raw[0].isdigit() else "PUNCT")
            fallback_tokens.append(
                TokenInfo(
                    index=idx,
                    text=raw,
                    lemma=raw.lower(),
                    pos=pos,
                    pos_explanation="Fallback token (install en_core_web_sm for full POS)",
                    is_stop=raw.lower() in self.stop_words,
                    is_alpha=is_alpha,
                    start_char=match.start(),
                    end_char=match.end(),
                )
            )
        return fallback_tokens

    def compute_stats(
        self, text: str, sentences: List[str], tokens: List[TokenInfo]
    ) -> TextStats:
        """Compute quantitative lexical and readability statistics."""
        word_tokens = [t for t in tokens if t.is_alpha]
        word_count = len(word_tokens)
        unique_words = {t.text.lower() for t in word_tokens}
        sentence_count = len(sentences)
        stopword_count = sum(1 for t in word_tokens if t.text.lower() in self.stop_words)

        avg_words_per_sentence = (
            word_count / sentence_count if sentence_count > 0 else 0.0
        )
        avg_word_length = (
            sum(len(t.text) for t in word_tokens) / word_count
            if word_count > 0
            else 0.0
        )
        lexical_diversity = len(unique_words) / word_count if word_count > 0 else 0.0

        total_syllables = sum(count_syllables(t.text) for t in word_tokens)
        if word_count > 0 and sentence_count > 0:
            raw_flesch = (
                206.835
                - 1.015 * (word_count / sentence_count)
                - 84.6 * (total_syllables / word_count)
            )
            flesch = max(0.0, min(100.0, raw_flesch))
        else:
            flesch = 0.0

        pos_distribution: Dict[str, int] = {}
        for tok in tokens:
            pos_distribution[tok.pos] = pos_distribution.get(tok.pos, 0) + 1

        return TextStats(
            char_count_with_spaces=len(text),
            char_count_without_spaces=len(re.sub(r"\\s+", "", text)),
            word_count=word_count,
            unique_word_count=len(unique_words),
            sentence_count=sentence_count,
            avg_words_per_sentence=round(avg_words_per_sentence, 2),
            avg_word_length=round(avg_word_length, 2),
            lexical_diversity=round(lexical_diversity, 4),
            stopword_count=stopword_count,
            flesch_reading_ease=round(flesch, 2),
            estimated_reading_time_sec=math.ceil((word_count / 200) * 60) if word_count else 0,
            pos_distribution=pos_distribution,
        )

    def process(self, raw_text: str) -> PreprocessingResult:
        """Run full preprocessing and linguistic analysis on input text."""
        cleaned = self.normalize_whitespace(raw_text)
        sentences = self.segment_sentences(cleaned)
        nltk_tokens = self.tokenize_words(cleaned)
        tokens = self.analyze_tokens(cleaned)
        stats = self.compute_stats(cleaned, sentences, tokens)
        return PreprocessingResult(
            cleaned_text=cleaned,
            sentences=sentences,
            nltk_tokens=nltk_tokens,
            tokens=tokens,
            stats=stats,
            spacy_available=self.nlp is not None,
            warnings=list(self.init_warnings),
        )


if __name__ == "__main__":
    sample = (
        "Natural language processing helps computers understand human text. "
        "Students test tokenization and POS tagging in Python."
    )
    processor = TextPreprocessor()
    output = processor.process(sample)

    print("Warnings:", output.warnings or "None")
    print("Sentences:", output.sentences)
    print("Stats:", output.stats)
    print("\\nFirst 8 Tokens (text | lemma | POS):")
    for token in output.tokens[:8]:
        print(f"  {token.text:<14} | {token.lemma:<14} | {token.pos} ({token.pos_explanation})")
`,
  },
  {
    id: 'src-spell-checker',
    stage: 'Stage 3',
    filename: 'src/spell_checker.py',
    language: 'python',
    summaryEn: 'Offline dictionary and Levenshtein edit-distance spelling checker using PySpellChecker with capitalization preservation and custom domain terms.',
    summaryRu: 'PySpellChecker ke zariye offline spelling detection aur ranked edit-distance suggestions deta hai, aur NLP domain words ko galat flag hone se bachata hai.',
    content: `"""
Spelling Detection and Suggestion Module (External Dictionary + Edit-Distance Tool).

Uses PySpellChecker (Peter Norvig / Levenshtein edit-distance <= 2 against an
English frequency dictionary). This is an external lexicon-based tool, NOT a
custom-trained machine learning model.
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Iterable, List, Optional, Set

from spellchecker import SpellChecker


DEFAULT_DOMAIN_WORDS: Set[str] = {
    "nlp", "spacy", "nltk", "streamlit", "pyspellchecker", "languagetool",
    "colab", "vscode", "pytest", "sklearn", "scikit", "tfidf", "lemmatization",
    "lemmatize", "tokenization", "tokenize", "stopwords", "stopword",
    "unigram", "bigram", "trigram", "pos", "api", "json", "csv", "html",
    "urdu", "pakistan", "viva", "dataset", "datasets", "preprocessing",
}


@dataclass
class SpellError:
    """Represents a single misspelled word occurrence with exact character span."""

    word: str
    start: int
    end: int
    best_suggestion: Optional[str]
    suggestions: List[str]
    engine: str = "PySpellChecker (Dictionary + Edit Distance)"


def _match_casing(source: str, replacement: str) -> str:
    """Preserve uppercase or title-case formatting when formatting suggestions."""
    if not source or not replacement:
        return replacement
    if source.isupper() and len(source) > 1:
        return replacement.upper()
    if source[0].isupper():
        return replacement[0].upper() + replacement[1:]
    return replacement


class SpellingEngine:
    """Wrapper around PySpellChecker with domain vocabulary and span tracking."""

    WORD_PATTERN = re.compile(r"\\b[A-Za-z]+(?:'[A-Za-z]+)?\\b")

    def __init__(
        self,
        language: str = "en",
        distance: int = 2,
        custom_words: Optional[Iterable[str]] = None,
    ) -> None:
        self.spell = SpellChecker(language=language, distance=distance)
        domain_vocab = set(DEFAULT_DOMAIN_WORDS)
        if custom_words:
            domain_vocab.update(w.strip().lower() for w in custom_words if w.strip())
        self.spell.word_frequency.load_words(domain_vocab)

    def add_custom_words(self, words: Iterable[str]) -> None:
        """Add user-ignored or domain-specific words to the known lexicon."""
        cleaned = [w.strip().lower() for w in words if w.strip()]
        if cleaned:
            self.spell.word_frequency.load_words(cleaned)

    def check_text(self, text: str, max_suggestions: int = 5) -> List[SpellError]:
        """Scan text and return SpellingError records with exact offsets."""
        if not text or not text.strip():
            return []

        errors: List[SpellError] = []
        for match in self.WORD_PATTERN.finditer(text):
            token = match.group(0)
            lower = token.lower()

            # Skip single letters and short all-caps acronyms (e.g., AI, ML, NLP)
            if len(token) <= 1 or (token.isupper() and len(token) <= 5):
                continue

            # Skip contractions with apostrophes if PySpellChecker splits them awkwardly
            if "'" in lower and lower in self.spell:
                continue

            if self.spell.unknown([lower]):
                best_raw = self.spell.correction(lower)
                raw_candidates = self.spell.candidates(lower) or set()

                # Rank candidates by corpus word frequency (highest probability first)
                ranked = sorted(
                    raw_candidates,
                    key=lambda cand: self.spell.word_frequency.word_usage_frequency(cand),
                    reverse=True,
                )

                ordered_suggestions: List[str] = []
                if best_raw and best_raw.lower() != lower:
                    ordered_suggestions.append(_match_casing(token, best_raw))

                for cand in ranked:
                    formatted = _match_casing(token, cand)
                    if cand.lower() != lower and formatted not in ordered_suggestions:
                        ordered_suggestions.append(formatted)
                    if len(ordered_suggestions) >= max_suggestions:
                        break

                best_formatted = ordered_suggestions[0] if ordered_suggestions else None
                errors.append(
                    SpellError(
                        word=token,
                        start=match.start(),
                        end=match.end(),
                        best_suggestion=best_formatted,
                        suggestions=ordered_suggestions,
                    )
                )

        return errors

    @staticmethod
    def apply_corrections(text: str, errors: List[SpellError]) -> str:
        """Apply top suggestion for every detected spelling error safely right-to-left."""
        corrected = text
        for err in sorted(errors, key=lambda e: e.start, reverse=True):
            if err.best_suggestion:
                corrected = corrected[: err.start] + err.best_suggestion + corrected[err.end :]
        return corrected


if __name__ == "__main__":
    sample = (
        "Artifical inteligence and natural languge procesing help studnts "
        "build useful NLP tools in Streamlit."
    )
    engine = SpellingEngine()
    found = engine.check_text(sample)

    print(f"Found {len(found)} spelling issues:")
    for item in found:
        print(
            f"  '{item.word}' [{item.start}:{item.end}] -> "
            f"best='{item.best_suggestion}', suggestions={item.suggestions}"
        )
    print("\\nSpell-Corrected Preview:")
    print(" ", engine.apply_corrections(sample, found))
`,
  },
  {
    id: 'src-grammar-checker',
    stage: 'Stage 3',
    filename: 'src/grammar_checker.py',
    language: 'python',
    summaryEn: 'Rule-based grammar engine supporting LanguageTool (Public API or Local Java Server) with automatic deterministic offline fallback.',
    summaryRu: 'LanguageTool (Public API ya Local Java server) ke zariye grammar check karta hai aur internet/Java failure par local offline rules automatically chala deta hai.',
    content: `"""
Grammar Checking Module (External Rule-Based Tool + Automatic Offline Fallback).

Architecture:
1. Optional Local LanguageTool Java Server (mode='local', requires Java 17+)
2. LanguageTool Public REST API (mode='public_api' or default in mode='auto')
3. Deterministic Offline Python Fallback Rules (mode='offline' or automatic fallback
   whenever internet, rate limits, or Java server fail).

Note: LanguageTool and offline rules are RULE-BASED systems, NOT custom-trained ML.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import List, Optional, Tuple

import requests

try:
    import language_tool_python
except ImportError:  # pragma: no cover
    language_tool_python = None


PUBLIC_LT_API_URL = "https://api.languagetool.org/v2/check"


@dataclass
class GrammarError:
    """Represents a single grammar, punctuation, or style issue."""

    category: str  # 'grammar' | 'punctuation' | 'spelling' | 'style'
    rule_id: str
    short_message: str
    message: str
    start: int
    end: int
    original_text: str
    suggestions: List[str] = field(default_factory=list)
    engine: str = "LanguageTool"


@dataclass
class GrammarCheckReport:
    """Full output of a grammar checking pass with transparent backend metadata."""

    original_text: str
    errors: List[GrammarError]
    corrected_text: str
    active_backend: str
    fallback_used: bool = False
    notice: Optional[str] = None


def _match_case(source: str, target: str) -> str:
    if not source or not target:
        return target
    if source[0].isupper():
        return target[0].upper() + target[1:]
    return target


def _map_lt_category(category_id: str, issue_type: str) -> str:
    cat = (category_id or "").upper()
    itype = (issue_type or "").lower()
    if "TYPOS" in cat or itype == "misspelling":
        return "spelling"
    if any(k in cat for k in ("PUNCTUATION", "CASING", "TYPOGRAPHY")):
        return "punctuation"
    if "STYLE" in cat or "REDUNDANCY" in cat:
        return "style"
    return "grammar"


def _deduplicate_errors(errors: List[GrammarError]) -> List[GrammarError]:
    """Remove overlapping spans cleanly, keeping earlier / longer matches."""
    sorted_errs = sorted(errors, key=lambda e: (e.start, -(e.end - e.start)))
    merged: List[GrammarError] = []
    for err in sorted_errs:
        overlaps = any(not (err.end <= ex.start or err.start >= ex.end) for ex in merged)
        if not overlaps:
            merged.append(err)
    return merged


def apply_grammar_corrections(text: str, errors: List[GrammarError]) -> str:
    """Apply top suggestion for each non-overlapping error right-to-left."""
    corrected = text
    last_start = len(text) + 1
    for err in sorted(errors, key=lambda e: e.start, reverse=True):
        if err.suggestions and err.end <= last_start:
            corrected = corrected[: err.start] + err.suggestions[0] + corrected[err.end :]
            last_start = err.start
    return corrected


class OfflineGrammarFallback:
    """Deterministic Python grammar & punctuation rules used when offline."""

    CONTRACTION_MAP = {
        "dont": "don't",
        "doesnt": "doesn't",
        "didnt": "didn't",
        "cant": "can't",
        "couldnt": "couldn't",
        "wont": "won't",
        "wouldnt": "wouldn't",
        "shouldnt": "shouldn't",
        "isnt": "isn't",
        "arent": "aren't",
        "wasnt": "wasn't",
        "werent": "weren't",
        "havent": "haven't",
        "hasnt": "hasn't",
        "hadnt": "hadn't",
        "alot": "a lot",
    }

    VOWEL_SOUND_AN = {"hour", "hours", "honest", "honor", "honour", "heir"}
    CONSONANT_SOUND_A = {
        "university", "universities", "user", "users", "unit", "units",
        "useful", "unique", "uniform", "european", "one", "usage",
    }

    def check(self, text: str) -> List[GrammarError]:
        errors: List[GrammarError] = []
        engine_name = "Offline Deterministic Grammar Rules"

        # 1. Standalone lowercase pronoun 'i'
        for m in re.finditer(r"(?<![A-Za-z])i(?![A-Za-z])", text):
            errors.append(
                GrammarError(
                    category="punctuation",
                    rule_id="OFFLINE_UPPERCASE_I",
                    short_message="Capitalize pronoun 'I'",
                    message="The English pronoun 'I' must always be capitalized.",
                    start=m.start(),
                    end=m.end(),
                    original_text=m.group(0),
                    suggestions=["I"],
                    engine=engine_name,
                )
            )

        # 2. Missing apostrophes and fused colloquialisms ('dont', 'alot')
        for m in re.finditer(r"\\b([A-Za-z]+)\\b", text):
            raw = m.group(1)
            lower = raw.lower()
            if lower in self.CONTRACTION_MAP:
                fixed = _match_case(raw, self.CONTRACTION_MAP[lower])
                errors.append(
                    GrammarError(
                        category="grammar",
                        rule_id="OFFLINE_CONTRACTION",
                        short_message="Missing apostrophe or spacing",
                        message=f"'{raw}' should be written as '{fixed}'.",
                        start=m.start(),
                        end=m.end(),
                        original_text=raw,
                        suggestions=[fixed],
                        engine=engine_name,
                    )
                )

        # 3. Repeated consecutive words (e.g., 'the the')
        for m in re.finditer(r"\\b([A-Za-z]+)\\s+\\1\\b", text, flags=re.IGNORECASE):
            errors.append(
                GrammarError(
                    category="grammar",
                    rule_id="OFFLINE_REPEATED_WORD",
                    short_message="Repeated word",
                    message=f"The word '{m.group(1)}' is repeated consecutively.",
                    start=m.start(),
                    end=m.end(),
                    original_text=m.group(0),
                    suggestions=[m.group(1)],
                    engine=engine_name,
                )
            )

        # 4. Article agreement: 'a' vs 'an'
        for m in re.finditer(r"\\b(a|an)\\s+([A-Za-z]+)\\b", text, flags=re.IGNORECASE):
            article = m.group(1)
            nxt = m.group(2).lower()
            needs_an = nxt in self.VOWEL_SOUND_AN or (
                nxt[0] in "aeiou" and nxt not in self.CONSONANT_SOUND_A
            )
            if article.lower() == "a" and needs_an:
                fixed = _match_case(article, "an")
                errors.append(
                    GrammarError(
                        category="grammar",
                        rule_id="OFFLINE_A_VS_AN",
                        short_message="Use 'an' before vowel sound",
                        message=f"Use '{fixed}' instead of '{article}' before '{m.group(2)}'.",
                        start=m.start(1),
                        end=m.end(1),
                        original_text=article,
                        suggestions=[fixed],
                        engine=engine_name,
                    )
                )
            elif article.lower() == "an" and not needs_an:
                fixed = _match_case(article, "a")
                errors.append(
                    GrammarError(
                        category="grammar",
                        rule_id="OFFLINE_A_VS_AN",
                        short_message="Use 'a' before consonant sound",
                        message=f"Use '{fixed}' instead of '{article}' before '{m.group(2)}'.",
                        start=m.start(1),
                        end=m.end(1),
                        original_text=article,
                        suggestions=[fixed],
                        engine=engine_name,
                    )
                )

        # 5. Subject-verb agreement & modal + 'of' patterns
        irregular_3sg = {"go": "goes", "do": "does", "have": "has"}
        plural_aux = {"is": "are", "was": "were", "has": "have", "does": "do"}

        patterns: List[Tuple[str, str, str, str, object]] = [
            (
                r"\\b(he|she|it)\\s+(go|do|have|make|take|write|read|use|work|allow)\\b",
                "OFFLINE_SV_3SG",
                "Subject-verb agreement",
                "Third-person singular subject requires the -s/-es verb form.",
                lambda m: f"{m.group(1)} {irregular_3sg.get(m.group(2).lower(), m.group(2).lower() + 's')}",
            ),
            (
                r"\\b(they|we|you)\\s+(is|was|has|does)\\b",
                "OFFLINE_SV_PLURAL",
                "Subject-verb agreement",
                "Plural or second-person pronoun requires a plural auxiliary verb.",
                lambda m: f"{m.group(1)} {plural_aux[m.group(2).lower()]}",
            ),
            (
                r"\\b(he|she|it)\\s+(are|were)\\b",
                "OFFLINE_SV_SINGULAR_AUX",
                "Subject-verb agreement",
                "Singular subject requires a singular auxiliary verb.",
                lambda m: f"{m.group(1)} {'is' if m.group(2).lower() == 'are' else 'was'}",
            ),
            (
                r"\\b(should|could|would|must|might)\\s+of\\b",
                "OFFLINE_MODAL_OF",
                "Use 'have' after modal",
                "Use 'have' instead of 'of' after modal verbs.",
                lambda m: f"{m.group(1)} have",
            ),
        ]

        for regex, rule_id, short_msg, msg, repl_fn in patterns:
            for m in re.finditer(regex, text, flags=re.IGNORECASE):
                errors.append(
                    GrammarError(
                        category="grammar",
                        rule_id=rule_id,
                        short_message=short_msg,
                        message=msg,
                        start=m.start(),
                        end=m.end(),
                        original_text=m.group(0),
                        suggestions=[repl_fn(m)],
                        engine=engine_name,
                    )
                )

        # 6. Sentence-start capitalization
        for m in re.finditer(r"(?:^|[.!?]\\s+)([a-z][A-Za-z]*)", text):
            word = m.group(1)
            if word == "i":
                continue
            errors.append(
                GrammarError(
                    category="punctuation",
                    rule_id="OFFLINE_SENTENCE_CAP",
                    short_message="Capitalize sentence start",
                    message="Sentences should begin with an uppercase letter.",
                    start=m.start(1),
                    end=m.end(1),
                    original_text=word,
                    suggestions=[word[0].upper() + word[1:]],
                    engine=engine_name,
                )
            )

        # 7. Double/extra spaces
        for m in re.finditer(r" {2,}", text):
            errors.append(
                GrammarError(
                    category="punctuation",
                    rule_id="OFFLINE_EXTRA_SPACE",
                    short_message="Extra whitespace",
                    message="Multiple consecutive spaces detected.",
                    start=m.start(),
                    end=m.end(),
                    original_text=m.group(0),
                    suggestions=[" "],
                    engine=engine_name,
                )
            )

        return _deduplicate_errors(errors)


class GrammarEngine:
    """
    Unified grammar checker with 3 modes:
    - 'auto': Try LanguageTool Public API, then fall back to offline rules
    - 'local': Try local Java LanguageTool server, then Public API, then offline rules
    - 'offline': Deterministic local Python rules only (works with zero internet/Java)
    """

    def __init__(self, language: str = "en-US", timeout_sec: float = 6.0) -> None:
        self.language = language
        self.timeout_sec = timeout_sec
        self.offline_engine = OfflineGrammarFallback()
        self._local_tool = None

    def _check_public_api(self, text: str, max_suggestions: int = 5) -> List[GrammarError]:
        response = requests.post(
            PUBLIC_LT_API_URL,
            data={"text": text, "language": self.language},
            timeout=self.timeout_sec,
        )
        if response.status_code == 429:
            raise RuntimeError("LanguageTool Public API rate limit reached (HTTP 429).")
        response.raise_for_status()
        payload = response.json()

        errors: List[GrammarError] = []
        for match in payload.get("matches", []):
            offset = int(match.get("offset", 0))
            length = int(match.get("length", 0))
            rule = match.get("rule", {})
            cat_id = rule.get("category", {}).get("id", "")
            issue_type = rule.get("issueType", "")
            replacements = [
                r["value"] for r in match.get("replacements", [])[:max_suggestions] if "value" in r
            ]
            errors.append(
                GrammarError(
                    category=_map_lt_category(cat_id, issue_type),
                    rule_id=rule.get("id", "LT_RULE"),
                    short_message=match.get("shortMessage") or rule.get("category", {}).get("name", "Grammar"),
                    message=match.get("message", "Grammar issue detected."),
                    start=offset,
                    end=offset + length,
                    original_text=text[offset : offset + length],
                    suggestions=replacements,
                    engine="LanguageTool Public API",
                )
            )
        return _deduplicate_errors(errors)

    def _check_local_java(self, text: str, max_suggestions: int = 5) -> List[GrammarError]:
        if language_tool_python is None:
            raise RuntimeError("language-tool-python is not installed.")
        if self._local_tool is None:
            self._local_tool = language_tool_python.LanguageTool(self.language)

        matches = self._local_tool.check(text)
        errors: List[GrammarError] = []
        for m in matches:
            offset = int(m.offset)
            length = int(m.errorLength)
            errors.append(
                GrammarError(
                    category=_map_lt_category(getattr(m, "category", ""), getattr(m, "ruleIssueType", "")),
                    rule_id=getattr(m, "ruleId", "LT_LOCAL"),
                    short_message=getattr(m, "category", "Grammar"),
                    message=getattr(m, "message", "Grammar issue detected."),
                    start=offset,
                    end=offset + length,
                    original_text=text[offset : offset + length],
                    suggestions=list(m.replacements[:max_suggestions]),
                    engine="LanguageTool Local Server",
                )
            )
        return _deduplicate_errors(errors)

    def check_text(
        self, text: str, mode: str = "auto", max_suggestions: int = 5
    ) -> GrammarCheckReport:
        """Check grammar using the selected mode with safe automatic fallback."""
        if not text or not text.strip():
            return GrammarCheckReport(
                original_text=text,
                errors=[],
                corrected_text=text,
                active_backend="None (Empty Input)",
            )

        if mode == "offline":
            errs = self.offline_engine.check(text)
            return GrammarCheckReport(
                original_text=text,
                errors=errs,
                corrected_text=apply_grammar_corrections(text, errs),
                active_backend="Offline Deterministic Grammar Rules",
                fallback_used=False,
            )

        if mode == "local":
            try:
                errs = self._check_local_java(text, max_suggestions=max_suggestions)
                return GrammarCheckReport(
                    original_text=text,
                    errors=errs,
                    corrected_text=apply_grammar_corrections(text, errs),
                    active_backend="LanguageTool Local Java Server",
                )
            except Exception as local_exc:
                # Fall through to Public API, then Offline rules
                try:
                    errs = self._check_public_api(text, max_suggestions=max_suggestions)
                    return GrammarCheckReport(
                        original_text=text,
                        errors=errs,
                        corrected_text=apply_grammar_corrections(text, errs),
                        active_backend="LanguageTool Public API",
                        fallback_used=True,
                        notice=f"Local LanguageTool Java server unavailable ({local_exc}). Switched to LanguageTool Public API.",
                    )
                except Exception as api_exc:
                    errs = self.offline_engine.check(text)
                    return GrammarCheckReport(
                        original_text=text,
                        errors=errs,
                        corrected_text=apply_grammar_corrections(text, errs),
                        active_backend="Offline Deterministic Grammar Rules",
                        fallback_used=True,
                        notice=f"Local server ({local_exc}) and Public API ({api_exc}) unavailable. Using offline fallback rules.",
                    )

        # Default 'auto' / 'public_api': try LanguageTool Public API, fall back to offline rules
        try:
            errs = self._check_public_api(text, max_suggestions=max_suggestions)
            return GrammarCheckReport(
                original_text=text,
                errors=errs,
                corrected_text=apply_grammar_corrections(text, errs),
                active_backend="LanguageTool Public API",
            )
        except Exception as api_exc:
            errs = self.offline_engine.check(text)
            return GrammarCheckReport(
                original_text=text,
                errors=errs,
                corrected_text=apply_grammar_corrections(text, errs),
                active_backend="Offline Deterministic Grammar Rules",
                fallback_used=True,
                notice=f"LanguageTool Public API unreachable ({api_exc}). Automatically switched to offline grammar rules.",
            )

    def close(self) -> None:
        """Cleanly shut down local LanguageTool Java process if started."""
        if self._local_tool is not None:
            try:
                self._local_tool.close()
            except Exception:
                pass
            self._local_tool = None


if __name__ == "__main__":
    sample = (
        "i think he go to the university with an book. "
        "They is working on the the assignment and should of checked it."
    )
    checker = GrammarEngine()

    print("--- Testing Offline Fallback Mode ---")
    offline_report = checker.check_text(sample, mode="offline")
    print("Backend:", offline_report.active_backend)
    for err in offline_report.errors:
        print(f"  [{err.category}] '{err.original_text}' -> {err.suggestions} ({err.short_message})")
    print("Corrected:", offline_report.corrected_text)

    print("\\n--- Testing Auto Mode (LanguageTool Public API -> Offline Fallback) ---")
    auto_report = checker.check_text(sample, mode="auto")
    print("Backend:", auto_report.active_backend, "| Fallback used:", auto_report.fallback_used)
    if auto_report.notice:
        print("Notice:", auto_report.notice)
    print("Issues detected:", len(auto_report.errors))
`,
  },
  {
    id: 'src-highlighter',
    stage: 'Stage 4',
    filename: 'src/highlighter.py',
    language: 'python',
    summaryEn: 'Merges spelling and grammar issues without overlapping spans, renders safe HTML error highlights, and generates word-level before/after diffs.',
    summaryRu: 'Spelling aur grammar errors ko merge karta hai, safe HTML highlighting banata hai (red/amber/blue), aur before/after word-level diff dikhata hai.',
    content: `"""
Issue Merging, Safe HTML Error Highlighting, and Before/After Diff Module.

Combines SpellError and GrammarError records into unified non-overlapping spans,
safely escapes all user text using html.escape(), and builds visual diff markup
for the Streamlit interface.
"""

from __future__ import annotations

import difflib
import html
import re
from dataclasses import dataclass, field
from typing import List, Sequence

from src.grammar_checker import GrammarError
from src.spell_checker import SpellError


CATEGORY_STYLES = {
    "spelling": {
        "label": "Spelling",
        "bg": "#FEF2F2",
        "color": "#991B1B",
        "underline": "#DC2626",
    },
    "grammar": {
        "label": "Grammar",
        "bg": "#FFFBEB",
        "color": "#92400E",
        "underline": "#D97706",
    },
    "punctuation": {
        "label": "Punctuation",
        "bg": "#F0F9FF",
        "color": "#075985",
        "underline": "#0284C7",
    },
    "style": {
        "label": "Style",
        "bg": "#F5F3FF",
        "color": "#5B21B6",
        "underline": "#7C3AED",
    },
}


@dataclass
class UnifiedIssue:
    """Normalized issue representation combining spelling and grammar engines."""

    issue_id: str
    category: str  # 'spelling' | 'grammar' | 'punctuation' | 'style'
    short_label: str
    message: str
    start: int
    end: int
    original_text: str
    suggestions: List[str] = field(default_factory=list)
    engine: str = ""
    rule_id: str = ""


def merge_issues(
    spell_errors: Sequence[SpellError],
    grammar_errors: Sequence[GrammarError],
) -> List[UnifiedIssue]:
    """
    Combine spelling and grammar issues into a sorted, non-overlapping list.
    Grammar engine matches take priority on overlapping multi-word spans, while
    PySpellChecker suggestions are merged when both flag the same misspelled word.
    """
    raw: List[UnifiedIssue] = []

    for idx, g in enumerate(grammar_errors, start=1):
        raw.append(
            UnifiedIssue(
                issue_id=f"g-{idx}",
                category=g.category if g.category in CATEGORY_STYLES else "grammar",
                short_label=g.short_message,
                message=g.message,
                start=g.start,
                end=g.end,
                original_text=g.original_text,
                suggestions=list(g.suggestions),
                engine=g.engine,
                rule_id=g.rule_id,
            )
        )

    for idx, s in enumerate(spell_errors, start=1):
        raw.append(
            UnifiedIssue(
                issue_id=f"s-{idx}",
                category="spelling",
                short_label="Possible spelling error",
                message=f"'{s.word}' was not found in the English frequency dictionary.",
                start=s.start,
                end=s.end,
                original_text=s.word,
                suggestions=list(s.suggestions),
                engine=s.engine,
                rule_id="PYSPELLCHECKER_UNKNOWN",
            )
        )

    # Sort by start offset; prefer grammar/LanguageTool or wider spans first
    raw.sort(
        key=lambda item: (
            item.start,
            0 if item.engine.startswith("LanguageTool") else 1,
            -(item.end - item.start),
        )
    )

    merged: List[UnifiedIssue] = []
    for candidate in raw:
        overlapping = [
            ex for ex in merged if not (candidate.end <= ex.start or candidate.start >= ex.end)
        ]
        if not overlapping:
            merged.append(candidate)
        else:
            # If both engines flagged the exact same span, merge unique suggestions
            primary = overlapping[0]
            if primary.start == candidate.start and primary.end == candidate.end:
                for sugg in candidate.suggestions:
                    if sugg not in primary.suggestions and len(primary.suggestions) < 5:
                        primary.suggestions.append(sugg)

    return merged


def apply_all_corrections(text: str, issues: Sequence[UnifiedIssue]) -> str:
    """Apply top suggestion for every actionable issue safely from right to left."""
    corrected = text
    last_start = len(text) + 1
    for issue in sorted(issues, key=lambda i: i.start, reverse=True):
        if issue.suggestions and issue.end <= last_start:
            corrected = corrected[: issue.start] + issue.suggestions[0] + corrected[issue.end :]
            last_start = issue.start
    return corrected


def apply_single_correction(text: str, issue: UnifiedIssue, replacement: str) -> str:
    """Replace a single issue span with the user's selected suggestion."""
    return text[: issue.start] + replacement + text[issue.end :]


def build_highlighted_html(text: str, issues: Sequence[UnifiedIssue]) -> str:
    """Render safe, color-coded underlined HTML for display in Streamlit."""
    if not text:
        return ""

    parts: List[str] = []
    cursor = 0
    for issue in sorted(issues, key=lambda i: i.start):
        if issue.start < cursor:
            continue
        if issue.start > cursor:
            parts.append(html.escape(text[cursor : issue.start]))

        style = CATEGORY_STYLES.get(issue.category, CATEGORY_STYLES["grammar"])
        snippet = html.escape(text[issue.start : issue.end]) or "&nbsp;"
        tooltip = html.escape(f"[{style['label']}] {issue.short_label}: {issue.message}")
        parts.append(
            f'<span title="{tooltip}" style="'
            f"background:{style['bg']};color:{style['color']};"
            f"text-decoration:underline wavy {style['underline']} 2px;"
            f'text-underline-offset:4px;padding:1px 3px;border-radius:3px;cursor:help;">'
            f"{snippet}</span>"
        )
        cursor = issue.end

    if cursor < len(text):
        parts.append(html.escape(text[cursor:]))

    body = "".join(parts).replace("\\n", "<br>")
    return (
        '<div style="font-size:16px;line-height:1.9;padding:16px;'
        'background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;color:#0F172A;">'
        f"{body}</div>"
    )


def build_diff_html(before_text: str, after_text: str) -> str:
    """Build a safe word-level before/after visual diff using difflib."""
    tokens_a = re.findall(r"\\S+|\\s+", before_text)
    tokens_b = re.findall(r"\\S+|\\s+", after_text)
    matcher = difflib.SequenceMatcher(None, tokens_a, tokens_b)

    chunks: List[str] = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            chunks.append(html.escape("".join(tokens_a[i1:i2])))
        elif tag == "delete":
            removed = html.escape("".join(tokens_a[i1:i2]))
            chunks.append(
                '<del style="background:#FEE2E2;color:#991B1B;padding:1px 4px;'
                f'border-radius:3px;">{removed}</del>'
            )
        elif tag == "insert":
            added = html.escape("".join(tokens_b[j1:j2]))
            chunks.append(
                '<ins style="background:#DCFCE7;color:#166534;text-decoration:none;'
                f'font-weight:600;padding:1px 4px;border-radius:3px;">{added}</ins>'
            )
        elif tag == "replace":
            removed = html.escape("".join(tokens_a[i1:i2]))
            added = html.escape("".join(tokens_b[j1:j2]))
            chunks.append(
                '<del style="background:#FEE2E2;color:#991B1B;padding:1px 4px;'
                f'border-radius:3px;margin-right:2px;">{removed}</del>'
                '<ins style="background:#DCFCE7;color:#166534;text-decoration:none;'
                f'font-weight:600;padding:1px 4px;border-radius:3px;">{added}</ins>'
            )

    rendered = "".join(chunks).replace("\\n", "<br>")
    return (
        '<div style="font-size:15px;line-height:1.85;padding:16px;'
        'background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;color:#0F172A;">'
        f"{rendered}</div>"
    )
`,
  },
  {
    id: 'data-csv',
    stage: 'Stage 4',
    filename: 'data/error_classification_dataset.csv',
    language: 'csv',
    summaryEn: 'Balanced 80-sentence labeled CSV corpus (20 Clean, 20 Spelling Error, 20 Grammar Error, 20 Punctuation & Case) for genuine supervised ML training.',
    summaryRu: '80 labeled sentences ka balanced dataset (har category ke 20 sentences) jis par asli scikit-learn ML model train aur evaluate hoga.',
    content: `text,label
"Natural language processing helps computers analyze human language.",Clean
"The student completed the machine learning assignment on time.",Clean
"Tokenization splits raw text into individual words and symbols.",Clean
"She writes clean Python scripts for data preprocessing.",Clean
"They are evaluating the classifier on an unseen test split.",Clean
"A confusion matrix summarizes true positives and misclassifications.",Clean
"He goes to the university library every morning.",Clean
"Accurate spelling correction improves overall document clarity.",Clean
"We trained a simple probabilistic model using labeled sentences.",Clean
"The research paper explains every limitation honestly.",Clean
"Streamlit builds interactive web interfaces directly in Python.",Clean
"An algorithm requires structured features before training begins.",Clean
"Good software engineering relies on modular functions and unit tests.",Clean
"The professor reviewed the architecture diagram during the seminar.",Clean
"Part of speech tagging labels nouns, verbs, and adjectives accurately.",Clean
"Precision measures how many predicted errors were genuinely wrong.",Clean
"Recall measures how many real errors the model successfully caught.",Clean
"Students test their experiments inside Google Colab notebooks.",Clean
"It is important to separate training data from testing data.",Clean
"The fallback mechanism keeps the application running without internet.",Clean
"Artifical inteligence is changing modern software development.",Spelling Error
"The studnt submitted the finl project report yesterday.",Spelling Error
"Speling errors make academic essays much harder to read.",Spelling Error
"We used a dictonary to detect misspelled words quickly.",Spelling Error
"Natural languge procesing requires careful text normalization.",Spelling Error
"The algorthm computes edit distnce between candidate words.",Spelling Error
"She checked the documnt for typos before submission.",Spelling Error
"The universty campus hosted an anual computing workshop.",Spelling Error
"This modul handles tokenizaton and stopword removal.",Spelling Error
"Please verify the dependncy versions inside the reqirements file.",Spelling Error
"The clasifier achieved balanced perfrmance on the holdout set.",Spelling Error
"He could not understnd the eror message in the terminal.",Spelling Error
"Our dataset contans eighty labeled sentnces for evaluation.",Spelling Error
"Streamlit renders a responsve intrface inside the browser.",Spelling Error
"The supervisr asked detailed questons during the defense.",Spelling Error
"Clean code improvess readability and simplfies debugging.",Spelling Error
"The system displays helpful sugestions next to each mistke.",Spelling Error
"Linguistic anlysis identifies nouns, verbs, and determinrs.",Spelling Error
"The student wrote a comprehensve sumary of the findings.",Spelling Error
"We compard rule engines against trainable statistcal models.",Spelling Error
"He go to the computer lab every afternoon.",Grammar Error
"She have a new laptop for her research work.",Grammar Error
"They is testing the grammar rules on sample paragraphs.",Grammar Error
"It are important to verify the dataset before training.",Grammar Error
"We uses Python and Streamlit for the web interface.",Grammar Error
"He read an book about computational linguistics.",Grammar Error
"She ate a apple before attending the morning lecture.",Grammar Error
"You should of saved the notebook before closing it.",Grammar Error
"The model checked the the output tokens twice.",Grammar Error
"They was planning to run the evaluation script tonight.",Grammar Error
"She do not want to ignore edge cases in testing.",Grammar Error
"He dont like skipping setup steps for beginners.",Grammar Error
"We has completed all unit tests for the pipeline.",Grammar Error
"It were very helpful to compare before and after text.",Grammar Error
"The student practiced alot before the final viva.",Grammar Error
"She write clear documentation for every Python module.",Grammar Error
"Natural language processing allow machines to parse text.",Grammar Error
"They makes careful notes during each laboratory session.",Grammar Error
"He bought a orange notebook for his algorithms class.",Grammar Error
"She cant connect to the remote server without internet.",Grammar Error
"natural language processing is a core branch of artificial intelligence",Punctuation & Case
"i tested the spell checker on three sample essays today",Punctuation & Case
"the student opened the notebook and ran every cell",Punctuation & Case
"i think this architecture keeps the code clean and modular",Punctuation & Case
"precision and recall are computed directly on the test set",Punctuation & Case
"the output table shows  extra spaces between two words",Punctuation & Case
"every sentence should begin with a capital letter and end properly",Punctuation & Case
"i built the web app locally using python and streamlit",Punctuation & Case
"data preprocessing removes noise before  feature extraction",Punctuation & Case
"the confusion matrix displays counts for every error category",Punctuation & Case
"i checked the requirements file to confirm package compatibility",Punctuation & Case
"rule based systems differ from supervised machine learning models",Punctuation & Case
"please review the limitations section  before the presentation",Punctuation & Case
"i saved the trained classifier results for the project report",Punctuation & Case
"the parser splits input documents into sentences and tokens",Punctuation & Case
"this paragraph has  double spaces and no final period",Punctuation & Case
"i compared local grammar rules with the online api response",Punctuation & Case
"modular python files make unit testing straightforward",Punctuation & Case
"good academic projects report honest metrics on unseen data",Punctuation & Case
"i wrote clear setup instructions for beginners in the readme",Punctuation & Case
`,
  },
  {
    id: 'src-ml-classifier',
    stage: 'Stage 4',
    filename: 'src/ml_error_classifier.py',
    language: 'python',
    summaryEn: 'Genuine scikit-learn supervised ML pipeline (TF-IDF + linguistic surface features + MultinomialNB / LogisticRegression) with stratified split, precision, recall, F1, and confusion matrix.',
    summaryRu: 'Asli scikit-learn ML training aur evaluation pipeline jo stratified train/test split ke baad Precision, Recall, F1-Score aur Confusion Matrix calculate karta hai.',
    content: `"""
Genuine Trainable Machine Learning Pipeline: Sentence Error-Type Classifier.

IMPORTANT ACADEMIC DISTINCTION:
- PySpellChecker and LanguageTool are EXTERNAL rule/dictionary tools.
- This module implements a GENUINE trainable supervised ML model using
  scikit-learn on a real labeled CSV dataset (data/error_classification_dataset.csv).
- Zero data leakage: train_test_split() happens BEFORE fitting TF-IDF or the model.
- Evaluation reports genuine Accuracy, Precision, Recall, F1-Score, and Confusion Matrix.
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np
import pandas as pd
from scipy import sparse
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    precision_recall_fscore_support,
)
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import FeatureUnion, Pipeline

from src.spell_checker import SpellingEngine


DEFAULT_DATASET_PATH = (
    Path(__file__).resolve().parent.parent / "data" / "error_classification_dataset.csv"
)


class LinguisticSurfaceFeatures(BaseEstimator, TransformerMixin):
    """
    Extracts non-negative linguistic surface features compatible with MultinomialNB
    and LogisticRegression:
    - unknown_word_count (from PySpellChecker lexicon)
    - starts_lowercase, has_lowercase_i, missing_end_punct, has_double_space
    - agreement_cue, article_cue, repeated_word_cue, colloquial_cue
    """

    def __init__(self) -> None:
        self._spell = SpellingEngine()

    def fit(self, X, y=None):  # noqa: N803
        return self

    def _featurize(self, sentence: str) -> List[float]:
        text = str(sentence).strip()
        spell_errors = self._spell.check_text(text, max_suggestions=1)
        # Exclude missing-apostrophe contractions from spelling count so grammar cues separate cleanly
        contractions = {"dont", "doesnt", "cant", "wont", "alot"}
        oov_count = sum(1 for e in spell_errors if e.word.lower() not in contractions)

        starts_lower = 1.0 if re.match(r"^[a-z]", text) else 0.0
        has_lower_i = 1.0 if re.search(r"(?<![A-Za-z])i(?![A-Za-z])", text) else 0.0
        missing_end_punct = 1.0 if (len(text) > 0 and not re.search(r"[.!?]$", text)) else 0.0
        double_space = 1.0 if "  " in text else 0.0

        agreement_cue = 1.0 if re.search(
            r"\\b(he|she|it)\\s+(go|do|have|make|take|write|read|use|work|allow|are|were)\\b|"
            r"\\b(they|we|you)\\s+(is|was|has|does|uses|makes)\\b|"
            r"\\b(processing|learning|analysis|system|model)\\s+(allow|improve|require)\\b",
            text,
            flags=re.IGNORECASE,
        ) else 0.0

        article_cue = 1.0 if re.search(
            r"\\ba\\s+[aeiou][a-z]+|\\ban\\s+[bcdfghjklmnpqrstvwxyz][a-z]+",
            text,
            flags=re.IGNORECASE,
        ) else 0.0

        repeated_word = 1.0 if re.search(r"\\b([a-z]+)\\s+\\1\\b", text, flags=re.IGNORECASE) else 0.0
        colloquial_cue = 1.0 if re.search(
            r"\\b(should|could|would)\\s+of\\b|\\b(dont|doesnt|cant|wont|alot)\\b",
            text,
            flags=re.IGNORECASE,
        ) else 0.0

        return [
            float(min(oov_count, 5)),
            starts_lower,
            has_lower_i,
            missing_end_punct,
            double_space,
            agreement_cue,
            article_cue,
            repeated_word,
            colloquial_cue,
        ]

    def transform(self, X):  # noqa: N803
        matrix = np.array([self._featurize(s) for s in X], dtype=float)
        return sparse.csr_matrix(matrix)


@dataclass
class EvaluationReport:
    """Genuine holdout evaluation outputs computed on the unseen test split."""

    model_name: str
    train_size: int
    test_size: int
    labels: List[str]
    accuracy: float
    macro_precision: float
    macro_recall: float
    macro_f1: float
    confusion_matrix: List[List[int]]
    report_text: str
    report_dict: Dict[str, dict]
    pipeline: Pipeline

    def predict_sentence(self, sentence: str) -> Tuple[str, Dict[str, float]]:
        """Predict error category and class probabilities for a new sentence."""
        probs = self.pipeline.predict_proba([sentence])[0]
        classes = list(self.pipeline.classes_)
        prob_map = {cls: float(prob) for cls, prob in zip(classes, probs)}
        best_label = max(prob_map, key=prob_map.get)
        return best_label, prob_map


def build_pipeline(model_type: str = "naive_bayes", alpha: float = 1.0) -> Pipeline:
    """Create a scikit-learn Pipeline combining TF-IDF + linguistic surface features."""
    features = FeatureUnion(
        transformer_list=[
            ("word_tfidf", TfidfVectorizer(lowercase=True, ngram_range=(1, 2), max_features=1200)),
            ("char_tfidf", TfidfVectorizer(analyzer="char_wb", ngram_range=(3, 4), max_features=1500)),
            ("surface", LinguisticSurfaceFeatures()),
        ]
    )

    if model_type == "logistic_regression":
        clf = LogisticRegression(max_iter=1000, C=2.0, random_state=42)
    else:
        clf = MultinomialNB(alpha=alpha)

    return Pipeline([("features", features), ("classifier", clf)])


def train_and_evaluate(
    dataset_path: Path | str = DEFAULT_DATASET_PATH,
    model_type: str = "naive_bayes",
    test_size: float = 0.25,
    alpha: float = 1.0,
    random_state: int = 42,
) -> EvaluationReport:
    """Load CSV dataset, run stratified train/test split, fit strictly on train, evaluate on test."""
    df = pd.read_csv(dataset_path)
    if "text" not in df.columns or "label" not in df.columns:
        raise ValueError("Dataset CSV must contain 'text' and 'label' columns.")

    df = df.dropna(subset=["text", "label"]).reset_index(drop=True)
    X_train, X_test, y_train, y_test = train_test_split(
        df["text"],
        df["label"],
        test_size=test_size,
        random_state=random_state,
        stratify=df["label"],
    )

    pipeline = build_pipeline(model_type=model_type, alpha=alpha)
    pipeline.fit(X_train, y_train)
    y_pred = pipeline.predict(X_test)

    labels = sorted(df["label"].unique().tolist())
    acc = float(accuracy_score(y_test, y_pred))
    macro_p, macro_r, macro_f1, _ = precision_recall_fscore_support(
        y_test, y_pred, average="macro", zero_division=0
    )
    cm = confusion_matrix(y_test, y_pred, labels=labels)
    rep_text = classification_report(y_test, y_pred, labels=labels, zero_division=0)
    rep_dict = classification_report(
        y_test, y_pred, labels=labels, output_dict=True, zero_division=0
    )

    pretty_name = (
        "TF-IDF + Surface Features + Logistic Regression"
        if model_type == "logistic_regression"
        else f"TF-IDF + Surface Features + Multinomial Naive Bayes (alpha={alpha})"
    )

    return EvaluationReport(
        model_name=pretty_name,
        train_size=len(X_train),
        test_size=len(X_test),
        labels=labels,
        accuracy=acc,
        macro_precision=float(macro_p),
        macro_recall=float(macro_r),
        macro_f1=float(macro_f1),
        confusion_matrix=cm.tolist(),
        report_text=rep_text,
        report_dict=rep_dict,
        pipeline=pipeline,
    )


if __name__ == "__main__":
    for m_type in ("naive_bayes", "logistic_regression"):
        res = train_and_evaluate(model_type=m_type)
        print("=" * 72)
        print(f"Model: {res.model_name}")
        print(f"Train samples: {res.train_size} | Test samples: {res.test_size}")
        print(
            f"Accuracy: {res.accuracy:.4f} | Macro P: {res.macro_precision:.4f} "
            f"| Macro R: {res.macro_recall:.4f} | Macro F1: {res.macro_f1:.4f}"
        )
        print("\\nClassification Report:")
        print(res.report_text)
        print("Confusion Matrix (labels =", res.labels, "):")
        for row in res.confusion_matrix:
            print(" ", row)
`,
  },
  {
    id: 'streamlit-app',
    stage: 'Stage 5',
    filename: 'app.py',
    language: 'python',
    summaryEn: 'Complete, responsive Streamlit web interface integrating NLTK/spaCy preprocessing, PySpellChecker, LanguageTool + offline fallback, highlighting, diffing, clickable suggestions, and the genuine ML evaluation lab.',
    summaryRu: 'Mukammal Streamlit web interface jahan text input, sample cases, error highlighting, clickable suggestions, before/after comparison, POS table aur ML evaluation lab sab ek sath kaam karte hain.',
    content: `"""
Grammar and Spell Checker — BS Artificial Intelligence NLP Project
Streamlit Web Interface (Entry Point)

Run from the project root folder:
    streamlit run app.py
"""

from __future__ import annotations

import matplotlib.pyplot as plt
import pandas as pd
import streamlit as st
from sklearn.metrics import ConfusionMatrixDisplay

from src.grammar_checker import GrammarEngine
from src.highlighter import (
    apply_all_corrections,
    apply_single_correction,
    build_diff_html,
    build_highlighted_html,
    merge_issues,
)
from src.ml_error_classifier import DEFAULT_DATASET_PATH, train_and_evaluate
from src.preprocessor import TextPreprocessor
from src.spell_checker import SpellingEngine


st.set_page_config(
    page_title="Grammar & Spell Checker — BS AI NLP Project",
    page_icon="📝",
    layout="wide",
    initial_sidebar_state="expanded",
)

SAMPLE_CASES = {
    "Mixed Student Essay": (
        "i am a artifical inteligence student and he go to the universty every day. "
        "She have an book about natural languge procesing, but she dont read it alot."
    ),
    "Academic NLP Abstract": (
        "natural language processing allow computers to understnd human text. "
        "In this projet, we uses tokenization, POS tagging, and speling correction "
        "to anlyze the the input document."
    ),
    "Agreement & Spacing": (
        "They is working on a apple classification task. He should of checked "
        "the dataset before training, because it are very noisy and has  extra spaces."
    ),
    "Clean Control Text": (
        "Natural language processing combines linguistics and machine learning to analyze "
        "human language. Accurate preprocessing improves downstream model evaluation."
    ),
}


@st.cache_resource(show_spinner="Loading NLTK & spaCy NLP pipeline...")
def load_preprocessor() -> TextPreprocessor:
    return TextPreprocessor()


@st.cache_resource(show_spinner="Loading PySpellChecker dictionary...")
def load_spell_engine() -> SpellingEngine:
    return SpellingEngine()


@st.cache_resource
def load_grammar_engine() -> GrammarEngine:
    return GrammarEngine()


@st.cache_data(show_spinner="Training scikit-learn classifier...")
def run_ml_experiment(model_type: str, test_size: float, alpha: float, seed: int):
    return train_and_evaluate(
        dataset_path=DEFAULT_DATASET_PATH,
        model_type=model_type,
        test_size=test_size,
        alpha=alpha,
        random_state=seed,
    )


def init_session_state() -> None:
    if "input_text" not in st.session_state:
        st.session_state.input_text = SAMPLE_CASES["Mixed Student Essay"]
    if "analysis_bundle" not in st.session_state:
        st.session_state.analysis_bundle = None


def run_full_analysis(text: str, grammar_mode: str, custom_words_raw: str) -> None:
    """Execute preprocessing, spelling, grammar, and issue merging cleanly."""
    if not text or not text.strip():
        st.session_state.analysis_bundle = None
        return

    preprocessor = load_preprocessor()
    spell_engine = load_spell_engine()
    grammar_engine = load_grammar_engine()

    custom_list = [w.strip() for w in custom_words_raw.split(",") if w.strip()]
    if custom_list:
        spell_engine.add_custom_words(custom_list)

    prep_result = preprocessor.process(text)
    cleaned = prep_result.cleaned_text
    spell_errors = spell_engine.check_text(cleaned, max_suggestions=5)
    grammar_report = grammar_engine.check_text(cleaned, mode=grammar_mode, max_suggestions=5)
    unified_issues = merge_issues(spell_errors, grammar_report.errors)
    auto_corrected = apply_all_corrections(cleaned, unified_issues)

    st.session_state.analysis_bundle = {
        "cleaned_text": cleaned,
        "prep": prep_result,
        "grammar_report": grammar_report,
        "issues": unified_issues,
        "auto_corrected": auto_corrected,
    }


def load_sample_callback(sample_text: str, grammar_mode: str, custom_words_raw: str) -> None:
    st.session_state.input_text = sample_text
    run_full_analysis(sample_text, grammar_mode, custom_words_raw)


def reset_callback() -> None:
    st.session_state.input_text = ""
    st.session_state.analysis_bundle = None


def apply_single_callback(issue, replacement: str, grammar_mode: str, custom_words_raw: str) -> None:
    bundle = st.session_state.analysis_bundle
    if not bundle:
        return
    updated = apply_single_correction(bundle["cleaned_text"], issue, replacement)
    st.session_state.input_text = updated
    run_full_analysis(updated, grammar_mode, custom_words_raw)


def apply_all_callback(grammar_mode: str, custom_words_raw: str) -> None:
    bundle = st.session_state.analysis_bundle
    if not bundle:
        return
    updated = bundle["auto_corrected"]
    st.session_state.input_text = updated
    run_full_analysis(updated, grammar_mode, custom_words_raw)


def main() -> None:
    init_session_state()

    # --- Sidebar Configuration ---
    with st.sidebar:
        st.header("Engine Settings")
        grammar_mode_label = st.selectbox(
            "Grammar Backend Mode",
            options=[
                "Auto (LanguageTool Public API -> Offline Fallback)",
                "Offline Local Rules Only (Zero Internet)",
                "Local LanguageTool Java Server -> Fallback",
            ],
            index=0,
        )
        mode_map = {
            "Auto (LanguageTool Public API -> Offline Fallback)": "auto",
            "Offline Local Rules Only (Zero Internet)": "offline",
            "Local LanguageTool Java Server -> Fallback": "local",
        }
        grammar_mode = mode_map[grammar_mode_label]

        custom_words_raw = st.text_input(
            "Custom Ignore Words (comma-separated)",
            value="Lahore, Islamabad, Karachi",
            help="Domain terms or proper nouns to exclude from spelling alerts.",
        )

        st.divider()
        st.subheader("Academic Transparency")
        st.caption(
            "• **PySpellChecker** & **LanguageTool** are external rule/dictionary systems.\\n"
            "• **ML Error Classifier Lab** trains a real scikit-learn model on a labeled CSV "
            "dataset with genuine train/test split evaluation."
        )

    # --- Main Header ---
    st.title("Grammar and Spell Checker")
    st.caption(
        "BS Artificial Intelligence NLP Project · NLTK · spaCy · PySpellChecker · "
        "LanguageTool (with Offline Fallback) · scikit-learn"
    )

    tab_checker, tab_linguistics, tab_ml = st.tabs(
        [
            "1. Grammar & Spell Checker",
            "2. Linguistic Analysis (NLTK + spaCy)",
            "3. Trainable ML Evaluation Lab",
        ]
    )

    # =========================================================================
    # TAB 1: GRAMMAR & SPELL CHECKER
    # =========================================================================
    with tab_checker:
        st.subheader("Sample Test Cases")
        sample_cols = st.columns(len(SAMPLE_CASES))
        for col, (name, text_val) in zip(sample_cols, SAMPLE_CASES.items()):
            col.button(
                name,
                use_container_width=True,
                on_click=load_sample_callback,
                args=(text_val, grammar_mode, custom_words_raw),
            )

        st.text_area(
            "Enter or paste English text to analyze:",
            key="input_text",
            height=170,
            placeholder="Type a paragraph here...",
        )

        action_col1, action_col2, _ = st.columns([1.4, 1, 3.6])
        with action_col1:
            check_clicked = st.button(
                "Check Grammar & Spelling",
                type="primary",
                use_container_width=True,
            )
        with action_col2:
            st.button(
                "Clear / Reset",
                use_container_width=True,
                on_click=reset_callback,
            )

        if check_clicked:
            if not st.session_state.input_text.strip():
                st.info("Please enter some text before clicking Check.")
            else:
                with st.spinner("Running NLP preprocessing, spell check, and grammar rules..."):
                    run_full_analysis(st.session_state.input_text, grammar_mode, custom_words_raw)

        bundle = st.session_state.analysis_bundle
        if bundle:
            prep = bundle["prep"]
            grammar_report = bundle["grammar_report"]
            issues = bundle["issues"]
            cleaned_text = bundle["cleaned_text"]
            auto_corrected = bundle["auto_corrected"]

            # Warnings or fallback notices
            for warn in prep.warnings:
                st.warning(warn)
            if grammar_report.notice:
                st.warning(f"Automatic Fallback Notice: {grammar_report.notice}")

            st.caption(
                f"Active Grammar Engine: **{grammar_report.active_backend}** · "
                f"Spell Engine: **PySpellChecker (Offline)** · "
                f"Issues Detected: **{len(issues)}**"
            )

            # Inline Highlighted Error Preview
            st.subheader("Highlighted Error Preview")
            st.caption(
                "Legend: Red underline = Spelling · Amber underline = Grammar · Blue underline = Punctuation"
            )
            st.markdown(build_highlighted_html(cleaned_text, issues), unsafe_allow_html=True)

            st.divider()

            # Two-column layout: Detected Issues & Suggestions | Before/After Comparison
            left_col, right_col = st.columns([1.1, 1.1], gap="large")

            with left_col:
                hdr_l, hdr_r = st.columns([2, 1])
                hdr_l.subheader(f"Detected Issues ({len(issues)})")
                if any(i.suggestions for i in issues):
                    hdr_r.button(
                        "Apply All Fixes",
                        use_container_width=True,
                        on_click=apply_all_callback,
                        args=(grammar_mode, custom_words_raw),
                    )

                category_filter = st.radio(
                    "Filter issues",
                    options=["All", "Spelling", "Grammar", "Punctuation"],
                    horizontal=True,
                    label_visibility="collapsed",
                )

                filtered = (
                    issues
                    if category_filter == "All"
                    else [i for i in issues if i.category == category_filter.lower()]
                )

                if not filtered:
                    st.success("No issues found in this category.")
                else:
                    for issue in filtered:
                        with st.container(border=True):
                            st.markdown(
                                f"**{issue.category.title()} · {issue.short_label}**  \\n"
                                f"<small style='color:#64748B;'>Engine: {issue.engine}</small>",
                                unsafe_allow_html=True,
                            )
                            st.write(issue.message)
                            display_orig = (
                                "[double space]" if issue.original_text == "  " else issue.original_text
                            )
                            st.markdown(f"Original: ~~\`{display_orig}\`~~")

                            if issue.suggestions:
                                btn_cols = st.columns(min(len(issue.suggestions), 4))
                                for idx_s, sugg in enumerate(issue.suggestions[:4]):
                                    label_s = "[single space]" if sugg == " " else sugg
                                    btn_cols[idx_s].button(
                                        f"Use: {label_s}",
                                        key=f"fix_{issue.issue_id}_{idx_s}",
                                        use_container_width=True,
                                        on_click=apply_single_callback,
                                        args=(issue, sugg, grammar_mode, custom_words_raw),
                                    )
                            else:
                                st.caption("No dictionary suggestion within edit distance 2.")

            with right_col:
                st.subheader("Before & After Comparison")
                compare_mode = st.radio(
                    "Comparison Mode",
                    options=["Word-Level Diff", "Side-by-Side Text"],
                    horizontal=True,
                    label_visibility="collapsed",
                )

                if compare_mode == "Word-Level Diff":
                    st.markdown(build_diff_html(cleaned_text, auto_corrected), unsafe_allow_html=True)
                    st.caption("Red strikethrough = removed · Green = suggested replacement")
                else:
                    c1, c2 = st.columns(2)
                    c1.text_area("Original", value=cleaned_text, height=160, disabled=True)
                    c2.text_area("Corrected Preview", value=auto_corrected, height=160, disabled=True)

                st.download_button(
                    label="Download Corrected Text (.txt)",
                    data=auto_corrected,
                    file_name="corrected_text.txt",
                    mime="text/plain",
                    use_container_width=True,
                )

            st.divider()

            # Text Statistics Section
            st.subheader("Text Statistics")
            stats = prep.stats
            m1, m2, m3, m4, m5, m6 = st.columns(6)
            m1.metric("Words", stats.word_count)
            m2.metric("Sentences", stats.sentence_count)
            m3.metric("Unique Words", stats.unique_word_count)
            m4.metric("Lexical Diversity", f"{stats.lexical_diversity * 100:.1f}%")
            m5.metric("Avg Words / Sent", f"{stats.avg_words_per_sentence:.1f}")
            m6.metric("Flesch Ease", f"{stats.flesch_reading_ease:.1f}")
            st.caption(
                f"Characters (with spaces): {stats.char_count_with_spaces} · "
                f"Characters (no spaces): {stats.char_count_without_spaces} · "
                f"Stop words: {stats.stopword_count} · "
                f"Estimated reading time: ~{stats.estimated_reading_time_sec}s"
            )
        else:
            st.info(
                "Click **Check Grammar & Spelling** (or choose a sample test case above) to view results."
            )

    # =========================================================================
    # TAB 2: LINGUISTIC ANALYSIS (NLTK + SPACY)
    # =========================================================================
    with tab_linguistics:
        bundle = st.session_state.analysis_bundle
        if not bundle:
            st.info("Run a check in Tab 1 first to inspect sentences, tokens, lemmas, and POS tags.")
        else:
            prep = bundle["prep"]
            st.subheader("Sentence Segmentation (NLTK)")
            for idx, sentence in enumerate(prep.sentences, start=1):
                st.markdown(f"**S{idx}.** {sentence}")

            st.divider()
            col_chart, col_tbl = st.columns([1, 1.7], gap="large")

            with col_chart:
                st.subheader("POS Tag Distribution")
                if prep.stats.pos_distribution:
                    pos_df = pd.DataFrame(
                        list(prep.stats.pos_distribution.items()),
                        columns=["POS Tag", "Count"],
                    ).set_index("POS Tag")
                    st.bar_chart(pos_df)

            with col_tbl:
                st.subheader("Token, Lemma & POS Table (spaCy)")
                f1, f2 = st.columns(2)
                hide_stop = f1.checkbox("Hide Stop Words", value=False)
                hide_punct = f2.checkbox("Hide Punctuation", value=False)

                rows = []
                for tok in prep.tokens:
                    if hide_stop and tok.is_stop:
                        continue
                    if hide_punct and tok.pos == "PUNCT":
                        continue
                    rows.append(
                        {
                            "Token": tok.text,
                            "Lemma": tok.lemma,
                            "POS": tok.pos,
                            "Meaning": tok.pos_explanation,
                            "Stop Word": "Yes" if tok.is_stop else "No",
                            "Span": f"{tok.start_char}-{tok.end_char}",
                        }
                    )
                st.dataframe(pd.DataFrame(rows), use_container_width=True, hide_index=True)

    # =========================================================================
    # TAB 3: GENUINE TRAINABLE ML EVALUATION LAB
    # =========================================================================
    with tab_ml:
        st.subheader("Trainable ML Sentence Error-Type Classifier (scikit-learn)")
        st.caption(
            "Strictly separated from external rule tools. Trained on data/error_classification_dataset.csv "
            "using stratified train/test splitting BEFORE vectorization (zero data leakage)."
        )

        ctrl1, ctrl2, ctrl3, ctrl4 = st.columns(4)
        model_choice = ctrl1.selectbox(
            "Classifier Algorithm",
            options=["naive_bayes", "logistic_regression"],
            format_func=lambda x: "Multinomial Naive Bayes" if x == "naive_bayes" else "Logistic Regression",
        )
        test_ratio = ctrl2.slider("Holdout Test Split", min_value=0.15, max_value=0.40, value=0.25, step=0.05)
        alpha_val = ctrl3.slider("Naive Bayes Smoothing (α)", min_value=0.1, max_value=2.0, value=1.0, step=0.1)
        seed_val = ctrl4.selectbox("Random Seed", options=[42, 7, 101, 2026], index=0)

        if not DEFAULT_DATASET_PATH.exists():
            st.error(f"Dataset file not found at: {DEFAULT_DATASET_PATH}")
        else:
            ml_report = run_ml_experiment(model_choice, test_ratio, alpha_val, seed_val)

            k1, k2, k3, k4 = st.columns(4)
            k1.metric("Holdout Accuracy", f"{ml_report.accuracy * 100:.1f}%")
            k2.metric("Macro Precision", f"{ml_report.macro_precision * 100:.1f}%")
            k3.metric("Macro Recall", f"{ml_report.macro_recall * 100:.1f}%")
            k4.metric("Macro F1-Score", f"{ml_report.macro_f1 * 100:.1f}%")
            st.caption(
                f"Model: {ml_report.model_name} · Train samples: {ml_report.train_size} · "
                f"Unseen test samples: {ml_report.test_size}"
            )

            rep_col, cm_col = st.columns([1.15, 1], gap="large")
            with rep_col:
                st.markdown("**Per-Class Classification Report**")
                class_rows = []
                for lbl in ml_report.labels:
                    metrics = ml_report.report_dict[lbl]
                    class_rows.append(
                        {
                            "Class": lbl,
                            "Precision": round(metrics["precision"], 3),
                            "Recall": round(metrics["recall"], 3),
                            "F1-Score": round(metrics["f1-score"], 3),
                            "Support": int(metrics["support"]),
                        }
                    )
                st.dataframe(pd.DataFrame(class_rows), use_container_width=True, hide_index=True)

            with cm_col:
                st.markdown("**Holdout Confusion Matrix**")
                fig, ax = plt.subplots(figsize=(5.5, 4.2))
                disp = ConfusionMatrixDisplay(
                    confusion_matrix=ml_report.confusion_matrix,
                    display_labels=ml_report.labels,
                )
                disp.plot(ax=ax, cmap="Blues", xticks_rotation=20, colorbar=False)
                plt.tight_layout()
                st.pyplot(fig)
                plt.close(fig)

            st.divider()
            st.markdown("**Test Trained Model on Any Unseen Sentence**")
            user_sent = st.text_input(
                "Enter a sentence for error-category classification:",
                value="He go to the library and read an book.",
            )
            if user_sent.strip():
                pred_label, prob_map = ml_report.predict_sentence(user_sent)
                st.success(f"Predicted Error Category: **{pred_label}**")
                prob_df = pd.DataFrame(
                    [{"Category": k, "Probability (%)": round(v * 100, 1)} for k, v in prob_map.items()]
                ).sort_values("Probability (%)", ascending=False)
                st.dataframe(prob_df, use_container_width=True, hide_index=True)


if __name__ == "__main__":
    main()
`,
  },
  {
    id: 'tests-pipeline',
    stage: 'Stage 6',
    filename: 'tests/test_pipeline.py',
    language: 'python',
    summaryEn: 'Offline-safe pytest suite testing preprocessing, PySpellChecker, offline grammar fallback, simulated network outage fallback, HTML escaping/highlighting, and genuine ML evaluation.',
    summaryRu: 'Complete pytest automated test suite jo offline bhi chalta hai aur har module (preprocessing, spelling, grammar fallback, HTML safety, aur ML evaluation) ko verify karta hai.',
    content: `"""
Automated Test Suite for Grammar and Spell Checker BS AI NLP Project.

Run from project root:
    pytest -v
"""

from __future__ import annotations

from unittest.mock import patch

import requests

from src.grammar_checker import GrammarEngine
from src.highlighter import (
    apply_all_corrections,
    build_diff_html,
    build_highlighted_html,
    merge_issues,
)
from src.ml_error_classifier import DEFAULT_DATASET_PATH, train_and_evaluate
from src.preprocessor import TextPreprocessor
from src.spell_checker import SpellingEngine


def test_preprocessor_extracts_sentences_tokens_and_stats():
    processor = TextPreprocessor()
    text = "Natural language processing analyzes human text. Python makes testing simple."
    result = processor.process(text)

    assert result.stats.sentence_count == 2
    assert result.stats.word_count == 10
    assert result.stats.unique_word_count == 10
    assert result.stats.lexical_diversity == 1.0
    assert len(result.tokens) >= 10
    assert 0.0 <= result.stats.flesch_reading_ease <= 100.0


def test_preprocessor_handles_empty_input():
    processor = TextPreprocessor()
    result = processor.process("   ")

    assert result.sentences == []
    assert result.tokens == []
    assert result.stats.word_count == 0
    assert result.stats.flesch_reading_ease == 0.0


def test_spell_checker_detects_typos_and_preserves_casing():
    engine = SpellingEngine()
    text = "Artifical inteligence is studied at the universty using Streamlit and NLP."
    errors = engine.check_text(text)

    flagged = {e.word: e for e in errors}
    assert "Artifical" in flagged
    assert "inteligence" in flagged
    assert "universty" in flagged
    # Domain words should not be falsely flagged
    assert "Streamlit" not in flagged
    assert "NLP" not in flagged
    # Casing preserved on capitalized typo
    assert flagged["Artifical"].best_suggestion is not None
    assert flagged["Artifical"].best_suggestion[0].isupper()


def test_grammar_offline_rules_detect_core_errors():
    engine = GrammarEngine()
    text = (
        "i think he go to school with an book. "
        "They is reading the the notes and should of finished."
    )
    report = engine.check_text(text, mode="offline")

    assert report.active_backend == "Offline Deterministic Grammar Rules"
    assert report.fallback_used is False
    rule_ids = {err.rule_id for err in report.errors}
    assert "OFFLINE_UPPERCASE_I" in rule_ids
    assert "OFFLINE_SV_3SG" in rule_ids
    assert "OFFLINE_A_VS_AN" in rule_ids
    assert "OFFLINE_SV_PLURAL" in rule_ids
    assert "OFFLINE_REPEATED_WORD" in rule_ids
    assert "OFFLINE_MODAL_OF" in rule_ids
    assert "he goes" in report.corrected_text
    assert "should have" in report.corrected_text


def test_grammar_auto_mode_falls_back_cleanly_when_offline():
    engine = GrammarEngine()
    text = "He go to the lab and they is ready."

    with patch("src.grammar_checker.requests.post", side_effect=requests.ConnectionError("No internet")):
        report = engine.check_text(text, mode="auto")

    assert report.fallback_used is True
    assert report.active_backend == "Offline Deterministic Grammar Rules"
    assert report.notice is not None
    assert len(report.errors) >= 2


def test_highlighter_escapes_html_and_merges_without_overlap():
    spell_engine = SpellingEngine()
    grammar_engine = GrammarEngine()

    text = "<script>alert(1)</script> He go to the universty."
    spell_errs = spell_engine.check_text(text)
    gram_report = grammar_engine.check_text(text, mode="offline")

    merged = merge_issues(spell_errs, gram_report.errors)
    for i in range(1, len(merged)):
        assert merged[i - 1].end <= merged[i].start

    html_out = build_highlighted_html(text, merged)
    assert "<script>" not in html_out
    assert "&lt;script&gt;" in html_out

    corrected = apply_all_corrections(text, merged)
    diff_html = build_diff_html(text, corrected)
    assert "<del" in diff_html or "<ins" in diff_html


def test_ml_classifier_trains_and_evaluates_honestly():
    assert DEFAULT_DATASET_PATH.exists()
    report = train_and_evaluate(
        dataset_path=DEFAULT_DATASET_PATH,
        model_type="naive_bayes",
        test_size=0.25,
        alpha=1.0,
        random_state=42,
    )

    assert report.train_size == 60
    assert report.test_size == 20
    assert len(report.labels) == 4
    assert len(report.confusion_matrix) == 4
    assert sum(sum(row) for row in report.confusion_matrix) == report.test_size
    assert 0.0 <= report.accuracy <= 1.0
    assert 0.0 <= report.macro_f1 <= 1.0

    pred_label, probs = report.predict_sentence("He go to the library with an book.")
    assert pred_label in report.labels
    assert abs(sum(probs.values()) - 1.0) < 1e-5
`,
  },
  {
    id: 'readme-md',
    stage: 'Stage 6',
    filename: 'README.md',
    language: 'markdown',
    summaryEn: 'Submission-ready README covering architecture, honest rule-based vs ML distinction, beginner setup commands, Streamlit usage, pytest verification, and limitations.',
    summaryRu: 'GitHub aur university submission ke liye complete README file jis mein setup commands, architecture aur limitations likhi hain.',
    content: `# Grammar and Spell Checker — BS Artificial Intelligence NLP Project

A modular, academically transparent Natural Language Processing (NLP) application built with **Python**, **Streamlit**, **NLTK**, **spaCy**, **PySpellChecker**, **LanguageTool**, and **scikit-learn**.

## Honest System Architecture

This project clearly distinguishes **external rule/lexicon-based NLP tools** from its **trainable Machine Learning component**:

| Component | Tool / Library | Category | Role |
| :--- | :--- | :--- | :--- |
| Preprocessing | NLTK (\`punkt_tab\`, \`stopwords\`) | Preprocessing | Sentence splitting, word tokenization, stopword filtering |
| Linguistics | spaCy (\`en_core_web_sm\`) | Linguistic Analysis | Universal POS tagging, lemmatization, span offsets |
| Spell Checker | PySpellChecker | External Lexicon Tool | Offline dictionary + Levenshtein edit-distance (<= 2) suggestions |
| Grammar Checker | LanguageTool + Offline Fallback | External Rule Engine | Grammar, punctuation & agreement checks with automatic offline Python rules fallback |
| Error Classifier | scikit-learn (TF-IDF + NB / LogReg) | Genuine Trainable ML | Supervised sentence error-type classification evaluated on a stratified holdout split |
| Web Interface | Streamlit | Frontend UI | Interactive editor, color-coded highlighting, clickable suggestions, before/after diff & stats |

## Project Structure

\`\`\`text
grammar-spell-checker/
├── app.py                              # Streamlit web application entry point
├── requirements.txt                    # Compatible Python dependencies
├── README.md                           # Documentation & setup instructions
├── data/
│   └── error_classification_dataset.csv # 80-sentence balanced labeled dataset (4 classes)
├── notebooks/
│   └── nlp_experiments_colab.ipynb     # Google Colab notebook for EDA & ML evaluation
├── src/
│   ├── __init__.py
│   ├── preprocessor.py                 # NLTK + spaCy preprocessing & text statistics
│   ├── spell_checker.py                # PySpellChecker wrapper with domain vocabulary
│   ├── grammar_checker.py              # LanguageTool API/Local + offline fallback rules
│   ├── highlighter.py                  # Safe HTML highlighting & word-level diff
│   └── ml_error_classifier.py          # Genuine scikit-learn training & evaluation pipeline
└── tests/
    └── test_pipeline.py                # Automated pytest test suite (offline-safe)
\`\`\`

## Beginner Setup Guide (Python 3.10 / 3.11)

### 1. Create and Activate Virtual Environment
**Windows (PowerShell):**
\`\`\`powershell
python -m venv venv
.\\venv\\Scripts\\Activate.ps1
\`\`\`

**macOS / Linux:**
\`\`\`bash
python3 -m venv venv
source venv/bin/activate
\`\`\`

### 2. Install Dependencies & Language Models
\`\`\`bash
pip install --upgrade pip
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python -c "import nltk; nltk.download('punkt_tab'); nltk.download('punkt'); nltk.download('stopwords')"
\`\`\`

### 3. Run the Streamlit Web Application
\`\`\`bash
streamlit run app.py
\`\`\`

### 4. Run Automated Tests
\`\`\`bash
pytest -v
\`\`\`

### 5. Run Standalone ML Evaluation (CLI)
\`\`\`bash
python -m src.ml_error_classifier
\`\`\`

## Offline & Fallback Behavior
- **No Java Installed?** Keep the sidebar set to **Auto (LanguageTool Public API -> Offline Fallback)** — it uses LanguageTool's HTTPS REST API without needing Java.
- **No Internet / API Rate Limited?** The app automatically catches connection/HTTP 429 errors and switches to deterministic offline Python grammar rules while showing a clear warning banner.

## Limitations
1. Dictionary-based spell checkers cannot catch real-word contextual errors (e.g., *"form"* vs *"from"*) on their own.
2. LanguageTool Public API has rate limits (~20 requests/min); local LanguageTool requires Java 17+.
3. The trainable ML classifier is scoped to **4-class sentence error categorization** on an 80-sentence educational dataset, not full neural sequence-to-sequence grammar rewriting.
4. Rare proper nouns or regional names may be flagged unless added to the sidebar **Custom Ignore Words** list.
`,
  },
];





