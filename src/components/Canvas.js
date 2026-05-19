import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { ReactFlow, Background, Controls, MiniMap, useNodesState, useEdgesState, } from 'reactflow';
import 'reactflow/dist/style.css';
import MindCard from './MindCard';
import { createFlowNodes, createFlowEdges, layoutNodes } from '../utils/layoutEngine';
const nodeTypes = {
    mindCard: MindCard,
};
const Canvas = ({ nodes: mindNodes, edges: mindEdges }) => {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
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
    return (_jsxs("div", { className: "w-full h-screen flex-1 relative", children: [_jsxs(ReactFlow, { nodes: nodes, edges: edges, onNodesChange: onNodesChange, onEdgesChange: onEdgesChange, nodeTypes: nodeTypes, fitView: true, children: [_jsx(Background, { color: "#374151", gap: 12, size: 1, style: {
                            backgroundColor: 'rgba(15, 23, 42, 0.5)',
                        } }), _jsx(Controls, {}), _jsx(MiniMap, { style: {
                            backgroundColor: 'rgba(24, 33, 55, 0.8)',
                            border: '1px solid rgba(71, 85, 105, 0.3)',
                        } })] }), isLayouting && (_jsx("div", { className: "absolute inset-0 bg-black/20 flex items-center justify-center rounded-lg", children: _jsx("div", { className: "bg-zinc-800 px-6 py-4 rounded-lg border border-zinc-700", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-4 h-4 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" }), _jsx("span", { className: "text-zinc-100", children: "Organizing thoughts..." })] }) }) }))] }));
};
export default Canvas;
