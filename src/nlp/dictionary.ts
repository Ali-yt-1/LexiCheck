export interface SampleTestCase {
  id: string;
  label: string;
  category: string;
  text: string;
  expectedFocus: string;
}

export const SAMPLE_TEST_CASES: SampleTestCase[] = [
  {
    id: 'student-essay',
    label: 'Student Essay (Mixed Errors)',
    category: 'Spelling + Grammar',
    text: 'i am a artifical inteligence student and he go to the universty every day. She have an book about natural languge procesing, but she dont read it alot.',
    expectedFocus: 'Lowercase pronoun, article misuse (a/an), subject-verb agreement, missing apostrophe, and spelling mistakes.',
  },
  {
    id: 'nlp-abstract',
    label: 'Academic NLP Paragraph',
    category: 'Spelling + Punctuation',
    text: 'natural language processing allow computers to understnd human text. In this projet, we uses tokenization, part of speech tagging, and speling correction to anlyze the the input document',
    expectedFocus: 'Sentence capitalization, repeated word, subject-verb agreement, spelling typos, and missing terminal period.',
  },
  {
    id: 'grammar-rules',
    label: 'Subject-Verb & Confusables',
    category: 'Grammar Rules',
    text: 'They is working on a apple classification task. He should of checked the dataset before training, because it are very noisy and has  extra spaces.',
    expectedFocus: 'Agreement errors (they is, it are), article (a apple), colloquial verb error (should of), and double spacing.',
  },
  {
    id: 'clean-control',
    label: 'Clean Academic Control',
    category: 'No Errors Expected',
    text: 'Natural language processing combines linguistics and machine learning to analyze human language. Accurate preprocessing improves downstream model evaluation.',
    expectedFocus: 'Verifies low false-positive behavior on clean academic English text.',
  },
];

// Core function words and common English vocabulary stored by grammatical role
// to support both spell checking and deterministic POS tagging.
export const PRONOUNS = new Set([
  'i', 'me', 'my', 'mine', 'myself',
  'you', 'your', 'yours', 'yourself', 'yourselves',
  'he', 'him', 'his', 'himself',
  'she', 'her', 'hers', 'herself',
  'it', 'its', 'itself',
  'we', 'us', 'our', 'ours', 'ourselves',
  'they', 'them', 'their', 'theirs', 'themselves',
  'who', 'whom', 'whose', 'which', 'that', 'this', 'these', 'those',
  'anyone', 'everyone', 'someone', 'nobody', 'nothing', 'something', 'everything',
]);

export const DETERMINERS = new Set([
  'a', 'an', 'the', 'some', 'any', 'each', 'every', 'either', 'neither',
  'much', 'many', 'few', 'several', 'all', 'both', 'half', 'no', 'another', 'other',
]);

export const PREPOSITIONS = new Set([
  'in', 'on', 'at', 'to', 'for', 'with', 'about', 'against', 'between', 'into',
  'through', 'during', 'before', 'after', 'above', 'below', 'from', 'up', 'down',
  'of', 'off', 'over', 'under', 'again', 'further', 'then', 'once', 'by', 'as',
  'without', 'within', 'across', 'behind', 'beyond', 'near', 'upon', 'around',
  'among', 'toward', 'towards', 'onto', 'throughout', 'despite', 'since', 'until',
]);

export const CONJUNCTIONS = new Set([
  'and', 'but', 'or', 'nor', 'so', 'yet', 'because', 'although', 'though',
  'while', 'whereas', 'unless', 'whether', 'if', 'however', 'therefore', 'moreover',
]);

export const AUXILIARIES = new Set([
  'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'having',
  'do', 'does', 'did', 'doing', 'done',
  'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must',
]);

export const ADVERBS = new Set([
  'very', 'really', 'quite', 'just', 'only', 'also', 'already', 'always', 'never',
  'often', 'sometimes', 'usually', 'rarely', 'quickly', 'slowly', 'carefully',
  'accurately', 'clearly', 'simply', 'directly', 'well', 'now', 'here', 'there',
  'today', 'yesterday', 'tomorrow', 'soon', 'still', 'almost', 'enough', 'too',
  'not', 'especially', 'typically', 'generally', 'automatically', 'properly',
  'locally', 'globally', 'honestly', 'separately', 'effectively', 'efficiently',
  'frequently', 'correctly', 'incorrectly', 'manually', 'actually', 'basically',
]);

export const STOP_WORDS = new Set([
  ...PRONOUNS,
  ...DETERMINERS,
  ...PREPOSITIONS,
  ...CONJUNCTIONS,
  ...AUXILIARIES,
  'not', 'than', 'too', 'very', 'just', 'also', 'now', 'here', 'there',
]);

