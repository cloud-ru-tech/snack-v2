const AI_COMPONENTS = {
  fileKey: 'tCbbB5RUGyJeBRtjF3dt4d',
  fileName: 'AI-COMPONENTS',
} as const;
const HISTORY_LINE = {
  fileKey: '4rFAtPzbWZo9wpI3NQ9zNm',
  fileName: 'History-Line',
} as const;
const TOOL_ELEMENTS = { ...AI_COMPONENTS, nodeId: '7217-4865' } as const;
const SUGGESTION = { fileKey: 'xyt50YombioBmxXoep8dCA', fileName: 'Suggestion' } as const;
const FEEDBACK = { fileKey: 'Z25uBiFvsSdywrQC03H4vj', fileName: '-Feedback-' } as const;
const INPUT_SPEC = {
  fileKey: 'UrThvQIUarqTZr59TD8ZF9',
  fileName: 'Input-Specification',
} as const;

export const AI_FIGMA_NODES = {
  'ai-attachment': { ...INPUT_SPEC, nodeId: '11037-21756' }, // ai-attachment → Attachment
  'ai-button-chevron': { ...AI_COMPONENTS, nodeId: '7247-7715' }, // ai-button-chevron → ButtonChevron
  'ai-button-giga': {
    _: { fileKey: 'xyt50YombioBmxXoep8dCA', fileName: 'Suggestion', nodeId: '13566-16104' },
    outline: { fileKey: 'xyt50YombioBmxXoep8dCA', fileName: 'Suggestion', nodeId: '13566-16105' },
    function: { fileKey: 'xyt50YombioBmxXoep8dCA', fileName: 'Suggestion', nodeId: '13566-16106' },
    mama: { fileKey: 'xyt50YombioBmxXoep8dCA', fileName: 'Suggestion', nodeId: '13566-16107' },
  }, // ai-button-giga → Button Giga в рабочей ветке Suggestion

  'ai-button-close': { ...INPUT_SPEC, nodeId: '11068-15848' }, // ai-button-close → Button Close
  'ai-feedback': { ...FEEDBACK, nodeId: '17646-16763' }, // ai-feedback → dislike
  'ai-button-controls': { ...INPUT_SPEC, nodeId: '11073-21939' }, // ai-button-controls → ButtonControls
  'ai-pager': { ...AI_COMPONENTS, nodeId: '16689-32067' }, // ai-pager → Pager
  'ai-field-input': { ...INPUT_SPEC, nodeId: '11147-31864' }, // ai-field-input → Input
  'ai-card': { ...AI_COMPONENTS, nodeId: '6081-3818' }, // ai-card → Card / Generative
  'ai-chain-of-thoughts': {
    _: { ...AI_COMPONENTS, nodeId: '7099-3584' }, // Chain Of Thoughts
    'ai-chain-of-thoughts-headline': { ...AI_COMPONENTS, nodeId: '7099-3365' }, // Chain Of Thoughts Headline
  },
  'ai-code-diff': { ...HISTORY_LINE, nodeId: '14388-1655' }, // ai-code-diff → Code Diff
  'ai-history-line': {
    _: { ...HISTORY_LINE, nodeId: '14381-3849' },
    'ai-history-line': { ...HISTORY_LINE, nodeId: '14381-3849' },
    request: { ...HISTORY_LINE, nodeId: '14396-5777' },
    accordion: { ...HISTORY_LINE, nodeId: '14388-1627' },
    checkpoint: { ...HISTORY_LINE, nodeId: '14396-5786' },
  },
  'ai-icon-giga': { ...AI_COMPONENTS, nodeId: '7404-40182' }, // ai-icon-giga → Icon Giga
  'ai-reasoning': { ...AI_COMPONENTS, nodeId: '7250-14770' }, // ai-reasoning → Reasoning
  'ai-queue': { ...AI_COMPONENTS, nodeId: '7099-4119' }, // ai-queue → Queue
  'ai-shimmer': { ...AI_COMPONENTS, nodeId: '7466-4447' }, // ai-shimmer → Shimmer
  'ai-suggestion': {
    _: { ...AI_COMPONENTS, nodeId: '6450-3666' }, // ai-suggestion → Suggestion / Simple
    'ai-suggestion': { ...AI_COMPONENTS, nodeId: '6450-3666' },
    'ai-suggestion-parent': { ...AI_COMPONENTS, nodeId: '6467-21511' }, // Suggestion / Parent
  },
  'ai-suggestion-panel': { ...SUGGESTION, nodeId: '13941-18275' }, // ai-suggestion-panel → Suggestion / Panel
  'ai-field-banner': { ...AI_COMPONENTS, nodeId: '7335-6317' }, // ai-field-banner → Field Banner
  'ai-tool': {
    _: { ...AI_COMPONENTS, nodeId: '7099-3606' }, // ai-tool → Tool (component set)
    'ai-tool': { ...AI_COMPONENTS, nodeId: '7099-3606' }, // AiTool → Tool
    'ai-tool-simple': { ...AI_COMPONENTS, nodeId: '7247-11350' }, // AiToolSimple → Tool Simple
    'ai-tool-array': TOOL_ELEMENTS,
    'ai-tool-badge': TOOL_ELEMENTS,
    'ai-tool-details': TOOL_ELEMENTS,
    'ai-tool-details-label': TOOL_ELEMENTS,
    'ai-tool-icon': TOOL_ELEMENTS,
    'ai-tool-key-value': TOOL_ELEMENTS,
    'ai-tool-object': TOOL_ELEMENTS,
    'ai-tool-status': TOOL_ELEMENTS,
    'ai-tool-text': TOOL_ELEMENTS,
  },
  'ai-field-notice': { ...AI_COMPONENTS, nodeId: '7099-3727' }, // ai-field-notice → Field Notice
  'ai-field-request': { ...AI_COMPONENTS, nodeId: '11403-37767' }, // ai-field-request → Field Request
} as const;
