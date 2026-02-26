import type { Node } from '../types/mindMap';

export const NODE_WIDTH = 180;
export const NODE_HEIGHT = 116;

const BASE_X = 220;
const BASE_Y = 80;
const VERTICAL_SPACING = 180;
const HORIZONTAL_SPACING = 260;

export function computeNodePosition(level: number, branch: number): { x: number; y: number } {
  return {
    x: BASE_X + branch * HORIZONTAL_SPACING,
    y: BASE_Y + level * VERTICAL_SPACING,
  };
}

export function getNodeCenterPosition(node: Node): { x: number; y: number } {
  const pos = computeNodePosition(node.level, node.branch);
  return {
    x: pos.x + NODE_WIDTH / 2,
    y: pos.y + NODE_HEIGHT / 2,
  };
}