// Irregular verbs mapped from surface form to base lemma
export const IRREGULAR_VERBS: Record<string, string> = {
  went: 'go', gone: 'go', goes: 'go', going: 'go',
  saw: 'see', seen: 'see', sees: 'see', seeing: 'see',
  wrote: 'write', written: 'write', writes: 'write', writing: 'write',
  read: 'read', reads: 'read', reading: 'read',
  made: 'make', makes: 'make', making: 'make',
  took: 'take', taken: 'take', takes: 'take', taking: 'take',
  gave: 'give', given: 'give', gives: 'give', giving: 'give',
  found: 'find', finds: 'find', finding: 'find',
  built: 'build', builds: 'build', building: 'build',
  ran: 'run', runs: 'run', running: 'run',
  said: 'say', says: 'say', saying: 'say',
  got: 'get', gotten: 'get', gets: 'get', getting: 'get',
  knew: 'know', known: 'know', knows: 'know', knowing: 'know',
  thought: 'think', thinks: 'think', thinking: 'think',
  came: 'come', comes: 'come', coming: 'come',
  became: 'become', becomes: 'become', becoming: 'become',
  began: 'begin', begun: 'begin', begins: 'begin', beginning: 'begin',
  kept: 'keep', keeps: 'keep', keeping: 'keep',
  held: 'hold', holds: 'hold', holding: 'hold',
  brought: 'bring', brings: 'bring', bringing: 'bring',
  taught: 'teach', teaches: 'teach', teaching: 'teach',
  understood: 'understand', understands: 'understand', understanding: 'understand',
  spoke: 'speak', spoken: 'speak', speaks: 'speak', speaking: 'speak',
  chose: 'choose', chosen: 'choose', chooses: 'choose', choosing: 'choose',
  sent: 'send', sends: 'send', sending: 'send',
  spent: 'spend', spends: 'spend', spending: 'spend',
  caught: 'catch', catches: 'catch', catching: 'catch',
  bought: 'buy', buys: 'buy', buying: 'buy',
  ate: 'eat', eaten: 'eat', eats: 'eat', eating: 'eat',
  drank: 'drink', drunk: 'drink', drinks: 'drink', drinking: 'drink',
  slept: 'sleep', sleeps: 'sleep', sleeping: 'sleep',
  left: 'leave', leaves: 'leave', leaving: 'leave',
  felt: 'feel', feels: 'feel', feeling: 'feel',
  told: 'tell', tells: 'tell', telling: 'tell',
  shown: 'show', showed: 'show', shows: 'show', showing: 'show',
  heard: 'hear', hears: 'hear', hearing: 'hear',
  met: 'meet', meets: 'meet', meeting: 'meet',
  paid: 'pay', pays: 'pay', paying: 'pay',
  put: 'put', puts: 'put', putting: 'put',
  set: 'set', sets: 'set', setting: 'set',
  won: 'win', wins: 'win', winning: 'win',
  lost: 'lose', loses: 'lose', losing: 'lose',
};

