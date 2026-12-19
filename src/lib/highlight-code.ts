import type { Element, ElementContent, Root } from 'hast';
import { toText } from 'hast-util-to-text';
import { rehype } from 'rehype';
import { bundledLanguages, codeToHast, type BundledLanguage } from 'shiki';
import { visit } from 'unist-util-visit';

/** 言語ラベルに出す名前。ここにない言語は class の値（`language-xxx` の xxx）をそのまま出す */
const LANGUAGE_LABELS: Record<string, string> = {
  bash: 'Bash',
  css: 'CSS',
  html: 'HTML',
  javascript: 'JavaScript',
  js: 'JavaScript',
  json: 'JSON',
  jsx: 'JSX',
  scss: 'SCSS',
  sh: 'Shell',
  shell: 'Shell',
  ts: 'TypeScript',
  tsx: 'TSX',
  typescript: 'TypeScript',
  yaml: 'YAML',
};

const LANGUAGE_CLASS_PREFIX = 'language-';

/** microCMS のリッチエディタは、言語を `<code class="language-typescript">` の形で付ける */
function getLanguage(code: Element): string | undefined {
  const className = code.properties.className;
  if (!Array.isArray(className)) return undefined;

  const languageClass = className.find(
    (name): name is string => typeof name === 'string' && name.startsWith(LANGUAGE_CLASS_PREFIX),
  );
  return languageClass?.slice(LANGUAGE_CLASS_PREFIX.length);
}

function isBundledLanguage(language: string): language is BundledLanguage {
  return language in bundledLanguages;
}

function isCodeElement(node: ElementContent): node is Element {
  return node.type === 'element' && node.tagName === 'code';
}

interface CodeBlock {
  parent: Root | Element;
  index: number;
  code: Element;
}

/**
 * 記事本文の HTML にあるコードブロックを、ビルド時に Shiki でハイライトする。
 *
 * 色はライト・ダーク両方を `--shiki-light` / `--shiki-dark` の CSS 変数で埋め込み、
 * どちらを使うかは src/styles/prose.css が決める。
 */
export async function highlightCode(html: string): Promise<string> {
  const processor = rehype().data('settings', { fragment: true });
  const tree = processor.parse(html);

  // visit は同期的にしか回せないので、先に対象を集めてからまとめて置き換える
  const blocks: CodeBlock[] = [];
  visit(tree, 'element', (node, index, parent) => {
    if (node.tagName !== 'pre' || parent === undefined || index === undefined) return;

    const code = node.children.find(isCodeElement);
    if (code) blocks.push({ parent, index, code });
  });

  for (const { parent, index, code } of blocks) {
    const language = getLanguage(code);
    // 末尾の改行を残すと、最後に空の行ができる
    const source = toText(code, { whitespace: 'pre' }).replace(/\n$/, '');

    const highlighted = await codeToHast(source, {
      lang: language !== undefined && isBundledLanguage(language) ? language : 'text',
      themes: { light: 'github-light', dark: 'github-dark' },
      // 既定の色を style に直接書かせず、CSS 変数だけにする
      defaultColor: false,
      transformers: [
        {
          pre(pre) {
            if (language !== undefined) {
              pre.properties['dataLanguage'] = LANGUAGE_LABELS[language] ?? language;
            }
          },
        },
      ],
    });

    const [pre] = highlighted.children;
    if (pre?.type === 'element') parent.children[index] = pre;
  }

  return processor.stringify(tree);
}
