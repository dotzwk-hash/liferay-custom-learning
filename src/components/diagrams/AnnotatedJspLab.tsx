import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, BookOpen, ExternalLink, Layers, MousePointerClick } from 'lucide-react';
import type { AnnotatedJspLine, NodeTone } from '../../types/content';
import { Badge } from '../ui/Badge';
import './diagrams.css';

export interface AnnotatedJspLabProps {
  lines: AnnotatedJspLine[];
  onOpenApiRef?: (apiRefId: string) => void;
}

type TokenKind =
  | 'comment'
  | 'directive'
  | 'tag'
  | 'attr'
  | 'string'
  | 'expr'
  | 'keyword'
  | 'plain';

interface CodeToken {
  kind: TokenKind;
  text: string;
}

const JAVA_KEYWORDS = new Set([
  'if',
  'else',
  'for',
  'while',
  'return',
  'new',
  'true',
  'false',
  'null',
  'try',
  'catch',
  'boolean',
  'String',
  'int',
  'long',
  'final',
  'var',
]);

function isAnnotatedLine(line: AnnotatedJspLine): boolean {
  return Boolean(
    line.title ||
      line.explanation ||
      line.badge ||
      line.linkedFeature ||
      line.caution ||
      line.apiRefId,
  );
}

function getTone(tone?: NodeTone): NodeTone {
  return tone ?? 'ultramarine';
}

/**
 * Lightweight, safe React-only tokenizer for JSP/HTML/EL snippets.
 * Guarantees forward progress on every character and never uses HTML injection.
 */
function tokenizeJspLine(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;
  const n = code.length;

  const pushToken = (kind: TokenKind, text: string) => {
    if (!text) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.kind === kind) {
      prev.text += text;
    } else {
      tokens.push({ kind, text });
    }
  };

  while (i < n) {
    // JSP comment <%-- ... --%>
    if (code.startsWith('<%--', i)) {
      const end = code.indexOf('--%>', i + 4);
      const stop = end === -1 ? n : end + 4;
      pushToken('comment', code.slice(i, stop));
      i = stop;
      continue;
    }

    // HTML comment <!-- ... -->
    if (code.startsWith('<!--', i)) {
      const end = code.indexOf('-->', i + 4);
      const stop = end === -1 ? n : end + 3;
      pushToken('comment', code.slice(i, stop));
      i = stop;
      continue;
    }

    // JSP directive <%@ ... %>
    if (code.startsWith('<%@', i)) {
      const end = code.indexOf('%>', i + 3);
      const stop = end === -1 ? n : end + 2;
      pushToken('directive', code.slice(i, stop));
      i = stop;
      continue;
    }

    // JSP expression <%= ... %>
    if (code.startsWith('<%=', i)) {
      const end = code.indexOf('%>', i + 3);
      const stop = end === -1 ? n : end + 2;
      pushToken('expr', code.slice(i, stop));
      i = stop;
      continue;
    }

    // JSP scriptlet delimiter <% or %>
    if (code.startsWith('<%', i) || code.startsWith('%>', i)) {
      pushToken('directive', code.slice(i, i + 2));
      i += 2;
      continue;
    }

    // EL expression ${ ... }
    if (code.startsWith('${', i)) {
      const end = code.indexOf('}', i + 2);
      const stop = end === -1 ? n : end + 1;
      pushToken('expr', code.slice(i, stop));
      i = stop;
      continue;
    }

    // Quoted string literal
    const ch = code[i];
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < n && code[j] !== ch) {
        if (code[j] === '\\' && j + 1 < n) {
          j += 2;
        } else {
          j += 1;
        }
      }
      const stop = j < n ? j + 1 : n;
      pushToken('string', code.slice(i, stop));
      i = stop;
      continue;
    }

    // XML/JSP/HTML tag opening/closing name
    if (ch === '<') {
      const tagMatch = /^<\/?[A-Za-z][A-Za-z0-9:_-]*/.exec(code.slice(i));
      if (tagMatch) {
        pushToken('tag', tagMatch[0]);
        i += tagMatch[0].length;
        continue;
      }
      pushToken('tag', '<');
      i += 1;
      continue;
    }

    if (code.startsWith('/>', i)) {
      pushToken('tag', '/>');
      i += 2;
      continue;
    }

    if (ch === '>') {
      pushToken('tag', '>');
      i += 1;
      continue;
    }

    // Identifier / attribute / Java keyword
    const wordMatch = /^[A-Za-z_][A-Za-z0-9:_-]*/.exec(code.slice(i));
    if (wordMatch) {
      const word = wordMatch[0];
      const nextChar = code[i + word.length];
      if (nextChar === '=') {
        pushToken('attr', word);
      } else if (JAVA_KEYWORDS.has(word)) {
        pushToken('keyword', word);
      } else {
        pushToken('plain', word);
      }
      i += word.length;
      continue;
    }

    // Fallback single char
    pushToken('plain', ch);
    i += 1;
  }

  return tokens;
}