const REGULAR_VERBS = [
  'accept', 'achieve', 'act', 'add', 'adjust', 'allow', 'analyze', 'analyse',
  'appear', 'apply', 'approach', 'argue', 'arrange', 'ask', 'assess', 'assign',
  'assist', 'assume', 'attach', 'attempt', 'attend', 'avoid', 'balance', 'base',
  'believe', 'belong', 'benefit', 'calculate', 'call', 'capture', 'care', 'carry',
  'cause', 'change', 'check', 'claim', 'classify', 'clean', 'clear', 'click',
  'close', 'collect', 'combine', 'communicate', 'compare', 'compile', 'complete',
  'compose', 'compute', 'confirm', 'connect', 'consider', 'consist', 'construct',
  'contain', 'continue', 'contribute', 'control', 'convert', 'copy', 'correct',
  'count', 'cover', 'create', 'debug', 'decide', 'declare', 'decrease', 'define',
  'deliver', 'demonstrate', 'depend', 'deploy', 'describe', 'design', 'detect',
  'determine', 'develop', 'differ', 'direct', 'discover', 'discuss', 'display',
  'distinguish', 'distribute', 'divide', 'document', 'download', 'edit', 'enable',
  'encode', 'encourage', 'end', 'enhance', 'ensure', 'enter', 'estimate', 'evaluate',
  'examine', 'execute', 'exist', 'expand', 'expect', 'explain', 'explore', 'export',
  'express', 'extend', 'extract', 'fail', 'feature', 'fetch', 'fill', 'filter',
  'finish', 'fix', 'focus', 'follow', 'form', 'format', 'function', 'generate',
  'grade', 'group', 'grow', 'guide', 'handle', 'happen', 'help', 'highlight',
  'hope', 'identify', 'ignore', 'illustrate', 'implement', 'import', 'improve',
  'include', 'increase', 'indicate', 'infer', 'inform', 'initialize', 'input',
  'insert', 'inspect', 'install', 'integrate', 'interact', 'interpret', 'introduce',
  'investigate', 'involve', 'join', 'judge', 'label', 'launch', 'learn', 'lemmatize',
  'limit', 'link', 'list', 'listen', 'live', 'load', 'locate', 'log', 'look', 'love',
  'maintain', 'manage', 'map', 'mark', 'match', 'matter', 'measure', 'mention',
  'merge', 'minimize', 'miss', 'model', 'modify', 'monitor', 'move', 'name', 'need',
  'normalize', 'note', 'notice', 'observe', 'obtain', 'occur', 'offer', 'open',
  'operate', 'optimize', 'order', 'organize', 'output', 'parse', 'pass', 'pause',
  'perform', 'persist', 'plan', 'play', 'point', 'practice', 'predict', 'prefer',
  'prepare', 'preprocess', 'present', 'preserve', 'prevent', 'print', 'process',
  'produce', 'program', 'project', 'promote', 'proofread', 'propose', 'protect',
  'prove', 'provide', 'publish', 'pull', 'push', 'query', 'question', 'rank',
  'reach', 'react', 'realize', 'receive', 'recognize', 'recommend', 'record',
  'recover', 'reduce', 'refer', 'reflect', 'refresh', 'register', 'reject', 'relate',
  'release', 'rely', 'remain', 'remember', 'remove', 'render', 'repair', 'repeat',
  'replace', 'reply', 'report', 'represent', 'request', 'require', 'research',
  'reset', 'resolve', 'respond', 'restore', 'restrict', 'result', 'retain', 'return',
  'reveal', 'review', 'revise', 'rule', 'sample', 'save', 'scale', 'scan', 'score',
  'search', 'segment', 'select', 'separate', 'serve', 'share', 'shift', 'sign',
  'simplify', 'simulate', 'skip', 'solve', 'sort', 'spell', 'split', 'start', 'state',
  'stay', 'stem', 'step', 'stop', 'store', 'stream', 'structure', 'study', 'submit',
  'succeed', 'suggest', 'summarize', 'support', 'switch', 'tag', 'talk', 'target',
  'test', 'text', 'thank', 'tokenize', 'track', 'train', 'transfer', 'transform',
  'translate', 'treat', 'trigger', 'try', 'turn', 'type', 'underline', 'update',
  'upgrade', 'upload', 'use', 'validate', 'value', 'vary', 'verify', 'view', 'visit',
  'wait', 'walk', 'want', 'warn', 'watch', 'weigh', 'welcome', 'wish', 'work', 'worry',
];

