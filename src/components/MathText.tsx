import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'inline-math'; value: string }
  | { type: 'display-math'; value: string };

/**
 * Memecah teks campuran (narasi Indonesia + **bold** + $...$ + $$...$$)
 * agar dirender aman menggunakan KaTeX tanpa injection HTML mentah.
 */
function parseSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  // Urutan token: display math $$...$$, inline math $...$, bold **...**
  const pattern = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      segments.push({ type: 'display-math', value: token.slice(2, -2).trim() });
    } else if (token.startsWith('$') && token.endsWith('$')) {
      segments.push({ type: 'inline-math', value: token.slice(1, -1).trim() });
    } else if (token.startsWith('**') && token.endsWith('**')) {
      segments.push({ type: 'bold', value: token.slice(2, -2) });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return segments;
}

function renderKatexHtml(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
    });
  } catch {
    return expr;
  }
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const lines = useMemo(() => text.split('\n'), [text]);

  return (
    <span className={`math-prose ${className}`}>
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        const isBullet = trimmed.startsWith('- ');
        const contentLine = isBullet ? trimmed.slice(2) : line;
        const segments = parseSegments(contentLine);

        const rendered = segments.map((seg, segIdx) => {
          if (seg.type === 'display-math') {
            return (
              <span
                key={segIdx}
                className="block my-2.5 overflow-x-auto py-1 text-center"
                dangerouslySetInnerHTML={{ __html: renderKatexHtml(seg.value, true) }}
              />
            );
          }
          if (seg.type === 'inline-math') {
            return (
              <span
                key={segIdx}
                className="inline-block align-middle mx-[1px]"
                dangerouslySetInnerHTML={{ __html: renderKatexHtml(seg.value, false) }}
              />
            );
          }
          if (seg.type === 'bold') {
            const innerSegments = parseSegments(seg.value);
            return (
              <strong key={segIdx} className="font-semibold text-[#0b1736]">
                {innerSegments.map((inner, innerIdx) =>
                  inner.type === 'inline-math' ? (
                    <span
                      key={innerIdx}
                      className="inline-block align-middle mx-[1px]"
                      dangerouslySetInnerHTML={{ __html: renderKatexHtml(inner.value, false) }}
                    />
                  ) : (
                    <React.Fragment key={innerIdx}>{inner.value}</React.Fragment>
                  )
                )}
              </strong>
            );
          }
          return <React.Fragment key={segIdx}>{seg.value}</React.Fragment>;
        });

        if (isBullet) {
          return (
            <span key={lineIdx} className="flex items-start gap-2.5 mt-1.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
              />
              <span className="flex-1">{rendered}</span>
            </span>
          );
        }

        return (
          <React.Fragment key={lineIdx}>
            {rendered}
            {lineIdx < lines.length - 1 && !trimmed.startsWith('$$') && <br />}
          </React.Fragment>
        );
      })}
    </span>
  );
};
