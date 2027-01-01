import fs from 'fs-extra';
import { trimInlineCode } from '../src/utils.js';

describe('trimInlineCode', () => {
  it('trims padded inline code and leaves fenced blocks alone', () => {
    const fence = '```bash\nnpm ci\necho `  date  `\n```\n';
    expect(trimInlineCode(`# T\n\n${fence}\nUse \`  foo  \` and \` bar\` now.\n`)).toBe(
      `# T\n\n${fence}\nUse \`foo\` and \`bar\` now.\n`,
    );
  });

  it('trims text that touches a fence', () => {
    expect(trimInlineCode('Run ` a `:\n```\n` b `\n```\nthen ` c `')).toBe(
      'Run `a`:\n```\n` b `\n```\nthen `c`',
    );
  });

  it.each([
    ['text between spans', 'Run `a` or `b` with `c`.'],
    ['tilde fence', '~~~\n` x `\n~~~'],
    ['longer fence around a shorter one', '````md\n```\n` x `\n```\n` y `\n````'],
    ['fence in a list', '- ```\n  ` x `\n  ```'],
    ['list marker before backticks inside a fence', '```md\n- ```\n` x `\n```'],
    ['unclosed fence', '```\n` x `\n'],
    ['CRLF fence', '```sh\r\n` x `\r\n```\r\n'],
    ['multi-backtick span', 'Use `` ` `` or ``  a  ``.'],
    ['span holding backticks', 'Use ` `` ` here.'],
    ['blank span', 'A `  ` span.'],
    ['span wrapped over lines', '`foo\nbar` and `baz\nqux`'],
    ['stray backtick', 'A ` stray and `b` here.'],
    ['escaped backticks', 'Type \\` foo \\` here.'],
  ])('does not change: %s', (_name, markdown) => {
    expect(trimInlineCode(markdown)).toBe(markdown);
  });

  it('does not change the project README', async () => {
    const readme = await fs.readFile('README.md', 'utf-8');
    expect(trimInlineCode(readme)).toBe(readme);
  });
});