const NOUN_BASES = [
  'ability', 'abstract', 'access', 'accuracy', 'action', 'activity', 'address',
  'advantage', 'advice', 'agreement', 'algorithm', 'analysis', 'answer', 'api',
  'app', 'apple', 'application', 'approach', 'architecture', 'area', 'argument',
  'article', 'assignment', 'assistant', 'assumption', 'attribute', 'author',
  'average', 'background', 'bag', 'bar', 'base', 'baseline', 'batch', 'beginner',
  'behavior', 'benchmark', 'benefit', 'bias', 'bigram', 'book', 'boundary', 'box',
  'branch', 'browser', 'bug', 'button', 'cache', 'calculation', 'campus', 'candidate',
  'capitalization', 'card', 'case', 'category', 'cause', 'cell', 'center', 'challenge',
  'change', 'chapter', 'character', 'chart', 'check', 'checker', 'choice', 'city',
  'class', 'classification', 'classifier', 'clause', 'client', 'cloud', 'cluster',
  'code', 'colab', 'collection', 'college', 'color', 'column', 'combination',
  'command', 'comment', 'communication', 'community', 'company', 'comparison',
  'compatibility', 'component', 'computation', 'computer', 'concept', 'conclusion',
  'condition', 'confidence', 'config', 'configuration', 'confusion', 'conjunction',
  'connection', 'console', 'constraint', 'content', 'context', 'contraction',
  'control', 'conversion', 'copy', 'core', 'corpus', 'correction', 'cost', 'count',
  'country', 'course', 'coverage', 'criteria', 'csv', 'curve', 'cycle', 'data',
  'database', 'dataset', 'date', 'day', 'decision', 'decoder', 'default', 'defense',
  'definition', 'degree', 'delay', 'deletion', 'demo', 'dependency', 'deployment',
  'depth', 'description', 'design', 'desktop', 'detail', 'detection', 'detector',
  'determiner', 'developer', 'development', 'device', 'diagram', 'dictionary', 'diff',
  'difference', 'difficulty', 'dimension', 'directory', 'discipline', 'discussion',
  'display', 'distance', 'distribution', 'diversity', 'doc', 'document', 'documentation',
  'domain', 'download', 'draft', 'driver', 'duration', 'ease', 'edge', 'edit',
  'edition', 'editor', 'education', 'effect', 'efficiency', 'effort', 'element',
  'email', 'embedding', 'encoder', 'end', 'engine', 'engineer', 'engineering',
  'english', 'entity', 'entry', 'environment', 'epoch', 'equation', 'error', 'essay',
  'estimate', 'evaluation', 'event', 'evidence', 'exam', 'example', 'exception',
  'execution', 'exercise', 'experiment', 'explanation', 'export', 'expression',
  'extension', 'extraction', 'fact', 'factor', 'failure', 'fallback', 'family',
  'feature', 'feedback', 'field', 'figure', 'file', 'filename', 'filter', 'finding',
  'fix', 'flag', 'flow', 'focus', 'folder', 'font', 'food', 'footer', 'form',
  'format', 'formula', 'foundation', 'fraction', 'frame', 'framework', 'frequency',
  'friend', 'frontend', 'fruit', 'function', 'future', 'game', 'gap', 'gate',
  'generation', 'github', 'goal', 'google', 'grade', 'gradient', 'grammar', 'graph',
  'grid', 'group', 'growth', 'guide', 'guideline', 'habit', 'hand', 'handling',
  'hardware', 'head', 'header', 'health', 'help', 'heuristic', 'hierarchy',
  'highlight', 'highlighting', 'history', 'home', 'homework', 'hour', 'house', 'html',
  'http', 'human', 'hypothesis', 'icon', 'id', 'idea', 'ideal', 'identifier', 'image',
  'impact', 'implementation', 'import', 'improvement', 'index', 'indicator',
  'industry', 'inference', 'info', 'information', 'input', 'insertion', 'insight',
  'inspection', 'installation', 'instance', 'instruction', 'instructor', 'integration',
  'intelligence', 'intent', 'interaction', 'interface', 'internet', 'interpretation',
  'interval', 'introduction', 'issue', 'item', 'iteration', 'java', 'job', 'journal',
  'json', 'jupyter', 'key', 'keyboard', 'keyword', 'kind', 'knowledge', 'lab', 'label',
  'language', 'languagetool', 'laptop', 'latency', 'layer', 'layout', 'lead', 'learner',
  'learning', 'lecture', 'lemma', 'lemmatization', 'length', 'lesson', 'letter',
  'level', 'levenshtein', 'lexicon', 'library', 'life', 'limit', 'limitation', 'line',
  'linguistics', 'link', 'linux', 'list', 'literature', 'load', 'location', 'log',
  'logic', 'loop', 'loss', 'machine', 'macos', 'mail', 'main', 'maintenance', 'major',
  'management', 'manager', 'manual', 'map', 'margin', 'mark', 'marker', 'market',
  'markdown', 'match', 'material', 'math', 'mathematics', 'matrix', 'matter', 'max',
  'maximum', 'mean', 'meaning', 'measure', 'measurement', 'mechanism', 'media',
  'memory', 'mentor', 'menu', 'message', 'metadata', 'method', 'methodology', 'metric',
  'minute', 'mistake', 'ml', 'mode', 'model', 'modification', 'module', 'month',
  'morning', 'morphology', 'name', 'nature', 'navigation', 'need', 'network', 'news',
  'night', 'nlp', 'nltk', 'node', 'noise', 'normalization', 'notebook', 'note',
  'nothing', 'notice', 'noun', 'number', 'object', 'objective', 'observation',
  'occurrence', 'office', 'offset', 'operation', 'opinion', 'option', 'order',
  'organization', 'origin', 'outcome', 'outline', 'output', 'overview', 'package',
  'page', 'pair', 'panel', 'paper', 'paragraph', 'parameter', 'part', 'parser',
  'parsing', 'participant', 'passage', 'path', 'pattern', 'pause', 'pdf', 'penalty',
  'people', 'percent', 'percentage', 'performance', 'period', 'permission', 'person',
  'phase', 'phone', 'phrase', 'picture', 'piece', 'pip', 'pipeline', 'place', 'plan',
  'platform', 'plot', 'plural', 'point', 'policy', 'port', 'portfolio', 'pos',
  'position', 'possibility', 'post', 'power', 'practice', 'precision', 'prediction',
  'prefix', 'preposition', 'preprocessing', 'presentation', 'preview', 'price',
  'principle', 'priority', 'privacy', 'probability', 'problem', 'procedure', 'process',
  'processing', 'processor', 'product', 'production', 'professor', 'profile', 'program',
  'programmer', 'programming', 'progress', 'project', 'prompt', 'pronoun', 'proof',
  'property', 'proposal', 'prototype', 'provider', 'punctuation', 'purpose',
  'pyspellchecker', 'python', 'quality', 'quantity', 'query', 'question', 'queue',
  'quote', 'range', 'rank', 'rate', 'ratio', 'readability', 'reader', 'reading',
  'readme', 'reason', 'recall', 'recommendation', 'record', 'recovery', 'reference',
  'regex', 'region', 'regression', 'relation', 'relationship', 'release', 'reliability',
  'reminder', 'removal', 'replacement', 'report', 'repository', 'representation',
  'request', 'requirement', 'research', 'researcher', 'reset', 'resource', 'response',
  'rest', 'result', 'return', 'review', 'revision', 'risk', 'roadmap', 'role', 'room',
  'root', 'route', 'row', 'rule', 'run', 'runtime', 'safety', 'sample', 'scale',
  'scenario', 'schedule', 'schema', 'school', 'science', 'scientist', 'scope', 'score',
  'screen', 'script', 'search', 'second', 'section', 'security', 'seed', 'segment',
  'segmentation', 'selection', 'semantics', 'semester', 'seminar', 'sense', 'sentence',
  'separator', 'sequence', 'server', 'service', 'session', 'set', 'setting', 'setup',
  'shape', 'share', 'sheet', 'shell', 'shift', 'side', 'sign', 'signal', 'similarity',
  'simulation', 'singular', 'site', 'situation', 'size', 'skill', 'sklearn', 'slide',
  'slider', 'smoothing', 'snippet', 'software', 'solution', 'sort', 'sound', 'source',
  'space', 'spacing', 'spacy', 'span', 'speaker', 'specification', 'speech', 'speed',
  'spell', 'spellchecker', 'spelling', 'split', 'stage', 'standard', 'start', 'state',
  'statement', 'statistic', 'statistics', 'status', 'stem', 'stemming', 'step',
  'stopword', 'storage', 'story', 'strategy', 'stream', 'streamlit', 'strength',
  'string', 'structure', 'student', 'study', 'style', 'subject', 'submission',
  'subset', 'substitution', 'success', 'suffix', 'suggestion', 'summary', 'supervisor',
  'support', 'surface', 'survey', 'syllable', 'symbol', 'syntax', 'system', 'tab',
  'table', 'tag', 'tagger', 'tagging', 'target', 'task', 'taxonomy', 'teacher', 'team',
  'technique', 'technology', 'template', 'tense', 'term', 'terminal', 'test', 'testing',
  'text', 'theory', 'thesis', 'thing', 'thought', 'thread', 'threshold', 'time',
  'timeout', 'timestamp', 'title', 'token', 'tokenization', 'tokenizer', 'tone', 'tool',
  'toolbar', 'toolkit', 'topic', 'total', 'trace', 'track', 'tradeoff', 'training',
  'transformation', 'transition', 'translation', 'transposition', 'tree', 'trend',
  'trial', 'trigger', 'trigram', 'truth', 'tuple', 'tutorial', 'type', 'typo', 'ui',
  'understanding', 'unigram', 'unit', 'university', 'update', 'upgrade', 'upload',
  'urdu', 'url', 'usage', 'use', 'user', 'utility', 'ux', 'validation', 'value',
  'variable', 'variance', 'variant', 'vector', 'vectorizer', 'venv', 'verb', 'version',
  'video', 'view', 'viewport', 'viva', 'vocabulary', 'voice', 'volume', 'vowel',
  'vscode', 'warning', 'way', 'weakness', 'web', 'webpage', 'website', 'week', 'weight',
  'whitespace', 'width', 'window', 'windows', 'word', 'wordlist', 'workbench',
  'workflow', 'workspace', 'world', 'writer', 'writing', 'year', 'zero', 'zone',
];

