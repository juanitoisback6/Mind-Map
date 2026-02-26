import React, { useMemo } from 'react';
import { computeNodePosition, NODE_HEIGHT, NODE_WIDTH } from '../utils/layoutUtils';
import { useTypewriter } from '../hooks/useTypewriter';
import type { Node } from '../types/mindMap';

function wrapText(text: string, maxCharsPerLine: number): string[] {
  const words = (text || '').split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];

  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const next = current ? `${current} ${w}` : w;
    if (next.length <= maxCharsPerLine) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

interface MindMapNodeProps {
  node: Node;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

function MindMapNode({ node, isSelected, onSelect }: MindMapNodeProps) {
  const pos = computeNodePosition(node.level, node.branch);
  const rectClass = node.kind === 'main' ? 'node-main' : 'node-context';

  const selectedClass = isSelected ? ' node-selected' : '';
  const textClass = node.kind === 'main' ? 'node-main-text' : 'node-context-text';

  const displayText = useTypewriter(node.text || '', isSelected, 22);
  const titleLines = useMemo(
    () => wrapText(node.title || 'Pregunta', 22).slice(0, 2),
    [node.title]
  );
  const answerLines = useMemo(
    () => wrapText(displayText, 22).slice(0, 4),
    [displayText]
  );

  return (
    <g
      transform={`translate(${pos.x}, ${pos.y})`}
      onClick={() => onSelect(node.id)}
      style={{ cursor: 'pointer' }}
    >
      <rect
        className={`${rectClass}${selectedClass}`}
        rx="10"
        ry="10"
        width={NODE_WIDTH}
        height={NODE_HEIGHT}
      />
      <line
        x1="10"
        x2={NODE_WIDTH - 10}
        y1="34"
        y2="34"
        stroke={node.kind === 'main' ? '#52525b' : '#71717a'}
        strokeWidth="1"
      />
      <text
        className={textClass}
        x="10"
        y="18"
        textAnchor="start"
        fontSize="11"
        fontWeight="600"
      >
        {titleLines.map((line, idx) => (
          <tspan key={`t-${idx}`} x="10" dy={idx === 0 ? 0 : 12}>
            {line}
          </tspan>
        ))}
      </text>
      <text className={textClass} x="10" y="50" textAnchor="start" fontSize="11">
        {answerLines.map((line, idx) => (
          <tspan key={`a-${idx}`} x="10" dy={idx === 0 ? 0 : 12}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

export default MindMapNode;
