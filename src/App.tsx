import { useState } from 'react';
import { motion } from 'framer-motion';

import InputPanel from './components/InputPanel';
import Canvas from './components/Canvas';
import { processContent } from './utils/aiOrganizer';
import { MindNode } from './types';

interface ProcessedData {
  nodes: MindNode[];
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
}

function App() {
  const [processedData, setProcessedData] = useState<ProcessedData>({
    nodes: [],
    edges: [],
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (content: string) => {
    setIsProcessing(true);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const data = processContent(content);
    setProcessedData(data);

    setIsProcessing(false);
  };

  return (
    <div className="flex h-screen w-full bg-zinc-900">
      <InputPanel onSubmit={handleSubmit} isProcessing={isProcessing} />

      <div className="ml-96 flex-1 flex flex-col relative overflow-hidden">
        {processedData.nodes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="absolute inset-0 flex items-center justify-center flex-col gap-8 text-center"
          >
            <div className="space-y-4">
              <div className="text-6xl mb-4">🌀</div>
              <h2 className="text-3xl font-bold text-zinc-100">
                Welcome to Chaos to Clarity
              </h2>
              <p className="text-zinc-400 text-lg max-w-md">
                Paste your messy thoughts, tasks, and ideas on the left panel.
                Watch as AI organizes them into connected, draggable cards.
              </p>
            </div>

            <div className="bg-gradient-to-b from-zinc-800 to-zinc-900 border border-zinc-700 rounded-xl p-6 max-w-md text-left">
              <h3 className="font-bold text-zinc-100 mb-3">Features:</h3>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li>✨ AI-powered categorization</li>
                <li>🎯 Automatic layout with force-directed positioning</li>
                <li>🖱️ Draggable, interactive cards</li>
                <li>🔍 Zoomable and pannable canvas</li>
                <li>🌙 Beautiful dark theme</li>
                <li>⚡ Smooth animations</li>
              </ul>
            </div>

            <div className="text-zinc-500 text-sm">
              Keyboard tip: Ctrl+Enter to organize faster
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Canvas nodes={processedData.nodes} edges={processedData.edges} />
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default App;
