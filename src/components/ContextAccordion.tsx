import React, { useEffect, useMemo, useRef, useState } from 'react';
import BranchManager from './BranchManager';
import type { NodesById } from '../types/mindMap';

interface AccordionNodeProps {
  nodeId: string;
  nodesById: NodesById;
  onSelectNode: (id: string) => void;
  onCreateDown: (nodeId: string, payload: { question: string; answer: string }) => void;
  onCreateRight: (nodeId: string, payload: { question: string; answer: string }) => void;
}

function AccordionNode({
  nodeId,
  nodesById,
  onSelectNode,
  onCreateDown,
  onCreateRight,
}: AccordionNodeProps) {
  const node = nodesById[nodeId];
  const rightId = node?.rightId || null;
  const downId = node?.downId || null;

  if (!node) return null;

  return (
    <div className="accordion-node">
      <div
        className="accordion-node-card"
        role="button"
        tabIndex={0}
        onClick={() => onSelectNode(node.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onSelectNode(node.id);
        }}
      >
        <div className="accordion-node-title">{node.title || 'Pregunta'}</div>
        <div className="accordion-node-answer">{node.text}</div>
      </div>

      <div className="accordion-node-controls">
        <BranchManager
          node={node}
          hideRight
          onCreateDown={(payload) => onCreateDown(node.id, payload)}
          onCreateRight={(payload) => onCreateRight(node.id, payload)}
        />
      </div>

      <div className="accordion-node-children">
        {rightId ? (
          <div className="accordion-right">
            <AccordionNode
              nodeId={rightId}
              nodesById={nodesById}
              onSelectNode={onSelectNode}
              onCreateDown={onCreateDown}
              onCreateRight={onCreateRight}
            />
          </div>
        ) : null}

        {downId ? (
          <div className="accordion-down">
            <AccordionNode
              nodeId={downId}
              nodesById={nodesById}
              onSelectNode={onSelectNode}
              onCreateDown={onCreateDown}
              onCreateRight={onCreateRight}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface ContextAccordionProps {
  contextNodeId: string;
  nodesById: NodesById;
  onSelectNode: (id: string) => void;
  onCreateDown: (nodeId: string, payload: { question: string; answer: string }) => void;
  onCreateRight: (nodeId: string, payload: { question: string; answer: string }) => void;
}

function ContextAccordion({
  contextNodeId,
  nodesById,
  onSelectNode,
  onCreateDown,
  onCreateRight,
}: ContextAccordionProps) {
  const [isOpen, setIsOpen] = useState(true);
  const accordionRef = useRef<HTMLDivElement>(null);

  const contextNode = nodesById[contextNodeId] || null;
  const firstAccordionId = useMemo(
    () => (contextNode ? contextNode.downId : null),
    [contextNode]
  );

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleOutsideClick(event: MouseEvent) {
      const el = accordionRef.current;
      if (!el) return;
      if (!el.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  if (!contextNode || !firstAccordionId) return null;

  return (
    <div ref={accordionRef} className="context-accordion">
      <div className="context-accordion-header">
        <button
          className="btn btn-outline context-accordion-toggle"
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? 'Ocultar' : 'Mostrar'}
        </button>
        <span className="context-accordion-title">Acordeón</span>
      </div>

      {isOpen ? (
        <div className="context-accordion-body">
          <AccordionNode
            nodeId={firstAccordionId}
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

export default ContextAccordion;
