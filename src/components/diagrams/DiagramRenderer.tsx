import { useEffect, useId, useMemo, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  MousePointerClick,
} from 'lucide-react';
import type {
  AnnotatedJspLine,
  DiagramItem,
  DiagramType,
  NodeTone,
} from '../../types/content';
import { Badge } from '../ui/Badge';
import { AnnotatedJspLab } from './AnnotatedJspLab';
import './diagrams.css';

export interface DiagramRendererProps {
  type: DiagramType;
  title: string;
  caption?: string;
  items: DiagramItem[];
  annotatedJspLines?: AnnotatedJspLine[];
  onOpenApiRef?: (apiRefId: string) => void;
}

interface TonePalette {
  stroke: string;
  fill: string;
  fillActive: string;
  text: string;
  badgeBg: string;
}

const TONE_PALETTES: Record<NodeTone, TonePalette> = {
  ultramarine: {
    stroke: '#1F3C9A',
    fill: '#E9EEF9',
    fillActive: '#D4DEF5',
    text: '#14266B',
    badgeBg: '#1F3C9A',
  },
  peridot: {
    stroke: '#65A30D',
    fill: '#F2FCE2',
    fillActive: '#E2F7C0',
    text: '#3F6212',
    badgeBg: '#84CC16',
  },
  pink: {
    stroke: '#EC1E79',
    fill: '#FDE7F1',
    fillActive: '#FAD0E3',
    text: '#BE185D',
    badgeBg: '#EC1E79',
  },
  neutral: {
    stroke: '#525B76',
    fill: '#F1F4FB',
    fillActive: '#E2E7F4',
    text: '#343C56',
    badgeBg: '#525B76',
  },
};

function resolveTone(tone?: NodeTone, fallbackIdx = 0): NodeTone {
  if (tone) return tone;
  const cycle: NodeTone[] = ['ultramarine', 'peridot', 'pink', 'neutral'];
  return cycle[fallbackIdx % cycle.length];
}

function truncateLabel(text: string, maxLen: number): string {
  return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;
}

function handleSvgKeyDown(
  e: KeyboardEvent<SVGGElement>,
  onSelect: () => void,
) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onSelect();
  }
}

interface CommonViewProps {
  items: DiagramItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  idPrefix: string;
}

/* ---------- Reusable HTML Node Button ---------- */
function DiagramNodeCard({
  item,
  index,
  selected,
  onSelect,
  className = '',
  leading,
}: {
  item: DiagramItem;
  index: number;
  selected: boolean;
  onSelect: (id: string) => void;
  className?: string;
  leading?: ReactNode;
}) {
  const tone = resolveTone(item.tone, index);
  return (
    <button
      type="button"
      className={`dg-node tone-${tone}${selected ? ' is-selected' : ''} ${className}`.trim()}
      aria-pressed={selected}
      onClick={() => onSelect(item.id)}
      onMouseEnter={() => onSelect(item.id)}
      onFocus={() => onSelect(item.id)}
    >
      <span className="dg-node-top">
        {leading ?? <span className="dg-node-dot" aria-hidden="true" />}
        {item.badge && <span className="dg-node-badge">{item.badge}</span>}
      </span>
      <span className="dg-node-label">{item.label}</span>
      {item.sublabel && <span className="dg-node-sub">{item.sublabel}</span>}
    </button>
  );
}

