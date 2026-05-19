import { FC, useState } from 'react';
import { motion } from 'framer-motion';

interface InputPanelProps {
  onSubmit: (content: string) => void;
  isProcessing: boolean;
}

const InputPanel: FC<InputPanelProps> = ({ onSubmit, isProcessing }) => {
  const [input, setInput] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = () => {
    if (input.trim()) {
      onSubmit(input);
      setInput('');
      setIsExpanded(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey && e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed left-4 top-4 bottom-4 w-80 bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-xl border border-zinc-700 shadow-2xl flex flex-col z-10"
    >
      <div className="p-6 border-b border-zinc-700">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Chaos to Clarity
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Organize your thoughts
        </p>
      </div>

      <div className="flex-1 overflow-hidden p-6 flex flex-col">
        <label className="text-sm font-semibold text-zinc-300 mb-3">
          Paste your messy thoughts:
        </label>

        <motion.textarea
          animate={{ height: isExpanded ? '300px' : '120px' }}
          className="flex-1 bg-zinc-900 border border-zinc-600 rounded-lg p-4 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 resize-none"
          placeholder="Tasks to do...
Ideas and brainstorms...
Questions to research...
Potential risks...
Priorities..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          onKeyDown={handleKeyDown}
        />

        <p className="text-xs text-zinc-500 mt-2">
          💡 Tip: Separate items with lines or bullet points
        </p>
      </div>

      <div className="p-6 border-t border-zinc-700 flex gap-3">
        <button
          onClick={handleSubmit}
          disabled={!input.trim() || isProcessing}
          className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all transform hover:scale-105"
        >
          {isProcessing ? 'Processing...' : 'Organize'}
        </button>
        {input && (
          <button
            onClick={() => setInput('')}
            className="px-4 py-3 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-zinc-300 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      <div className="px-6 pb-4 text-xs text-zinc-500 bg-zinc-900/50">
        <p>Categories:</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {['Tasks', 'Ideas', 'Research', 'Risks', 'Priorities'].map(cat => (
            <span
              key={cat}
              className="px-2 py-1 bg-zinc-800 rounded text-zinc-400"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default InputPanel;
