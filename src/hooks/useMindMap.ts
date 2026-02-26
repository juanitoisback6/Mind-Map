import { useRef, useState } from 'react';
import type { Node, NodesById } from '../types/mindMap';

const ROOT_ID = 'root';

function getNextId(counterRef: React.MutableRefObject<number>, prefix: string): string {
  counterRef.current += 1;
  return `${prefix}-${counterRef.current}`;
}

interface CreateNodeParams {
  id: string;
  title?: string;
  text?: string;
  kind: Node['kind'];
  parentId?: string | null;
  level: number;
  branch: number;
  downId?: string | null;
  rightId?: string | null;
  lockRightAfterDown?: boolean;
}

function createNode({
  id,
  title = '',
  text = '',
  kind,
  parentId = null,
  level,
  branch,
  downId = null,
  rightId = null,
  lockRightAfterDown = false,
}: CreateNodeParams): Node {
  return {
    id,
    title,
    text,
    kind,
    parentId,
    level,
    branch,
    downId,
    rightId,
    lockRightAfterDown,
  };
}

function createInitialState(): { nodesById: NodesById; selectedNodeId: string } {
  const root = createNode({
    id: ROOT_ID,
    title: 'Pregunta inicial',
    text: 'Escribe tu primera pregunta…',
    kind: 'main',
    parentId: null,
    level: 0,
    branch: 0,
  });

  return {
    nodesById: { [ROOT_ID]: root },
    selectedNodeId: ROOT_ID,
  };
}

export function useMindMap() {
  const nodeCounterRef = useRef(0);

  const [{ nodesById, selectedNodeId }, setState] = useState(createInitialState);

  function selectNode(id: string): void {
    setState((prev) => ({
      ...prev,
      selectedNodeId: id,
    }));
  }

  function updateNodeText(id: string, text: string): void {
    setState((prev) => {
      const existing = prev.nodesById[id];
      if (!existing) return prev;
      return {
        ...prev,
        nodesById: {
          ...prev.nodesById,
          [id]: { ...existing, text },
        },
      };
    });
  }

  function updateNodeTitle(id: string, title: string): void {
    setState((prev) => {
      const existing = prev.nodesById[id];
      if (!existing) return prev;
      return {
        ...prev,
        nodesById: {
          ...prev.nodesById,
          [id]: { ...existing, title },
        },
      };
    });
  }

  function addDownNode(parentId: string, questionText = ''): string | null {
    const newNodeId = getNextId(nodeCounterRef, 'n');

    let created = false;

    setState((prev) => {
      const parent = prev.nodesById[parentId];
      if (!parent) return prev;
      if (parent.downId) return prev;

      const childKind: Node['kind'] =
        parent.kind === 'context' || parent.kind === 'accordion' ? 'accordion' : 'main';

      const child = createNode({
        id: newNodeId,
        title: questionText.trim() || 'Pregunta',
        text: '…',
        kind: childKind,
        parentId: parentId,
        level: parent.level + 1,
        branch: parent.branch,
      });

      created = true;

      const parentPatch = {
        downId: newNodeId,
        ...(parent.kind === 'accordion' ? { lockRightAfterDown: true } : {}),
      };

      return {
        ...prev,
        selectedNodeId: parentId,
        nodesById: {
          ...prev.nodesById,
          [parentId]: { ...parent, ...parentPatch },
          [newNodeId]: child,
        },
      };
    });

    return created ? newNodeId : null;
  }

  function addRightNode(parentId: string, questionText = ''): string | null {
    const newNodeId = getNextId(nodeCounterRef, 'n');

    let created = false;

    setState((prev) => {
      const parent = prev.nodesById[parentId];
      if (!parent) return prev;
      if (parent.rightId) return prev;
      if (parent.kind === 'accordion' && parent.lockRightAfterDown) return prev;

      const childKind: Node['kind'] =
        parent.kind === 'accordion' ? 'accordion' : 'context';

      const child = createNode({
        id: newNodeId,
        title: questionText.trim() || 'Pregunta',
        text: '…',
        kind: childKind,
        parentId: parentId,
        level: parent.level,
        branch: parent.branch + 1,
      });

      created = true;

      return {
        ...prev,
        selectedNodeId: parentId,
        nodesById: {
          ...prev.nodesById,
          [parentId]: {
            ...parent,
            rightId: newNodeId,
          },
          [newNodeId]: child,
        },
      };
    });

    return created ? newNodeId : null;
  }

  function getNode(id: string): Node | null {
    return nodesById[id] || null;
  }

  const nodes = Object.values(nodesById);

  return {
    rootId: ROOT_ID,
    nodes,
    nodesById,
    selectedNodeId,
    getNode,
    selectNode,
    updateNodeText,
    updateNodeTitle,
    addDownNode,
    addRightNode,
  };
}

export default useMindMap;
