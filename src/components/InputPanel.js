import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { motion } from 'framer-motion';
const InputPanel = ({ onSubmit, isProcessing }) => {
    const [input, setInput] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);
    const handleSubmit = () => {
        if (input.trim()) {
            onSubmit(input);
            setInput('');
            setIsExpanded(false);
        }
    };
    const handleKeyDown = (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            handleSubmit();
        }
    };
    return (_jsxs(motion.div, { initial: { x: -100, opacity: 0 }, animate: { x: 0, opacity: 1 }, transition: { duration: 0.5 }, className: "fixed left-4 top-4 bottom-4 w-80 bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-xl border border-zinc-700 shadow-2xl flex flex-col z-10", children: [_jsxs("div", { className: "p-6 border-b border-zinc-700", children: [_jsx("h1", { className: "text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent", children: "Chaos to Clarity" }), _jsx("p", { className: "text-xs text-zinc-400 mt-1", children: "Organize your thoughts" })] }), _jsxs("div", { className: "flex-1 overflow-hidden p-6 flex flex-col", children: [_jsx("label", { className: "text-sm font-semibold text-zinc-300 mb-3", children: "Paste your messy thoughts:" }), _jsx(motion.textarea, { animate: { height: isExpanded ? '300px' : '120px' }, className: "flex-1 bg-zinc-900 border border-zinc-600 rounded-lg p-4 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 resize-none", placeholder: "Tasks to do...\nIdeas and brainstorms...\nQuestions to research...\nPotential risks...\nPriorities...", value: input, onChange: (e) => setInput(e.target.value), onFocus: () => setIsExpanded(true), onKeyDown: handleKeyDown }), _jsx("p", { className: "text-xs text-zinc-500 mt-2", children: "\uD83D\uDCA1 Tip: Separate items with lines or bullet points" })] }), _jsxs("div", { className: "p-6 border-t border-zinc-700 flex gap-3", children: [_jsx("button", { onClick: handleSubmit, disabled: !input.trim() || isProcessing, className: "flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all transform hover:scale-105", children: isProcessing ? 'Processing...' : 'Organize' }), input && (_jsx("button", { onClick: () => setInput(''), className: "px-4 py-3 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-zinc-300 transition-colors", children: "Clear" }))] }), _jsxs("div", { className: "px-6 pb-4 text-xs text-zinc-500 bg-zinc-900/50", children: [_jsx("p", { children: "Categories:" }), _jsx("div", { className: "flex flex-wrap gap-2 mt-2", children: ['Tasks', 'Ideas', 'Research', 'Risks', 'Priorities'].map(cat => (_jsx("span", { className: "px-2 py-1 bg-zinc-800 rounded text-zinc-400", children: cat }, cat))) })] })] }));
};
export default InputPanel;
