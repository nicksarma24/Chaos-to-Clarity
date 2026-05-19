const categoryKeywords = {
    Tasks: ['todo', 'task', 'do', 'implement', 'build', 'fix', 'create', 'finish', 'complete', 'deadline', 'urgent', 'asap', 'action'],
    Ideas: ['idea', 'concept', 'think', 'maybe', 'consider', 'what if', 'imagine', 'brainstorm', 'potential', 'possibility'],
    Research: ['research', 'investigate', 'learn', 'study', 'understand', 'explore', 'analyze', 'look into', 'check', 'find out', 'question'],
    Risks: ['risk', 'danger', 'problem', 'issue', 'error', 'bug', 'fail', 'break', 'concern', 'worry', 'threat', 'critical', 'urgent'],
    Priorities: ['priority', 'important', 'critical', 'key', 'main', 'essential', 'must', 'high priority', 'focus', 'important'],
};
export function categorizeContent(text) {
    const lowerText = text.toLowerCase();
    const scores = {
        Tasks: 0,
        Ideas: 0,
        Research: 0,
        Risks: 0,
        Priorities: 0,
    };
    for (const [category, keywords] of Object.entries(categoryKeywords)) {
        keywords.forEach(keyword => {
            if (lowerText.includes(keyword)) {
                scores[category] += 1;
            }
        });
    }
    let maxScore = 0;
    let bestCategory = 'Ideas';
    for (const [category, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            bestCategory = category;
        }
    }
    return maxScore > 0 ? bestCategory : 'Ideas';
}
export function splitIntoItems(text) {
    // Split by newlines, bullet points, or multiple spaces
    return text
        .split(/[\n\r•\-\*]|(?:\s{2,})/)
        .map(item => item.trim())
        .filter(item => item.length > 3)
        .slice(0, 20); // Limit to 20 items
}
export function processContent(input) {
    const items = splitIntoItems(input);
    let nodeId = 0;
    const nodes = items.map((item) => ({
        id: `node-${nodeId++}`,
        content: item,
        category: categorizeContent(item),
        timestamp: new Date(),
    }));
    const edges = [];
    // Create connections between related categories
    const categoryMap = new Map();
    nodes.forEach(node => {
        if (!categoryMap.has(node.category)) {
            categoryMap.set(node.category, []);
        }
        categoryMap.get(node.category).push(node.id);
    });
    // Connect nodes within same category loosely
    for (const nodeIds of categoryMap.values()) {
        for (let i = 0; i < nodeIds.length - 1; i++) {
            if (Math.random() > 0.6) { // 40% chance of connection
                edges.push({
                    id: `edge-${nodeIds[i]}-${nodeIds[i + 1]}`,
                    source: nodeIds[i],
                    target: nodeIds[i + 1],
                });
            }
        }
    }
    return { nodes, edges };
}
