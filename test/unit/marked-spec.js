var marked = require('../../lib/marked.js');

describe('Test heading ID functionality', function() {
  it('should add id attribute by default', function() {
    var renderer = new marked.Renderer(marked.defaults);
    var header = renderer.heading('test', 1, 'test');
    expect(header).toBe('<h1 id="test">test</h1>\n');
  });

  it('should NOT add id attribute when options set false', function() {
    var renderer = new marked.Renderer({ headerIds: false });
    var header = renderer.heading('test', 1, 'test');
    expect(header).toBe('<h1>test</h1>\n');
  });
});

describe('Test paragraph token type', function () {
  it('should use the "paragraph" type on top level', function () {
    const md = 'A Paragraph.\n\n> A blockquote\n\n- list item\n';

    const tokens = marked.lexer(md);

    expect(tokens[0].type).toBe('paragraph');
    expect(tokens[3].type).toBe('paragraph');
    expect(tokens[7].type).toBe('text');
  });
});

describe('Adjacent lists of different marker type', function () {
  // A bullet list immediately followed by an ordered list (or vice versa)
  // must render as two separate lists regardless of the number of blank
  // lines between them, matching CommonMark/GFM. Previously this only worked
  // with two blank lines (or the non-default `smartLists` option).
  var expected = '<ul>\n<li>test</li>\n<li>test</li>\n<li>test</li>\n</ul>\n'
    + '<ol>\n<li>test</li>\n<li>test</li>\n<li>test</li>\n</ol>\n';

  it('should split with no blank line between them', function () {
    var md = '- test\n- test\n- test\n1. test\n2. test\n3. test';
    expect(marked(md)).toBe(expected);
  });

  it('should split with one blank line between them', function () {
    var md = '- test\n- test\n- test\n\n1. test\n2. test\n3. test';
    expect(marked(md)).toBe(expected);
  });

  it('should split with two blank lines between them', function () {
    var md = '- test\n- test\n- test\n\n\n1. test\n2. test\n3. test';
    expect(marked(md)).toBe(expected);
  });

  it('should split an ordered list followed by a bullet list', function () {
    var md = '1. test\n2. test\n- test\n- test';
    expect(marked(md)).toBe('<ol>\n<li>test</li>\n<li>test</li>\n</ol>\n'
      + '<ul>\n<li>test</li>\n<li>test</li>\n</ul>\n');
  });

  it('should not split a same-family bullet-char change without smartLists', function () {
    var md = '- test\n- test\n* test\n* test';
    expect(marked(md)).toBe('<ul>\n<li>test</li>\n<li>test</li>\n<li>test</li>\n<li>test</li>\n</ul>\n');
  });
});
