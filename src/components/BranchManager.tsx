import React, { useMemo, useState } from 'react';
import mockAi from '../utils/mockAi';
import type { Node } from '../types/mindMap';

interface BranchManagerProps {
  node: Node;
  hideRight?: boolean;
  onCreateDown: (payload: { question: string; answer: string }) => void | Promise<void>;
  onCreateRight: (payload: { question: string; answer: string }) => void | Promise<void>;
}

function BranchManager({
  node,
  hideRight = false,
  onCreateDown,
  onCreateRight,
}: BranchManagerProps) {
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const showDown = useMemo(() => !node.downId, [node.downId]);
  const showRight = useMemo(() => {
    if (hideRight) return false;
    if (node.kind === 'accordion') return false;
    if (node.rightId) return false;
    if (node.kind === 'accordion' && node.lockRightAfterDown) return false;
    return true;
  }, [hideRight, node.rightId, node.kind, node.lockRightAfterDown]);

  const hasAnyAction = showDown || showRight;
  if (!hasAnyAction) return null;

  async function handleDown() {
    const q = inputValue.trim();
    if (!q || isLoading || !showDown) return;

    setIsLoading(true);
    try {
      const answer = await mockAi.ask(q, { mode: 'main' });
      await onCreateDown({ question: q, answer });
      setInputValue('');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRight() {
    const q = inputValue.trim();
    if (!q || isLoading || !showRight) return;

    setIsLoading(true);
    try {
      const answer = await mockAi.ask(q, { mode: 'context' });
      await onCreateRight({ question: q, answer });
      setInputValue('');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="branch-manager">
      <input
        className="branch-input"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Siguiente pregunta…"
        disabled={isLoading}
      />
      <div className="branch-actions">
        {showDown ? (
          <button
            className="btn btn-secondary"
            onClick={handleDown}
            disabled={isLoading || !inputValue.trim()}
            title="Continuar verticalmente"
          >
            ↓
          </button>
        ) : null}

        {showRight ? (
          <button
            className="btn btn-secondary"
            onClick={handleRight}
            disabled={isLoading || !inputValue.trim()}
            title="Agregar rama a la derecha"
          >
            →
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default BranchManager;
