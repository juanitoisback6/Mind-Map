import React, { useMemo } from 'react';
import { computeNodePosition, NODE_HEIGHT, NODE_WIDTH } from '../utils/layoutUtils';
import MindMapConnection from './MindMapConnection';
import MindMapNode from './MindMapNode';
import ContextAccordion from './ContextAccordion';
import BranchManager from './BranchManager';
import type { Node, NodesById } from '../types/mindMap';

const MIN_WIDTH = 900;
const MIN_HEIGHT = 600;
const PAD = 220;

interface MindMapCanvasProps {
  nodesById: NodesById;
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  onCreateDown: (parentId: string, payload: { question: string; answer: string }) => void;
  onCreateRight: (parentId: string, payload: { question: string; answer: string }) => void;
}

function MindMapCanvas({
  nodesById,
  selectedNodeId,
  onSelectNode,
  onCreateDown,
  onCreateRight,
}: MindMapCanvasProps) {
  const canvasNodes = useMemo(() => {
    return Object.values(nodesById).filter(
      (n) => n.kind === 'main' || n.kind === 'context'
    );
  }, [nodesById]);

  const { width, height } = useMemo(() => {
    let maxX = 0;
    let maxY = 0;
    for (const n of canvasNodes) {
      const pos = computeNodePosition(n.level, n.branch);
      maxX = Math.max(maxX, pos.x + NODE_WIDTH);
      maxY = Math.max(maxY, pos.y + NODE_HEIGHT);
    }
    return {
      width: Math.max(MIN_WIDTH, maxX + PAD),
      height: Math.max(MIN_HEIGHT, maxY + PAD),
    };
  }, [canvasNodes]);

  const connections = useMemo(() => {
    const list: { id: string; from: Node; to: Node; type: 'vertical' | 'horizontal' }[] = [];
    for (const n of canvasNodes) {
      if (n.downId) {
        const child = nodesById[n.downId];
        if (child && (child.kind === 'main' || child.kind === 'context')) {
          list.push({ id: `${n.id}-down`, from: n, to: child, type: 'vertical' });
        }
      }
      if (n.rightId) {
        const child = nodesById[n.rightId];
        if (child && (child.kind === 'main' || child.kind === 'context')) {
          list.push({
            id: `${n.id}-right`,
            from: n,
            to: child,
            type: 'horizontal',
          });
        }
      }
    }
    return list;
  }, [canvasNodes, nodesById]);

  const selectedNode = nodesById[selectedNodeId] || null;

  const contextAnchorId = useMemo(() => {
    if (!selectedNode) return null;
    if (selectedNode.kind === 'context') return selectedNode.id;

    if (selectedNode.kind === 'accordion') {
      let cur: Node | null = selectedNode;
      while (cur && cur.parentId) {
        const parent = nodesById[cur.parentId];
        if (!parent) return null;
        if (parent.kind === 'context') return parent.id;
        cur = parent;
      }
    }

    return null;
  }, [selectedNode, nodesById]);

  const contextAnchorNode = contextAnchorId ? nodesById[contextAnchorId] : null;

  const selectedContextOverlay = useMemo(() => {
    if (!contextAnchorNode) return null;
    if (!contextAnchorNode.downId) return null;
    const pos = computeNodePosition(contextAnchorNode.level, contextAnchorNode.branch);
    return {
      left: pos.x,
      top: pos.y + NODE_HEIGHT + 10,
      width: 360,
    };
  }, [contextAnchorNode]);

  return (
    <div className="map-canvas-stage" style={{ width, height }}>
      <svg width={width} height={height}>
        {connections.map((c) => (
          <MindMapConnection key={c.id} from={c.from} to={c.to} type={c.type} />
        ))}
        {canvasNodes.map((n) => (
          <MindMapNode
            key={n.id}
            node={n}
            isSelected={n.id === selectedNodeId}
            onSelect={onSelectNode}
          />
        ))}
      </svg>

      {selectedNode && (selectedNode.kind === 'main' || selectedNode.kind === 'context') ? (
        <div
          className="node-controls-overlay"
          style={{
            left: computeNodePosition(selectedNode.level, selectedNode.branch).x,
            top: computeNodePosition(selectedNode.level, selectedNode.branch).y + NODE_HEIGHT + 8,
            width: NODE_WIDTH,
          }}
        >
          <BranchManager
            node={selectedNode}
            onCreateDown={(payload) => onCreateDown(selectedNode.id, payload)}
            onCreateRight={(payload) => onCreateRight(selectedNode.id, payload)}
          />
        </div>
      ) : null}

      {selectedContextOverlay && contextAnchorNode ? (
        <div
          className="context-accordion-overlay"
          style={{
            left: selectedContextOverlay.left,
            top: selectedContextOverlay.top,
            width: selectedContextOverlay.width,
          }}
        >
          <ContextAccordion
            contextNodeId={contextAnchorNode.id}
            nodesById={nodesById}
            onSelectNode={onSelectNode}
            onCreateDown={onCreateDown}
            onCreateRight={onCreateRight}
          />
        </div>
      ) : null}
    </div>
  );
}

export default MindMapCanvas;
