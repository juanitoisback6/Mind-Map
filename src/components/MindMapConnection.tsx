import React from 'react';
import { computeNodePosition, NODE_HEIGHT, NODE_WIDTH } from '../utils/layoutUtils';
import type { Node } from '../types/mindMap';

interface MindMapConnectionProps {
  from: Node;
  to: Node;
  type: 'vertical' | 'horizontal';
}

function MindMapConnection({ from, to, type }: MindMapConnectionProps) {
  const fromPos = computeNodePosition(from.level, from.branch);
  const toPos = computeNodePosition(to.level, to.branch);

  if (type === 'vertical') {
    const x1 = fromPos.x + NODE_WIDTH / 2;
    const y1 = fromPos.y + NODE_HEIGHT;
    const x2 = toPos.x + NODE_WIDTH / 2;
    const y2 = toPos.y;
    return <line className="connection-vertical" x1={x1} y1={y1} x2={x2} y2={y2} />;
  }

  const x1 = fromPos.x + NODE_WIDTH;
  const y1 = fromPos.y + NODE_HEIGHT / 2;
  const x2 = toPos.x;
  const y2 = toPos.y + NODE_HEIGHT / 2;
  return <line className="connection-horizontal" x1={x1} y1={y1} x2={x2} y2={y2} />;
}

export default MindMapConnection;
