import React, { useMemo, useRef, useState } from 'react';
import MindMapCanvas from './MindMapCanvas';
import type { NodesById } from '../types/mindMap';

interface LayoutProps {
  nodesById: NodesById;
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  onCreateDown: (parentId: string, payload: { question: string; answer: string }) => void;
  onCreateRight: (parentId: string, payload: { question: string; answer: string }) => void;
}

function Layout({
  nodesById,
  selectedNodeId,
  onSelectNode,
  onCreateDown,
  onCreateRight,
}: LayoutProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  } | null>(null);
  const [isPanning, setIsPanning] = useState(false);

  const wrapperClassName = useMemo(
    () => `map-canvas-wrapper${isPanning ? ' is-panning' : ''}`,
    [isPanning]
  );

  function shouldIgnorePan(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) return false;
    return Boolean(
      target.closest('input, textarea, button, .branch-manager, .context-accordion')
    );
  }

  function handlePointerDown(event: React.PointerEvent) {
    if (event.button !== 0) return;
    if (!wrapperRef.current) return;
    if (shouldIgnorePan(event.target)) return;

    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      scrollLeft: wrapperRef.current.scrollLeft,
      scrollTop: wrapperRef.current.scrollTop,
    };
    wrapperRef.current.setPointerCapture(event.pointerId);
    setIsPanning(true);
    event.preventDefault();
  }

  function handlePointerMove(event: React.PointerEvent) {
    const drag = dragStateRef.current;
    const wrapper = wrapperRef.current;
    if (!drag || !wrapper) return;
    if (!isPanning) return;
    if (event.pointerId !== drag.pointerId) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    wrapper.scrollLeft = drag.scrollLeft - dx;
    wrapper.scrollTop = drag.scrollTop - dy;
  }

  function stopPanning(event: React.PointerEvent) {
    const wrapper = wrapperRef.current;
    const drag = dragStateRef.current;
    if (wrapper && drag && drag.pointerId === event.pointerId) {
      try {
        wrapper.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore release errors if pointer was already released.
      }
    }
    setIsPanning(false);
    dragStateRef.current = null;
  }

  function handlePointerUp(event: React.PointerEvent) {
    stopPanning(event);
  }

  function handlePointerCancel(event: React.PointerEvent) {
    stopPanning(event);
  }

  function handlePointerLeave(event: React.PointerEvent) {
    if (!isPanning) return;
    stopPanning(event);
  }

  return (
    <div className="app-container">
      <div className="map-area" style={{ flex: 1, borderRight: 'none' }}>
        <div className="map-toolbar">
          <span>Mapa mental</span>
        </div>
        <div
          ref={wrapperRef}
          className={wrapperClassName}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={handlePointerLeave}
        >
          <MindMapCanvas
            nodesById={nodesById}
            selectedNodeId={selectedNodeId}
            onSelectNode={onSelectNode}
            onCreateDown={onCreateDown}
            onCreateRight={onCreateRight}
          />
        </div>
      </div>
    </div>
  );
}

export default Layout;
