import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../types';
const MindCard = memo(({ data }) => {
    const colors = CATEGORY_COLORS[data.category];
    const icon = CATEGORY_ICONS[data.category];
    return (_jsxs("div", { className: `node-card p-4 rounded-lg border-2 shadow-lg min-w-[200px] max-w-[250px] transform hover:scale-105 transition-transform ${colors}`, children: [_jsx(Handle, { type: "target", position: Position.Top }), _jsxs("div", { className: "flex items-start gap-2 mb-2", children: [_jsx("span", { className: "text-xl", children: icon }), _jsx("span", { className: "text-xs font-bold uppercase opacity-75", children: data.category })] }), _jsx("p", { className: "text-sm leading-relaxed line-clamp-4", children: data.label }), _jsx(Handle, { type: "source", position: Position.Bottom })] }));
});
MindCard.displayName = 'MindCard';
export default MindCard;
