import { Node, Edge } from 'reactflow';
import { MindNode } from '../types';

interface Position {
  x: number;
  y: number;
}

function distance(p1: Position, p2: Position): number {
  return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
}

export function layoutNodes(
  nodes: MindNode[],
  canvasWidth: number = 800,
  canvasHeight: number = 600
): Record<string, Position> {
  const positions: Record<string, Position> = {};

  // Group by category
  const categoryGroups = new Map<string, MindNode[]>();
  nodes.forEach(node => {
    if (!categoryGroups.has(node.category)) {
      categoryGroups.set(node.category, []);
    }
    categoryGroups.get(node.category)!.push(node);
  });

  const categories = Array.from(categoryGroups.keys());
  const categoryRadius = Math.min(canvasWidth, canvasHeight) / 3;
  const centerX = canvasWidth / 2;
  const centerY = canvasHeight / 2;

  // Place category centers in a circle
  const categoryPositions: Record<string, Position> = {};
  categories.forEach((category, idx) => {
    const angle = (idx / categories.length) * Math.PI * 2;
    categoryPositions[category] = {
      x: centerX + Math.cos(angle) * categoryRadius,
      y: centerY + Math.sin(angle) * categoryRadius,
    };
  });

  // Place nodes around their category centers with some spacing
  const nodeRadius = 80;
  let nodeIndex = 0;

  for (const [category, categoryNodes] of categoryGroups) {
    const categoryCenter = categoryPositions[category];
    const nodesInCategory = categoryNodes.length;

    categoryNodes.forEach((node, idx) => {
      const angle = (idx / Math.max(nodesInCategory, 1)) * Math.PI * 2;
      const baseDistance = nodeRadius + Math.random() * 30;

      positions[node.id] = {
        x: categoryCenter.x + Math.cos(angle) * baseDistance + (Math.random() - 0.5) * 20,
        y: categoryCenter.y + Math.sin(angle) * baseDistance + (Math.random() - 0.5) * 20,
      };

      nodeIndex++;
    });
  }

  // Simple force-directed adjustment
  for (let iteration = 0; iteration < 10; iteration++) {
    const forces: Record<string, { x: number; y: number }> = {};

    nodes.forEach(node => {
      forces[node.id] = { x: 0, y: 0 };
    });

    // Repulsion forces
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const p1 = positions[nodes[i].id];
        const p2 = positions[nodes[j].id];
        const d = distance(p1, p2);
        const minDist = 150;

        if (d < minDist && d > 0) {
          const repulsion = (minDist - d) / d;
          forces[nodes[i].id].x += (p1.x - p2.x) * repulsion * 0.1;
          forces[nodes[i].id].y += (p1.y - p2.y) * repulsion * 0.1;
          forces[nodes[j].id].x -= (p1.x - p2.x) * repulsion * 0.1;
          forces[nodes[j].id].y -= (p1.y - p2.y) * repulsion * 0.1;
        }
      }
    }

    // Apply forces
    nodes.forEach(node => {
      const pos = positions[node.id];
      pos.x += forces[node.id].x;
      pos.y += forces[node.id].y;

      // Keep within bounds
      pos.x = Math.max(100, Math.min(canvasWidth - 100, pos.x));
      pos.y = Math.max(100, Math.min(canvasHeight - 100, pos.y));
    });
  }

  return positions;
}

export function createFlowNodes(
  nodes: MindNode[],
  positions: Record<string, Position>
): Node[] {
  return nodes.map(node => ({
    id: node.id,
    data: { label: node.content, category: node.category },
    position: positions[node.id] || { x: 0, y: 0 },
    type: 'mindCard',
  }));
}

export function createFlowEdges(
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>
): Edge[] {
  return edges.map(edge => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    animated: true,
    style: { stroke: 'rgba(107, 114, 128, 0.5)', strokeWidth: 2 },
  }));
}
