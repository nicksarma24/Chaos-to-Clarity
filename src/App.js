import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { motion } from 'framer-motion';
import InputPanel from './components/InputPanel';
import Canvas from './components/Canvas';
import { processContent } from './utils/aiOrganizer';
function App() {
    const [processedData, setProcessedData] = useState({
        nodes: [],
        edges: [],
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const handleSubmit = async (content) => {
        setIsProcessing(true);
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 800));
        const data = processContent(content);
        setProcessedData(data);
        setIsProcessing(false);
    };
    return (_jsxs("div", { className: "flex h-screen w-full bg-zinc-900", children: [_jsx(InputPanel, { onSubmit: handleSubmit, isProcessing: isProcessing }), _jsx("div", { className: "ml-96 flex-1 flex flex-col relative overflow-hidden", children: processedData.nodes.length === 0 ? (_jsxs(motion.div, { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.5, delay: 0.2 }, className: "absolute inset-0 flex items-center justify-center flex-col gap-8 text-center", children: [_jsxs("div", { className: "space-y-4", children: [_jsx("div", { className: "text-6xl mb-4", children: "\uD83C\uDF00" }), _jsx("h2", { className: "text-3xl font-bold text-zinc-100", children: "Welcome to Chaos to Clarity" }), _jsx("p", { className: "text-zinc-400 text-lg max-w-md", children: "Paste your messy thoughts, tasks, and ideas on the left panel. Watch as AI organizes them into connected, draggable cards." })] }), _jsxs("div", { className: "bg-gradient-to-b from-zinc-800 to-zinc-900 border border-zinc-700 rounded-xl p-6 max-w-md text-left", children: [_jsx("h3", { className: "font-bold text-zinc-100 mb-3", children: "Features:" }), _jsxs("ul", { className: "space-y-2 text-sm text-zinc-300", children: [_jsx("li", { children: "\u2728 AI-powered categorization" }), _jsx("li", { children: "\uD83C\uDFAF Automatic layout with force-directed positioning" }), _jsx("li", { children: "\uD83D\uDDB1\uFE0F Draggable, interactive cards" }), _jsx("li", { children: "\uD83D\uDD0D Zoomable and pannable canvas" }), _jsx("li", { children: "\uD83C\uDF19 Beautiful dark theme" }), _jsx("li", { children: "\u26A1 Smooth animations" })] })] }), _jsx("div", { className: "text-zinc-500 text-sm", children: "Keyboard tip: Ctrl+Enter to organize faster" })] })) : (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 }, className: "absolute inset-0", children: _jsx(Canvas, { nodes: processedData.nodes, edges: processedData.edges }) })) })] }));
}
export default App;