const ADJECTIVES = [
  'able', 'academic', 'acceptable', 'accessible', 'accurate', 'active', 'actual',
  'additional', 'advanced', 'alive', 'all', 'ambiguous', 'american', 'annual',
  'appropriate', 'artificial', 'automated', 'automatic', 'available', 'average',
  'aware', 'bad', 'balanced', 'basic', 'beautiful', 'beginner', 'best', 'better',
  'big', 'bilingual', 'binary', 'black', 'blank', 'blue', 'bold', 'boolean', 'brief',
  'bright', 'british', 'broad', 'broken', 'busy', 'calm', 'capable', 'capital',
  'careful', 'central', 'certain', 'cheap', 'clean', 'clear', 'close', 'cold',
  'colloquial', 'combined', 'common', 'compact', 'compatible', 'complete', 'complex',
  'computational', 'concise', 'concrete', 'confident', 'consistent', 'constant',
  'contextual', 'continuous', 'core', 'correct', 'critical', 'current', 'custom',
  'daily', 'dark', 'dead', 'deep', 'default', 'definite', 'dependent', 'descriptive',
  'detailed', 'deterministic', 'different', 'difficult', 'digital', 'direct', 'dirty',
  'distinct', 'diverse', 'dominant', 'double', 'downstream', 'dry', 'dual', 'duplicate',
  'dynamic', 'early', 'easy', 'educational', 'effective', 'efficient', 'electronic',
  'eligible', 'empty', 'end', 'english', 'enough', 'entire', 'equal', 'essential',
  'even', 'everyday', 'exact', 'excellent', 'existing', 'expected', 'expensive',
  'experimental', 'explicit', 'external', 'extra', 'fair', 'fake', 'false', 'familiar',
  'famous', 'far', 'fast', 'favorite', 'feasible', 'few', 'final', 'fine', 'first',
  'fixed', 'flat', 'flexible', 'fluent', 'focused', 'formal', 'forward', 'free',
  'frequent', 'fresh', 'friendly', 'front', 'full', 'functional', 'fundamental',
  'future', 'general', 'generic', 'genuine', 'global', 'good', 'grammatical', 'gray',
  'great', 'green', 'grey', 'handy', 'happy', 'hard', 'healthy', 'heavy', 'helpful',
  'hidden', 'high', 'honest', 'horizontal', 'hot', 'huge', 'human', 'hybrid', 'ideal',
  'identical', 'illegal', 'immediate', 'important', 'impossible', 'improved',
  'inaccurate', 'incomplete', 'incorrect', 'indefinite', 'independent', 'individual',
  'informal', 'initial', 'inline', 'inner', 'input', 'intelligent', 'interactive',
  'interesting', 'intermediate', 'internal', 'international', 'invalid', 'irregular',
  'isolated', 'key', 'kind', 'known', 'large', 'last', 'late', 'latest', 'lazy',
  'leading', 'left', 'legal', 'legible', 'lexical', 'light', 'likely', 'limited',
  'linear', 'linguistic', 'live', 'local', 'logical', 'long', 'loose', 'loud', 'low',
  'lower', 'lowercase', 'macro', 'main', 'major', 'manual', 'many', 'maximum', 'mean',
  'meaningful', 'medical', 'medium', 'mental', 'micro', 'middle', 'mild', 'minimal',
  'minimum', 'minor', 'missing', 'mixed', 'mobile', 'mock', 'modern', 'modular',
  'morphological', 'most', 'multi', 'multilingual', 'multinomial', 'multiple', 'naive',
  'narrow', 'national', 'native', 'natural', 'near', 'nearby', 'necessary', 'negative',
  'nested', 'net', 'neural', 'neutral', 'new', 'next', 'nice', 'noisy', 'nominal',
  'normal', 'notable', 'numeric', 'numerical', 'objective', 'obvious', 'odd', 'official',
  'offline', 'ok', 'okay', 'old', 'online', 'only', 'open', 'optimal', 'optional',
  'oral', 'orange', 'ordinary', 'original', 'other', 'outer', 'overall', 'own',
  'parallel', 'partial', 'passive', 'past', 'patient', 'perfect', 'permanent', 'personal',
  'phonetic', 'physical', 'plain', 'plural', 'polished', 'poor', 'popular', 'portable',
  'positive', 'possible', 'posterior', 'potential', 'powerful', 'practical', 'precise',
  'predicted', 'preliminary', 'present', 'previous', 'primary', 'prior', 'private',
  'probabilistic', 'probable', 'productive', 'professional', 'proper', 'public', 'pure',
  'purple', 'qualitative', 'quantitative', 'quick', 'quiet', 'random', 'rapid', 'rare',
  'raw', 'readable', 'ready', 'real', 'realistic', 'reasonable', 'recent', 'red',
  'redundant', 'regular', 'related', 'relative', 'relevant', 'reliable', 'remaining',
  'remote', 'repeated', 'representative', 'required', 'responsive', 'rich', 'right',
  'rigorous', 'robust', 'roman', 'rough', 'round', 'routine', 'raw', 'safe', 'same',
  'sample', 'scalable', 'scientific', 'second', 'secondary', 'secret', 'secure',
  'selected', 'semantic', 'senior', 'sensitive', 'separate', 'sequential', 'serious',
  'several', 'severe', 'shallow', 'shared', 'sharp', 'short', 'side', 'significant',
  'silent', 'similar', 'simple', 'single', 'singular', 'slow', 'small', 'smart',
  'smooth', 'social', 'soft', 'solid', 'sorry', 'sound', 'source', 'sparse', 'spatial',
  'special', 'specific', 'spoken', 'stable', 'standard', 'static', 'statistical',
  'steady', 'step', 'strict', 'strong', 'structural', 'structured', 'subjective',
  'subsequent', 'subtle', 'successful', 'sufficient', 'suitable', 'super', 'supervised',
  'supported', 'sure', 'surface', 'sweet', 'syntactic', 'synthetic', 'systematic',
  'tabular', 'tall', 'target', 'technical', 'temporary', 'terminal', 'terrible', 'text',
  'textual', 'thick', 'thin', 'third', 'thorough', 'tight', 'tiny', 'top', 'total',
  'tough', 'traditional', 'trainable', 'trained', 'transparent', 'true', 'typical',
  'unable', 'unambiguous', 'uncertain', 'unclear', 'uncommon', 'underlying', 'uneven',
  'unexpected', 'ungrammatical', 'uniform', 'unique', 'universal', 'unknown', 'unlikely',
  'unnecessary', 'unseen', 'unstructured', 'unsupervised', 'unusual', 'upper',
  'uppercase', 'useful', 'useless', 'usual', 'valid', 'valuable', 'variable', 'various',
  'vast', 'verbal', 'verified', 'vertical', 'viable', 'virtual', 'visible', 'visual',
  'vital', 'vivid', 'warm', 'weak', 'web', 'weekly', 'weighted', 'well', 'wet', 'white',
  'whole', 'wide', 'widespread', 'wild', 'willing', 'wise', 'wonderful', 'working',
  'worldwide', 'worse', 'worst', 'worth', 'written', 'wrong', 'yellow', 'young',
];

