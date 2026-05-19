export type CategoryType = 'Tasks' | 'Ideas' | 'Research' | 'Risks' | 'Priorities';

export interface MindNode {
  id: string;
  content: string;
  category: CategoryType;
  timestamp: Date;
}

export interface ProcessedContent {
  nodes: MindNode[];
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
}

export const CATEGORY_COLORS: Record<CategoryType, string> = {
  Tasks: 'bg-blue-900/50 border-blue-500/50 text-cyan-100',
  Ideas: 'bg-purple-900/50 border-purple-500/50 text-purple-100',
  Research: 'bg-indigo-900/50 border-indigo-500/50 text-indigo-100',
  Risks: 'bg-red-900/50 border-red-500/50 text-red-100',
  Priorities: 'bg-amber-900/50 border-amber-500/50 text-amber-100',
};

export const CATEGORY_ICONS: Record<CategoryType, string> = {
  Tasks: '✓',
  Ideas: '💡',
  Research: '🔬',
  Risks: '⚠️',
  Priorities: '⭐',
};
