// Estructuras de datos para el mapa mental.

export type NodeKind = 'main' | 'context' | 'accordion';

export interface Node {
  id: string;
  title: string;
  text: string;
  kind: NodeKind;
  parentId: string | null;
  level: number;
  branch: number;
  downId: string | null;
  rightId: string | null;
  lockRightAfterDown?: boolean;
}

export interface NodesById {
  [id: string]: Node;
}

export interface MindMapState {
  nodesById: NodesById;
  selectedNodeId: string;
}

export type ConnectionType = 'vertical' | 'horizontal';

export interface Connection {
  id: string;
  fromId: string;
  toId: string;
  type: ConnectionType;
}

export const NODE_TYPES = {
  VERTICAL: 'vertical',
  HORIZONTAL: 'horizontal',
} as const;