const NUMBER_WORDS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen',
  'eighteen', 'nineteen', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy',
  'eighty', 'ninety', 'hundred', 'thousand', 'million', 'billion',
  'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth',
];

const CONTRACTIONS = [
  "don't", "doesn't", "didn't", "can't", "couldn't", "won't", "wouldn't",
  "shouldn't", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't",
  "hadn't", "i'm", "i've", "i'll", "i'd", "you're", "you've", "you'll", "you'd",
  "he's", "she's", "it's", "we're", "we've", "we'll", "they're", "they've",
  "they'll", "that's", "there's", "here's", "what's", "who's", "let's",
];

// Build inflected regular verb forms cleanly
function buildVerbForms(base: string): string[] {
  const forms = [base];
  // 3rd person singular
  if (/(s|sh|ch|x|z|o)$/.test(base)) {
    forms.push(`${base}es`);
  } else if (/[^aeiou]y$/.test(base)) {
    forms.push(`${base.slice(0, -1)}ies`);
  } else {
    forms.push(`${base}s`);
  }
  // past / participle
  if (base.endsWith('e')) {
    forms.push(`${base}d`);
  } else if (/[^aeiou]y$/.test(base)) {
    forms.push(`${base.slice(0, -1)}ied`);
  } else {
    forms.push(`${base}ed`);
  }
  // progressive (-ing)
  if (base.endsWith('ie')) {
    forms.push(`${base.slice(0, -2)}ying`);
  } else if (base.endsWith('e') && !base.endsWith('ee')) {
    forms.push(`${base.slice(0, -1)}ing`);
  } else {
    forms.push(`${base}ing`);
  }
  return forms;
}