/* ---------- Quick Selector Pill Strip ---------- */
function PillSelectorStrip({
  items,
  selectedId,
  onSelect,
}: {
  items: DiagramItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="dg-pill-strip" aria-label="図解ノード選択ボタン">
      {items.map((item, idx) => {
        const tone = resolveTone(item.tone, idx);
        const selected = item.id === selectedId;
        return (
          <button
            key={item.id}
            type="button"
            className={`dg-pill-btn tone-${tone}${selected ? ' is-selected' : ''}`}
            aria-pressed={selected}
            onClick={() => onSelect(item.id)}
            onMouseEnter={() => onSelect(item.id)}
            onFocus={() => onSelect(item.id)}
          >
            <span className="dg-node-dot" aria-hidden="true" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- 1. Comparison ---------- */
function ComparisonDiagram({ items, selectedId, onSelect }: CommonViewProps) {
  const { leftTitle, rightTitle, leftItems, rightItems } = useMemo(() => {
    const groups: string[] = [];
    for (const item of items) {
      if (item.group && !groups.includes(item.group)) {
        groups.push(item.group);
      }
    }
    if (groups.length >= 2) {
      const g0 = groups[0];
      const left = items.filter((it) => it.group === g0);
      const right = items.filter((it) => it.group !== g0);
      return {
        leftTitle: g0,
        rightTitle: groups.slice(1).join(' / '),
        leftItems: left,
        rightItems: right,
      };
    }
    const mid = Math.ceil(items.length / 2);
    return {
      leftTitle: 'アプローチ A / 従来',
      rightTitle: 'アプローチ B / 推奨・比較対象',
      leftItems: items.slice(0, mid),
      rightItems: items.slice(mid),
    };
  }, [items]);

  return (
    <div className="dg-comparison">
      <div className="dg-comp-col dg-comp-col--left">
        <p className="dg-comp-col-title">{leftTitle}</p>
        {leftItems.map((item) => {
          const origIdx = items.indexOf(item);
          return (
            <DiagramNodeCard
              key={item.id}
              item={item}
              index={origIdx}
              selected={item.id === selectedId}
              onSelect={onSelect}
            />
          );
        })}
      </div>

      <div className="dg-comp-vs" aria-hidden="true">
        <svg viewBox="0 0 56 120" fill="none">
          <line x1="28" y1="6" x2="28" y2="38" stroke="#C9D5F0" strokeWidth="2.5" strokeDasharray="4 4" />
          <line x1="28" y1="82" x2="28" y2="114" stroke="#F8B7D4" strokeWidth="2.5" strokeDasharray="4 4" />
          <polygon points="10,60 18,54 18,66" fill="#1F3C9A" />
          <polygon points="46,60 38,54 38,66" fill="#EC1E79" />
          <circle cx="28" cy="60" r="18" fill="#14266B" />
          <text
            x="28"
            y="64"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.06em"
          >
            VS
          </text>
        </svg>
      </div>

      <div className="dg-comp-col dg-comp-col--right">
        <p className="dg-comp-col-title">{rightTitle}</p>
        {rightItems.map((item) => {
          const origIdx = items.indexOf(item);
          return (
            <DiagramNodeCard
              key={item.id}
              item={item}
              index={origIdx}
              selected={item.id === selectedId}
              onSelect={onSelect}
            />
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 2. Pipeline ---------- */
function PipelineDiagram({ items, selectedId, onSelect }: CommonViewProps) {
  return (
    <div className="dg-pipeline">
      {items.map((item, idx) => (
        <div
          key={item.id}
          style={{
            display: 'contents',
          }}
        >
          <div className="dg-pipe-step">
            <DiagramNodeCard
              item={item}
              index={idx}
              selected={item.id === selectedId}
              onSelect={onSelect}
              leading={<span className="dg-pipe-num">{idx + 1}</span>}
            />
          </div>
          {idx < items.length - 1 && (
            <div className="dg-pipe-arrow" aria-hidden="true">
              <svg viewBox="0 0 28 24" width="28" height="24" fill="none">
                <path
                  d="M2 12H22M22 12L15 5M22 12L15 19"
                  stroke="#1F3C9A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- 3. Layers ---------- */
function LayersDiagram({ items, selectedId, onSelect }: CommonViewProps) {
  const ordered = useMemo(() => {
    return items
      .map((item, origIdx) => ({ item, origIdx }))
      .sort((a, b) => {
        if (a.item.level !== undefined && b.item.level !== undefined) {
          return a.item.level - b.item.level;
        }
        return a.origIdx - b.origIdx;
      });
  }, [items]);

  return (
    <div className="dg-layers">
      {ordered.map(({ item, origIdx }, visualIdx) => {
        const tone = resolveTone(item.tone, origIdx);
        const levelNum = item.level ?? visualIdx + 1;
        const insetPx = Math.min(visualIdx * 10, 40);
        return (
          <div
            key={item.id}
            className={`dg-layer-row tone-${tone}`}
            style={{ paddingLeft: insetPx }}
          >
            <div className="dg-layer-level" aria-hidden="true">
              <span style={{ fontSize: '0.62rem', opacity: 0.78 }}>LAYER</span>
              <span>{levelNum}</span>
            </div>
            <DiagramNodeCard
              item={item}
              index={origIdx}
              selected={item.id === selectedId}
              onSelect={onSelect}
              className="dg-layer-band"
            />
          </div>
        );
      })}
    </div>
  );
}

/* ---------- 4. Venn / Concentric Rings SVG ---------- */
function VennDiagram({ items, selectedId, onSelect }: CommonViewProps) {
  const count = items.length;

  const renderSvgContent = () => {
    if (count === 1) {
      const it = items[0];
      const pal = TONE_PALETTES[resolveTone(it.tone, 0)];
      const selected = it.id === selectedId;
      return (
        <g
          className="dg-svg-hit"
          role="button"
          tabIndex={0}
          aria-pressed={selected}
          aria-label={it.label}
          onClick={() => onSelect(it.id)}
          onMouseEnter={() => onSelect(it.id)}
          onFocus={() => onSelect(it.id)}
          onKeyDown={(e) => handleSvgKeyDown(e, () => onSelect(it.id))}
        >
          <title>{it.label}</title>
          <circle
            className="dg-svg-shape"
            cx={340}
            cy={150}
            r={112}
            fill={selected ? pal.fillActive : pal.fill}
            fillOpacity={0.92}
            stroke={pal.stroke}
            strokeWidth={selected ? 4 : 2.5}
          />
          <text x={340} y={146} textAnchor="middle" fill={pal.text} fontSize="15" fontWeight="800">
            {truncateLabel(it.label, 18)}
          </text>
          {it.sublabel && (
            <text x={340} y={168} textAnchor="middle" fill="#525B76" fontSize="11.5" fontWeight="600">
              {truncateLabel(it.sublabel, 24)}
            </text>
          )}
        </g>
      );
    }

    if (count === 2) {
      const coords = [
        { cx: 255, cy: 150, tx: 205, ty: 145 },
        { cx: 425, cy: 150, tx: 475, ty: 145 },
      ];
      return (
        <>
          {items.map((it, idx) => {
            const c = coords[idx];
            const pal = TONE_PALETTES[resolveTone(it.tone, idx)];
            const selected = it.id === selectedId;
            return (
              <g
                key={it.id}
                className="dg-svg-hit"
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                aria-label={it.label}
                onClick={() => onSelect(it.id)}
                onMouseEnter={() => onSelect(it.id)}
                onFocus={() => onSelect(it.id)}
                onKeyDown={(e) => handleSvgKeyDown(e, () => onSelect(it.id))}
              >
                <title>{it.label}</title>
                <circle
                  className="dg-svg-shape"
                  cx={c.cx}
                  cy={c.cy}
                  r={118}
                  fill={selected ? pal.fillActive : pal.fill}
                  fillOpacity={selected ? 0.85 : 0.62}
                  stroke={pal.stroke}
                  strokeWidth={selected ? 4 : 2.5}
                />
                <text x={c.tx} y={c.ty} textAnchor="middle" fill={pal.text} fontSize="14" fontWeight="800">
                  {truncateLabel(it.label, 12)}
                </text>
                {it.sublabel && (
                  <text x={c.tx} y={c.ty + 20} textAnchor="middle" fill="#343C56" fontSize="11" fontWeight="600">
                    {truncateLabel(it.sublabel, 15)}
                  </text>
                )}
              </g>
            );
          })}
          <text
            x={340}
            y={154}
            textAnchor="middle"
            fill="#14266B"
            fontSize="10.5"
            fontWeight="800"
            style={{ pointerEvents: 'none' }}
          >
            連携
          </text>
        </>
      );
    }

    if (count === 3) {
      const coords = [
        { cx: 268, cy: 118, tx: 222, ty: 100 },
        { cx: 412, cy: 118, tx: 458, ty: 100 },
        { cx: 340, cy: 196, tx: 340, ty: 236 },
      ];
      return (
        <>
          {items.map((it, idx) => {
            const c = coords[idx];
            const pal = TONE_PALETTES[resolveTone(it.tone, idx)];
            const selected = it.id === selectedId;
            return (
              <g
                key={it.id}
                className="dg-svg-hit"
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                aria-label={it.label}
                onClick={() => onSelect(it.id)}
                onMouseEnter={() => onSelect(it.id)}
                onFocus={() => onSelect(it.id)}
                onKeyDown={(e) => handleSvgKeyDown(e, () => onSelect(it.id))}
              >
                <title>{it.label}</title>
                <circle
                  className="dg-svg-shape"
                  cx={c.cx}
                  cy={c.cy}
                  r={96}
                  fill={selected ? pal.fillActive : pal.fill}
                  fillOpacity={selected ? 0.84 : 0.58}
                  stroke={pal.stroke}
                  strokeWidth={selected ? 4 : 2.2}
                />
                <text x={c.tx} y={c.ty} textAnchor="middle" fill={pal.text} fontSize="13.5" fontWeight="800">
                  {truncateLabel(it.label, 12)}
                </text>
                {it.sublabel && (
                  <text x={c.tx} y={c.ty + 18} textAnchor="middle" fill="#343C56" fontSize="10.5" fontWeight="600">
                    {truncateLabel(it.sublabel, 15)}
                  </text>
                )}
              </g>
            );
          })}
          <circle
            cx={340}
            cy={146}
            r={20}
            fill="#FFFFFF"
            fillOpacity={0.9}
            stroke="#C9D5F0"
            strokeWidth={1.5}
            style={{ pointerEvents: 'none' }}
          />
          <text
            x={340}
            y={150}
            textAnchor="middle"
            fill="#14266B"
            fontSize="9.5"
            fontWeight="800"
            style={{ pointerEvents: 'none' }}
          >
            Core
          </text>
        </>
      );
    }

    // 4+ items: Nested concentric rings (outermost drawn first)
    const maxRx = 310;
    const maxRy = 136;
    const stepRx = (maxRx - 96) / Math.max(1, count - 1);
    const stepRy = (maxRy - 42) / Math.max(1, count - 1);

    return (
      <>
        {items.map((it, idx) => {
          const rx = maxRx - idx * stepRx;
          const ry = maxRy - idx * stepRy;
          const pal = TONE_PALETTES[resolveTone(it.tone, idx)];
          const selected = it.id === selectedId;
          const isInnermost = idx === count - 1;
          const labelY = isInnermost ? 154 : 150 - ry + 19;

          return (
            <g
              key={it.id}
              className="dg-svg-hit"
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              aria-label={it.label}
              onClick={() => onSelect(it.id)}
              onMouseEnter={() => onSelect(it.id)}
              onFocus={() => onSelect(it.id)}
              onKeyDown={(e) => handleSvgKeyDown(e, () => onSelect(it.id))}
            >
              <title>{it.label}</title>
              <ellipse
                className="dg-svg-shape"
                cx={340}
                cy={150}
                rx={rx}
                ry={ry}
                fill={selected ? pal.fillActive : pal.fill}
                fillOpacity={0.92}
                stroke={pal.stroke}
                strokeWidth={selected ? 4 : 2.2}
                strokeDasharray={selected ? undefined : idx === 0 ? '6 4' : undefined}
              />
              <text
                x={340}
                y={labelY}
                textAnchor="middle"
                fill={pal.text}
                fontSize={isInnermost ? '12.5' : '12'}
                fontWeight="800"
              >
                {truncateLabel(it.label, isInnermost ? 14 : 24)}
              </text>
            </g>
          );
        })}
      </>
    );
  };

  return (
    <div className="dg-svg-wrap">
      <svg
        viewBox="0 0 680 300"
        className="dg-svg"
        style={{ maxWidth: 680 }}
        role="img"
        aria-label={count >= 4 ? '包含・同心円図' : 'ベン図'}
      >
        {renderSvgContent()}
      </svg>
      <PillSelectorStrip items={items} selectedId={selectedId} onSelect={onSelect} />
    </div>
  );
}

/* ---------- 5. Tree ---------- */
function TreeDiagram({ items, selectedId, onSelect }: CommonViewProps) {
  const root = items[0];
  const children = items.slice(1);

  if (!root) return null;

  return (
    <div className="dg-tree">
      <div className="dg-tree-root">
        <DiagramNodeCard
          item={root}
          index={0}
          selected={root.id === selectedId}
          onSelect={onSelect}
        />
      </div>

      {children.length > 0 && (
        <>
          <svg
            viewBox="0 0 680 52"
            preserveAspectRatio="none"
            className="dg-tree-connectors"
            aria-hidden="true"
          >
            {children.map((child, idx) => {
              const targetX =
                children.length === 1
                  ? 340
                  : ((idx + 0.5) / children.length) * 680;
              const pal = TONE_PALETTES[resolveTone(child.tone, idx + 1)];
              const active = child.id === selectedId;
              return (
                <path
                  key={child.id}
                  d={`M 340 0 C 340 28, ${targetX} 22, ${targetX} 52`}
                  fill="none"
                  stroke={active ? pal.stroke : '#C9D5F0'}
                  strokeWidth={active ? 3.5 : 2}
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx={340} cy={3} r={4} fill="#1F3C9A" />
          </svg>

          <div className="dg-tree-children">
            {children.map((child, idx) => (
              <DiagramNodeCard
                key={child.id}
                item={child}
                index={idx + 1}
                selected={child.id === selectedId}
                onSelect={onSelect}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- 6. Lifecycle Circular SVG ---------- */
function LifecycleDiagram({
  items,
  selectedId,
  onSelect,
  idPrefix,
}: CommonViewProps) {
  const count = items.length;
  const cx = 340;
  const cy = 155;
  const rx = count <= 3 ? 195 : 230;
  const ry = count <= 3 ? 98 : count >= 5 ? 114 : 106;
  const nodeW = count >= 6 ? 132 : 148;
  const nodeH = count >= 6 ? 48 : 54;
  const markerId = `${idPrefix}-arrow`;

  const positions = useMemo(() => {
    return items.map((item, idx) => {
      const angle = -Math.PI / 2 + (idx / Math.max(1, count)) * Math.PI * 2;
      return {
        item,
        idx,
        angle,
        x: cx + Math.cos(angle) * rx,
        y: cy + Math.sin(angle) * ry,
      };
    });
  }, [items, count, rx, ry]);

  return (
    <div className="dg-svg-wrap">
      <svg
        viewBox="0 0 680 310"
        className="dg-svg"
        style={{ maxWidth: 680 }}
        role="img"
        aria-label="ライフサイクル循環図"
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 8 5 L 1 9 z" fill="#1F3C9A" />
          </marker>
        </defs>

        {/* Background orbital ring */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill="none"
          stroke="#C9D5F0"
          strokeWidth={2}
          strokeDasharray="6 6"
        />

        {/* Directional clockwise arc arrows between consecutive nodes */}
        {count >= 2 &&
          positions.map((pos) => {
            const step = (Math.PI * 2) / count;
            const nextAngle = pos.angle + step;
            const midAngle = pos.angle + step / 2;
            const arcStartAngle = pos.angle + step * 0.28;
            const arcEndAngle = nextAngle - step * 0.28;
            const sx = cx + Math.cos(arcStartAngle) * rx;
            const sy = cy + Math.sin(arcStartAngle) * ry;
            const ex = cx + Math.cos(arcEndAngle) * rx;
            const ey = cy + Math.sin(arcEndAngle) * ry;
            const mx = cx + Math.cos(midAngle) * (rx + 8);
            const my = cy + Math.sin(midAngle) * (ry + 8);

            return (
              <path
                key={`arc-${pos.item.id}`}
                d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`}
                fill="none"
                stroke="#1F3C9A"
                strokeWidth={2.2}
                markerEnd={`url(#${markerId})`}
                opacity={0.72}
              />
            );
          })}

        {/* Central Core */}
        <g style={{ pointerEvents: 'none' }}>
          <circle cx={cx} cy={cy} r={48} fill="#E9EEF9" stroke="#C9D5F0" strokeWidth={2} />
          <circle cx={cx} cy={cy} r={39} fill="#14266B" />
          <text x={cx} y={cy - 3} textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" letterSpacing="0.06em">
            CYCLE
          </text>
          <text x={cx} y={cy + 13} textAnchor="middle" fill="#C4F17E" fontSize="11" fontWeight="700">
            {count} STEPS
          </text>
        </g>

        {/* Interactive Node Cards around the ring */}
        {positions.map(({ item, idx, x, y }) => {
          const pal = TONE_PALETTES[resolveTone(item.tone, idx)];
          const selected = item.id === selectedId;
          return (
            <g
              key={item.id}
              className="dg-svg-hit"
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              aria-label={`${idx + 1}. ${item.label}`}
              onClick={() => onSelect(item.id)}
              onMouseEnter={() => onSelect(item.id)}
              onFocus={() => onSelect(item.id)}
              onKeyDown={(e) => handleSvgKeyDown(e, () => onSelect(item.id))}
            >
              <title>{item.label}</title>
              <rect
                className="dg-svg-shape"
                x={x - nodeW / 2}
                y={y - nodeH / 2}
                width={nodeW}
                height={nodeH}
                rx={12}
                fill={selected ? pal.fillActive : '#FFFFFF'}
                stroke={pal.stroke}
                strokeWidth={selected ? 3.5 : 2}
              />
              <circle cx={x - nodeW / 2 + 17} cy={y} r={10} fill={pal.badgeBg} />
              <text
                x={x - nodeW / 2 + 17}
                y={y + 4}
                textAnchor="middle"
                fill={resolveTone(item.tone, idx) === 'peridot' ? '#162407' : '#FFFFFF'}
                fontSize="10.5"
                fontWeight="800"
              >
                {idx + 1}
              </text>
              <text
                x={x + 10}
                y={item.sublabel ? y - 3 : y + 4}
                textAnchor="middle"
                fill={pal.text}
                fontSize="11.5"
                fontWeight="800"
              >
                {truncateLabel(item.label, 11)}
              </text>
              {item.sublabel && (
                <text
                  x={x + 10}
                  y={y + 13}
                  textAnchor="middle"
                  fill="#525B76"
                  fontSize="9.5"
                  fontWeight="600"
                >
                  {truncateLabel(item.sublabel, 14)}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <PillSelectorStrip items={items} selectedId={selectedId} onSelect={onSelect} />
    </div>
  );
}

/* ---------- 7. Matrix (2x2 Quadrant Grid) ---------- */
function MatrixDiagram({ items, selectedId, onSelect }: CommonViewProps) {
  const xLeft = items[0]?.group ? `← ${items[0].group}` : '← 局所的 / 低影響';
  const xRight = items[1]?.group ? `${items[1].group} →` : '広範囲 / 高影響 →';

  return (
    <div className="dg-matrix-wrap">
      <div className="dg-matrix-axis-x">
        <span>{xLeft}</span>
        <span>{xRight}</span>
      </div>
      <div className="dg-matrix-axis-y" aria-hidden="true">
        <span>高優先 / 推奨</span>
        <span>慎重検討</span>
      </div>
      <div className="dg-matrix-grid">
        {items.map((item, idx) => {
          const quadLabel = item.group ?? `Q${idx + 1}`;
          return (
            <DiagramNodeCard
              key={item.id}
              item={item}
              index={idx}
              selected={item.id === selectedId}
              onSelect={onSelect}
              className="dg-matrix-cell"
              leading={<span className="dg-matrix-quad-tag">{quadLabel}</span>}
            />
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 8. Pyramid (True Layered SVG Trapezoids + Interactive Cards) ---------- */
function PyramidDiagram({ items, selectedId, onSelect }: CommonViewProps) {
  const count = items.length;
  const svgW = 420;
  const svgH = 264;
  const topY = 12;
  const bottomY = svgH - 12;
  const totalH = bottomY - topY;
  const bandGap = 5;
  const bandH = (totalH - bandGap * Math.max(0, count - 1)) / Math.max(1, count);
  const apexHalfW = 44;
  const baseHalfW = 192;
  const centerX = svgW / 2;

  const widthAt = (ratio: number) => apexHalfW + (baseHalfW - apexHalfW) * ratio;

  return (
    <div className="dg-pyramid-layout">
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="dg-pyramid-svg"
        role="img"
        aria-label="ピラミッド階層図（上ほど推奨・影響範囲小、下ほど広範囲）"
      >
        {items.map((item, idx) => {
          const rTop = idx / Math.max(1, count);
          const rBot = (idx + 1) / Math.max(1, count);
          const y1 = topY + idx * (bandH + bandGap);
          const y2 = y1 + bandH;
          const wTop = widthAt(rTop);
          const wBot = widthAt(rBot);
          const points = `${(centerX - wTop).toFixed(1)},${y1.toFixed(1)} ${(centerX + wTop).toFixed(1)},${y1.toFixed(1)} ${(centerX + wBot).toFixed(1)},${y2.toFixed(1)} ${(centerX - wBot).toFixed(1)},${y2.toFixed(1)}`;
          const pal = TONE_PALETTES[resolveTone(item.tone, idx)];
          const selected = item.id === selectedId;
          const midY = (y1 + y2) / 2;

          return (
            <g
              key={item.id}
              className="dg-svg-hit"
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              aria-label={`優先度 ${idx + 1}: ${item.label}`}
              onClick={() => onSelect(item.id)}
              onMouseEnter={() => onSelect(item.id)}
              onFocus={() => onSelect(item.id)}
              onKeyDown={(e) => handleSvgKeyDown(e, () => onSelect(item.id))}
            >
              <title>{item.label}</title>
              <polygon
                className="dg-svg-shape"
                points={points}
                fill={selected ? pal.fillActive : pal.fill}
                stroke={pal.stroke}
                strokeWidth={selected ? 3.5 : 2}
                strokeLinejoin="round"
              />
              <text
                x={centerX}
                y={midY + 4}
                textAnchor="middle"
                fill={pal.text}
                fontSize={idx === 0 ? '11' : '12'}
                fontWeight="800"
              >
                {truncateLabel(item.label, idx === 0 ? 10 : 14 + idx * 3)}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="dg-pyramid-list">
        {items.map((item, idx) => (
          <DiagramNodeCard
            key={item.id}
            item={item}
            index={idx}
            selected={item.id === selectedId}
            onSelect={onSelect}
            leading={<span className="dg-pyramid-rank">#{idx + 1}</span>}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- 9. Decision Flow ---------- */
function DecisionDiagram({ items, selectedId, onSelect }: CommonViewProps) {
  const question = items[0];
  const branches = items.slice(1);

  if (!question) return null;

  const branchCueLabel = (item: DiagramItem, idx: number): string => {
    if (item.badge) return item.badge;
    if (item.group) return item.group;
    if (item.tone === 'peridot') return 'YES / 推奨';
    if (item.tone === 'pink') return 'NO / 注意';
    return idx === 0 ? 'YES' : idx === 1 ? 'NO' : `BRANCH ${idx + 1}`;
  };

  return (
    <div className="dg-decision">
      <div className="dg-decision-question">
        <DiagramNodeCard
          item={question}
          index={0}
          selected={question.id === selectedId}
          onSelect={onSelect}
          leading={<span className="dg-pipe-num">Q</span>}
        />
      </div>

      {branches.length > 0 && (
        <>
          <svg
            viewBox="0 0 680 46"
            preserveAspectRatio="none"
            className="dg-decision-svg-branch"
            aria-hidden="true"
          >
            {branches.map((branch, idx) => {
              const targetX =
                branches.length === 1
                  ? 340
                  : ((idx + 0.5) / branches.length) * 680;
              const pal = TONE_PALETTES[resolveTone(branch.tone, idx + 1)];
              const active = branch.id === selectedId;
              return (
                <path
                  key={branch.id}
                  d={`M 340 0 V 18 H ${targetX} V 46`}
                  fill="none"
                  stroke={active ? pal.stroke : '#BEC8E4'}
                  strokeWidth={active ? 3.5 : 2}
                  strokeLinejoin="round"
                />
              );
            })}
            <polygon points="340,0 347,8 340,16 333,8" fill="#1F3C9A" />
          </svg>

          <div className="dg-decision-branches">
            {branches.map((branch, idx) => {
              const tone = resolveTone(branch.tone, idx + 1);
              return (
                <div key={branch.id} className={`dg-decision-branch-col tone-${tone}`}>
                  <span className="dg-branch-cue">{branchCueLabel(branch, idx)}</span>
                  <DiagramNodeCard
                    item={branch}
                    index={idx + 1}
                    selected={branch.id === selectedId}
                    onSelect={onSelect}
                  />
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- Main DiagramRenderer ---------- */
export function DiagramRenderer({
  type,
  title,
  caption,
  items,
  annotatedJspLines,
  onOpenApiRef,
}: DiagramRendererProps) {
  const idPrefix = useId().replace(/:/g, '');
  const itemKey = useMemo(() => items.map((it) => it.id).join('|'), [items]);
  const [selectedId, setSelectedId] = useState<string | null>(
    () => items[0]?.id ?? null,
  );

  useEffect(() => {
    setSelectedId((prev) => {
      if (prev && items.some((it) => it.id === prev)) return prev;
      return items[0]?.id ?? null;
    });
  }, [itemKey, items]);

  if (type === 'annotated-jsp') {
    return (
      <figure className="diagram-shell" style={{ margin: 0 }}>
        <div className="diagram-header">
          <div className="diagram-title-group">
            <h3 className="diagram-title">{title}</h3>
            {caption && <p className="diagram-caption">{caption}</p>}
          </div>
          <span className="diagram-hint">
            <Code2 size={13} aria-hidden="true" />
            注釈付きJSPラボ
          </span>
        </div>
        <div className="diagram-canvas diagram-canvas--flush">
          <AnnotatedJspLab
            lines={annotatedJspLines ?? []}
            onOpenApiRef={onOpenApiRef}
          />
        </div>
      </figure>
    );
  }

  const selectedIndex = Math.max(
    0,
    items.findIndex((it) => it.id === selectedId),
  );
  const selectedItem = items[selectedIndex] ?? items[0] ?? null;
  const selectedTone = resolveTone(selectedItem?.tone, selectedIndex);

  const viewProps: CommonViewProps = {
    items,
    selectedId: selectedItem?.id ?? null,
    onSelect: setSelectedId,
    idPrefix,
  };

  const renderDiagramBody = () => {
    if (items.length === 0) {
      return (
        <div className="diagram-empty">
          この図解の項目データはまだありません。
        </div>
      );
    }

    switch (type) {
      case 'comparison':
        return <ComparisonDiagram {...viewProps} />;
      case 'pipeline':
        return <PipelineDiagram {...viewProps} />;
      case 'layers':
        return <LayersDiagram {...viewProps} />;
      case 'venn':
        return <VennDiagram {...viewProps} />;
      case 'tree':
        return <TreeDiagram {...viewProps} />;
      case 'lifecycle':
        return <LifecycleDiagram {...viewProps} />;
      case 'matrix':
        return <MatrixDiagram {...viewProps} />;
      case 'pyramid':
        return <PyramidDiagram {...viewProps} />;
      case 'decision':
        return <DecisionDiagram {...viewProps} />;
      default:
        return <PipelineDiagram {...viewProps} />;
    }
  };

  const handleStep = (delta: number) => {
    if (items.length === 0) return;
    const nextIdx = (selectedIndex + delta + items.length) % items.length;
    setSelectedId(items[nextIdx].id);
  };

  return (
    <figure className="diagram-shell" style={{ margin: 0 }}>
      <div className="diagram-header">
        <div className="diagram-title-group">
          <h3 className="diagram-title">{title}</h3>
          {caption && <p className="diagram-caption">{caption}</p>}
        </div>
        <span className="diagram-hint">
          <MousePointerClick size={13} aria-hidden="true" />
          項目をクリック・ホバーで詳細表示
        </span>
      </div>

      <div className="diagram-canvas">{renderDiagramBody()}</div>

      {selectedItem && (
        <div
          className={`diagram-inspector tone-${selectedTone}`}
          aria-live="polite"
        >
          <div className="inspector-head">
            <div className="inspector-title-wrap">
              <div className="inspector-meta">
                {selectedItem.badge && (
                  <Badge tone={selectedTone}>{selectedItem.badge}</Badge>
                )}
                {selectedItem.group && (
                  <Badge tone="neutral">{selectedItem.group}</Badge>
                )}
                {selectedItem.level !== undefined && (
                  <Badge tone="neutral">Level {selectedItem.level}</Badge>
                )}
              </div>
              <h4 className="inspector-title">{selectedItem.label}</h4>
              {selectedItem.sublabel && (
                <p className="inspector-sublabel">{selectedItem.sublabel}</p>
              )}
            </div>

            {items.length > 1 && (
              <div className="inspector-pager" aria-label="図解アイテム切替">
                <button
                  type="button"
                  className="inspector-pager-btn"
                  aria-label="前の項目"
                  onClick={() => handleStep(-1)}
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
                <span className="inspector-pager-count">
                  {selectedIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  className="inspector-pager-btn"
                  aria-label="次の項目"
                  onClick={() => handleStep(1)}
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <p className="inspector-detail">{selectedItem.detail}</p>

          {selectedItem.example && (
            <div className="inspector-example">
              <span className="inspector-example-label">
                <Code2 size={12} aria-hidden="true" />
                具体例 / コードイメージ
              </span>
              <pre>
                <code>{selectedItem.example}</code>
              </pre>
            </div>
          )}
        </div>
      )}
    </figure>
  );
}
