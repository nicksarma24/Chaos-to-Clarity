import { FC, useEffect, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
  NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';

import MindCard from './MindCard';
import { createFlowNodes, createFlowEdges, layoutNodes } from '../utils/layoutEngine';
import { MindNode } from '../types';

interface CanvasProps {
  nodes: MindNode[];
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
}

const nodeTypes: NodeTypes = {
  mindCard: MindCard,
};

const Canvas: FC<CanvasProps> = ({ nodes: mindNodes, edges: mindEdges }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node[]>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge[]>([]);
  const [isLayouting, setIsLayouting] = useState(false);

  useEffect(() => {
    if (mindNodes.length === 0) {
      setNodes([]);
      setEdges([]);
      return;
    }

    setIsLayouting(true);

    const timer = setTimeout(() => {
      const positions = layoutNodes(mindNodes, 1200, 800);
      const flowNodes = createFlowNodes(mindNodes, positions);
      const flowEdges = createFlowEdges(mindEdges);

      setNodes(flowNodes);
      setEdges(flowEdges);
      setIsLayouting(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [mindNodes, mindEdges, setNodes, setEdges]);

  return (
    <div className="w-full h-screen flex-1 relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background
          color="#374151"
          gap={12}
          size={1}
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.5)',
          }}
        />
        <Controls />
        <MiniMap
          style={{
            backgroundColor: 'rgba(24, 33, 55, 0.8)',
            border: '1px solid rgba(71, 85, 105, 0.3)',
          }}
        />
      </ReactFlow>

      {isLayouting && (
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center rounded-lg">
          <div className="bg-zinc-800 px-6 py-4 rounded-lg border border-zinc-700">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-zinc-100">Organizing thoughts...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Canvas;