// Build plural noun forms cleanly
function buildNounForms(base: string): string[] {
  const forms = [base];
  if (/(s|sh|ch|x|z)$/.test(base)) {
    forms.push(`${base}es`);
  } else if (/[^aeiou]y$/.test(base)) {
    forms.push(`${base.slice(0, -1)}ies`);
  } else {
    forms.push(`${base}s`);
  }
  return forms;
}

// Build comparative / superlative / adverb forms for adjectives
function buildAdjectiveForms(base: string): string[] {
  const forms = [base];
  if (base.length <= 6 && /^[a-z]+$/.test(base)) {
    if (base.endsWith('e')) {
      forms.push(`${base}r`, `${base}st`);
    } else if (/[^aeiou]y$/.test(base)) {
      forms.push(`${base.slice(0, -1)}ier`, `${base.slice(0, -1)}iest`);
    } else {
      forms.push(`${base}er`, `${base}est`);
    }
  }
  if (/[^aeiou]y$/.test(base)) {
    forms.push(`${base.slice(0, -1)}ily`);
  } else if (!base.endsWith('ly')) {
    forms.push(`${base}ly`);
  }
  return forms;
}

export const VERB_SET = new Set<string>([
  ...Object.keys(IRREGULAR_VERBS),
  ...Object.values(IRREGULAR_VERBS),
]);
for (const v of REGULAR_VERBS) {
  for (const f of buildVerbForms(v)) {
    VERB_SET.add(f);
  }
}