function renderTokenizedLine(code: string) {
  if (code.length === 0) {
    return <span className="tok-plain">{' '}</span>;
  }
  const tokens = tokenizeJspLine(code);
  return tokens.map((tok, idx) => (
    <span key={idx} className={`tok-${tok.kind}`}>
      {tok.text}
    </span>
  ));
}

export function AnnotatedJspLab({ lines, onOpenApiRef }: AnnotatedJspLabProps) {
  const annotatedLines = useMemo(() => lines.filter(isAnnotatedLine), [lines]);
  const lineKey = useMemo(
    () => annotatedLines.map((l) => `${l.lineNo}:${l.title ?? ''}`).join('|'),
    [annotatedLines],
  );

  const [selectedLineNo, setSelectedLineNo] = useState<number | null>(
    () => annotatedLines[0]?.lineNo ?? null,
  );
  const buttonRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  useEffect(() => {
    setSelectedLineNo((prev) => {
      if (prev !== null && annotatedLines.some((l) => l.lineNo === prev)) {
        return prev;
      }
      return annotatedLines[0]?.lineNo ?? null;
    });
  }, [lineKey, annotatedLines]);

  const selectedLine = useMemo(() => {
    if (selectedLineNo === null) return annotatedLines[0] ?? null;
    return annotatedLines.find((l) => l.lineNo === selectedLineNo) ?? annotatedLines[0] ?? null;
  }, [annotatedLines, selectedLineNo]);

  const handleAnnotatedKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentLineNo: number) => {
    if (annotatedLines.length <= 1) return;
    const idx = annotatedLines.findIndex((l) => l.lineNo === currentLineNo);
    if (idx === -1) return;

    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % annotatedLines.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + annotatedLines.length) % annotatedLines.length;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const target = annotatedLines[nextIdx];
      setSelectedLineNo(target.lineNo);
      buttonRefs.current.get(target.lineNo)?.focus();
    }
  };

  if (lines.length === 0) {
    return (
      <div className="diagram-empty">
        表示できるJSPコード行がありません。
      </div>
    );
  }

  const selectedTone = getTone(selectedLine?.tone);

  return (
    <div className="ajsp-lab" role="region" aria-label="注釈付きJSPコードラボ">
      {/* Left pane: dark navy JSP code */}
      <div className="ajsp-code-pane">
        <div className="ajsp-code-toolbar">
          <span className="ajsp-toolbar-dots">
            <span className="ajsp-dot" style={{ background: '#ec1e79' }} aria-hidden="true" />
            <span className="ajsp-dot" style={{ background: '#84cc16' }} aria-hidden="true" />
            <span className="ajsp-dot" style={{ background: '#6086ff' }} aria-hidden="true" />
            <span style={{ marginLeft: 4 }}>Annotated JSP View</span>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <MousePointerClick size={13} aria-hidden="true" />
            マーカー行をクリック（↑↓キー移動可）
          </span>
        </div>

        <div className="ajsp-code-scroll">
          {lines.map((line) => {
            const annotated = isAnnotatedLine(line);
            const tone = getTone(line.tone);
            const isSelected = annotated && selectedLine?.lineNo === line.lineNo;

            if (!annotated) {
              return (
                <div className="ajsp-line-row" key={line.lineNo}>
                  <span className="ajsp-line-no" aria-hidden="true">
                    {line.lineNo}
                  </span>
                  <code className="ajsp-line-code">{renderTokenizedLine(line.code)}</code>
                  <span aria-hidden="true" />
                </div>
              );
            }

            return (
              <button
                key={line.lineNo}
                ref={(el) => {
                  if (el) {
                    buttonRefs.current.set(line.lineNo, el);
                  } else {
                    buttonRefs.current.delete(line.lineNo);
                  }
                }}
                type="button"
                className={`ajsp-line-row ajsp-line-row--interactive tone-${tone}${
                  isSelected ? ' is-selected' : ''
                }`}
                aria-pressed={isSelected}
                aria-label={`${line.lineNo}行目: ${line.title ?? line.badge ?? '解説を見る'}`}
                onClick={() => setSelectedLineNo(line.lineNo)}
                onKeyDown={(e) => handleAnnotatedKeyDown(e, line.lineNo)}
              >
                <span className="ajsp-line-no" aria-hidden="true">
                  {line.lineNo}
                </span>
                <code className="ajsp-line-code">{renderTokenizedLine(line.code)}</code>
                <span className={`ajsp-line-marker tone-${tone}`}>
                  <span className="ajsp-line-marker-dot" aria-hidden="true" />
                  {line.badge ?? `L${line.lineNo}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right pane: Inspector card */}
      <div className={`ajsp-inspector tone-${selectedTone}`} aria-live="polite">
        {selectedLine ? (
          <>
            <div className="ajsp-inspector-head">
              <span className="ajsp-line-pill">LINE {selectedLine.lineNo}</span>
              {selectedLine.badge && <Badge tone={selectedTone}>{selectedLine.badge}</Badge>}
            </div>

            <h4 className="ajsp-inspector-title">
              {selectedLine.title ?? `${selectedLine.lineNo}行目のポイント解説`}
            </h4>

            <code className="ajsp-snippet-preview">
              {renderTokenizedLine(selectedLine.code.trim())}
            </code>

            {selectedLine.explanation && (
              <p className="ajsp-explanation">{selectedLine.explanation}</p>
            )}

            {selectedLine.linkedFeature && (
              <div className="ajsp-feature-card">
                <span className="ajsp-feature-label">
                  <Layers size={14} aria-hidden="true" />
                  関連するLiferay機能
                </span>
                <p className="ajsp-feature-text">{selectedLine.linkedFeature}</p>
              </div>
            )}

            {selectedLine.caution && (
              <div className="ajsp-caution-box" role="note">
                <span className="ajsp-caution-label">
                  <AlertTriangle size={14} aria-hidden="true" />
                  実務での注意点
                </span>
                <p className="ajsp-caution-text">{selectedLine.caution}</p>
              </div>
            )}

            {selectedLine.apiRefId && (
              <div className="ajsp-api-action">
                {onOpenApiRef ? (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onOpenApiRef(selectedLine.apiRefId as string)}
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    API辞書で詳しく見る
                    <ExternalLink size={13} aria-hidden="true" />
                  </button>
                ) : (
                  <Link
                    to={`/reference?focus=${encodeURIComponent(selectedLine.apiRefId)}`}
                    className="btn btn-primary btn-sm"
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    API辞書で詳しく見る
                    <ExternalLink size={13} aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="diagram-empty">
            このコードには注釈付きマーカー行がありません。
          </div>
        )}
      </div>
    </div>
  );
}
