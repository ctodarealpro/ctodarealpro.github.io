// Tema escuro do realce de código, com as cores da paleta do site.
export const ctoDaRealTheme = {
  name: 'cto-da-real',
  type: /** @type {const} */ ('dark'),
  colors: {
    'editor.background': '#1C1529',
    'editor.foreground': '#BFEFEE',
  },
  settings: [
    { settings: { background: '#1C1529', foreground: '#BFEFEE' } },
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: '#9E93B2', fontStyle: 'italic' },
    },
    {
      scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'keyword.operator.new'],
      settings: { foreground: '#F07AB8' },
    },
    {
      scope: ['string', 'string.quoted', 'markup.inline.raw'],
      settings: { foreground: '#D8BD88' },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.other', 'support.constant'],
      settings: { foreground: '#B9A0F0' },
    },
    {
      scope: ['entity.name.function', 'support.function', 'meta.function-call'],
      settings: { foreground: '#7FC0E0' },
    },
    {
      scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'],
      settings: { foreground: '#F2EDF7' },
    },
    {
      scope: ['variable', 'variable.other', 'meta.definition.variable'],
      settings: { foreground: '#DCD3E8' },
    },
    {
      scope: ['entity.name.tag', 'meta.tag'],
      settings: { foreground: '#F07AB8' },
    },
    {
      scope: ['entity.other.attribute-name', 'support.type.property-name', 'meta.object-literal.key'],
      settings: { foreground: '#BFEFEE' },
    },
    {
      scope: ['punctuation', 'meta.brace', 'keyword.operator'],
      settings: { foreground: '#C2B8D2' },
    },
  ],
};