export const NOUN_SET = new Set<string>();
for (const n of NOUN_BASES) {
  for (const f of buildNounForms(n)) {
    NOUN_SET.add(f);
  }
}

export const ADJ_SET = new Set<string>();
for (const a of ADJECTIVES) {
  for (const f of buildAdjectiveForms(a)) {
    ADJ_SET.add(f);
  }
}

export const NUM_SET = new Set<string>(NUMBER_WORDS);

export const DICTIONARY_SET = new Set<string>([
  ...PRONOUNS,
  ...DETERMINERS,
  ...PREPOSITIONS,
  ...CONJUNCTIONS,
  ...AUXILIARIES,
  ...ADVERBS,
  ...VERB_SET,
  ...NOUN_SET,
  ...ADJ_SET,
  ...NUM_SET,
  ...CONTRACTIONS,
  // Common domain & academic words + doubled-consonant inflections
  'running', 'stopped', 'stopping', 'planned', 'planning', 'fitted', 'fitting',
  'dropped', 'dropping', 'logged', 'logging', 'tagged', 'tagging', 'mapped', 'mapping',
  'trimmed', 'trimming', 'stemmed', 'stemming', 'splitted', 'skipped', 'skipping',
  'getting', 'setting', 'putting', 'cutting', 'hitting', 'sitting', 'chatting',
  'bigger', 'biggest', 'hotter', 'hottest', 'thinner', 'thinnest',
  'children', 'men', 'women', 'mice', 'feet', 'teeth', 'geese', 'criteria', 'phenomena',
  'analyses', 'hypotheses', 'indices', 'matrices', 'theses', 'diagnoses',
  'ok', 'okay', 'hello', 'hi', 'bye', 'please', 'thanks', 'sorry', 'yes', 'no',
  'etc', 'eg', 'ie', 'vs', 'dr', 'mr', 'mrs', 'ms', 'prof', 'bs', 'ai', 'ml', 'nlp',
  'pos', 'tf', 'idf', 'tfidf', 'f1', 'roc', 'auc', 'api', 'url', 'cpu', 'gpu', 'ram',
  'ui', 'ux', 'cli', 'ide', 'sdk', 'json', 'csv', 'xml', 'sql', 'html', 'css',
  'pakistan', 'lahore', 'karachi', 'islamabad', 'urdu', 'english', 'colab', 'streamlit',
  'spacy', 'nltk', 'sklearn', 'pandas', 'numpy', 'matplotlib', 'seaborn', 'pytest',
]);

export const DICTIONARY_ARRAY = Array.from(DICTIONARY_SET);

// Higher-priority common words for ranking edit-distance spelling suggestions
export const HIGH_FREQUENCY_WORDS = new Set<string>([
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i', 'it', 'for', 'not',
  'on', 'with', 'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from',
  'they', 'we', 'say', 'her', 'she', 'or', 'an', 'will', 'my', 'one', 'all', 'would',
  'there', 'their', 'what', 'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which',
  'go', 'me', 'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know',
  'take', 'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see',
  'other', 'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think',
  'also', 'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way',
  'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us',
  'artificial', 'intelligence', 'university', 'natural', 'language', 'processing',
  'project', 'spelling', 'grammar', 'understand', 'analyze', 'student', 'sentence',
  'document', 'model', 'dataset', 'training', 'testing', 'evaluation', 'accuracy',
  'precision', 'recall', 'python', 'streamlit', 'book', 'read', 'write', 'check',
  'word', 'text', 'error', 'mistake', 'correct', 'correction', 'suggestion', 'system',
  'computer', 'machine', 'learning', 'algorithm', 'classification', 'tokenization',
]);
