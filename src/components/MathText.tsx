import React from 'react';
import katex from 'katex';
import { cn } from '../utils/cn';

interface MathTextProps {
  text: string;
  className?: string;
}

interface TextSegment {
  type: 'text' | 'inline-math' | 'display-math';
  content: string;
}

/**
 * Splits a string into plain text, inline $...$ math, and display $$...$$ math
 * without breaking on escaped dollar signs (\$).
 */
function parseMathSegments(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let i = 0;
  let buffer = '';

  const flushBuffer = () => {
    if (buffer.length > 0) {
      segments.push({ type: 'text', content: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    // Handle escaped \$
    if (input[i] === '\\' && input[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }

    // Handle display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      let end = i + 2;
      let found = false;
      while (end < input.length) {
        if (input[end] === '\\' && input[end + 1] === '$') {
          end += 2;
          continue;
        }
        if (input[end] === '$' && input[end + 1] === '$') {
          found = true;
          break;
        }
        end += 1;
      }
      if (found) {
        flushBuffer();
        segments.push({
          type: 'display-math',
          content: input.slice(i + 2, end).trim(),
        });
        i = end + 2;
        continue;
      }
    }

    // Handle inline math $...$
    if (input[i] === '$') {
      let end = i + 1;
      let found = false;
      while (end < input.length) {
        if (input[end] === '\\' && input[end + 1] === '$') {
          end += 2;
          continue;
        }
        if (input[end] === '$') {
          found = true;
          break;
        }
        if (input[end] === '\n') {
          // Do not span inline math across raw newlines accidentally
          break;
        }
        end += 1;
      }
      if (found && end > i + 1) {
        flushBuffer();
        segments.push({
          type: 'inline-math',
          content: input.slice(i + 1, end),
        });
        i = end + 1;
        continue;
      }
    }

    buffer += input[i];
    i += 1;
  }

  flushBuffer();
  return segments;
}

/**
 * Renders lightweight inline markdown (**bold**, `code`) inside plain text segments.
 */
function renderInlineFormatting(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={key} className="font-semibold text-stone-900 dark:text-stone-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={key}
          className="font-mono-code rounded bg-stone-100 px-1.5 py-0.5 text-[0.875em] text-stone-800 dark:bg-stone-800 dark:text-stone-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

function renderKatex(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return expr;
  }
}

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  // Split into paragraphs separated by blank lines
  const blocks = text.split(/\n{2,}/);

  return (
    <div className={cn('space-y-3 text-pretty leading-relaxed', className)}>
      {blocks.map((block, blockIdx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // If the entire block is a single display math equation
        if (
          trimmed.startsWith('$$') &&
          trimmed.endsWith('$$') &&
          trimmed.indexOf('$$', 2) === trimmed.length - 2
        ) {
          const expr = trimmed.slice(2, -2).trim();
          return (
            <div
              key={blockIdx}
              className="my-2 overflow-x-auto py-1 text-center"
              dangerouslySetInnerHTML={{ __html: renderKatex(expr, true) }}
            />
          );
        }

        // Handle bulleted lines inside a block cleanly
        const lines = block.split('\n');
        const isList = lines.every((line) => /^\s*[-*]\s+/.test(line) || line.trim() === '');

        if (isList && lines.some((l) => /^\s*[-*]\s+/.test(l))) {
          return (
            <ul key={blockIdx} className="list-disc space-y-1.5 pl-5">
              {lines
                .filter((l) => l.trim().length > 0)
                .map((line, lineIdx) => {
                  const cleanLine = line.replace(/^\s*[-*]\s+/, '');
                  const segments = parseMathSegments(cleanLine);
                  return (
                    <li key={lineIdx}>
                      {segments.map((seg, segIdx) => {
                        if (seg.type === 'inline-math') {
                          return (
                            <span
                              key={segIdx}
                              dangerouslySetInnerHTML={{
                                __html: renderKatex(seg.content, false),
                              }}
                            />
                          );
                        }
                        if (seg.type === 'display-math') {
                          return (
                            <span
                              key={segIdx}
                              className="block my-2 overflow-x-auto text-center"
                              dangerouslySetInnerHTML={{
                                __html: renderKatex(seg.content, true),
                              }}
                            />
                          );
                        }
                        return (
                          <React.Fragment key={segIdx}>
                            {renderInlineFormatting(seg.content, `${blockIdx}-${lineIdx}-${segIdx}`)}
                          </React.Fragment>
                        );
                      })}
                    </li>
                  );
                })}
            </ul>
          );
        }

        // Standard paragraph (preserve single line breaks cleanly as spaces or <br/>)
        const segments = parseMathSegments(trimmed);
        return (
          <p key={blockIdx}>
            {segments.map((seg, segIdx) => {
              if (seg.type === 'display-math') {
                return (
                  <span
                    key={segIdx}
                    className="block my-2 overflow-x-auto text-center"
                    dangerouslySetInnerHTML={{
                      __html: renderKatex(seg.content, true),
                    }}
                  />
                );
              }
              if (seg.type === 'inline-math') {
                return (
                  <span
                    key={segIdx}
                    dangerouslySetInnerHTML={{
                      __html: renderKatex(seg.content, false),
                    }}
                  />
                );
              }
              const subLines = seg.content.split('\n');
              return (
                <React.Fragment key={segIdx}>
                  {subLines.map((subLine, subIdx) => (
                    <React.Fragment key={subIdx}>
                      {subIdx > 0 && <br />}
                      {renderInlineFormatting(subLine, `${blockIdx}-${segIdx}-${subIdx}`)}
                    </React.Fragment>
                  ))}
                </React.Fragment>
              );
            })}
          </p>
        );
      })}
    </div>
  );
};
