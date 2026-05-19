# Chaos to Clarity 🌀

An AI-powered interactive workspace for organizing messy thoughts, tasks, ideas, and notes into beautiful, categorized, draggable cards on a zoomable canvas.

## Features ✨

- **AI-Powered Organization**: Automatically categorizes content into:
  - Tasks (✓) - Action items and to-dos
  - Ideas (💡) - Brainstorms and concepts
  - Research (🔬) - Questions and investigations
  - Risks (⚠️) - Concerns and potential issues
  - Priorities (⭐) - Important items and focus areas

- **Interactive Canvas**: 
  - Zoomable and pannable with smooth interactions
  - Draggable cards for custom arrangement
  - Animated node connections showing relationships
  - Mini map for navigation

- **Modern UI**:
  - Beautiful dark theme with gradient backgrounds
  - Smooth animations and transitions
  - Responsive layout
  - Real-time processing feedback

- **Force-Directed Layout**: Automatic hierarchical node positioning that adapts to content volume

## Getting Started 🚀

### Prerequisites
- Node.js 20+
- npm 10+

### Installation

```bash
# Navigate to project
cd /home/nikhil/Downloads/Jetro/projects/chaos-to-clarity

# Install dependencies (already done)
npm install

# Start dev server
npm run dev
```

The app will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## How to Use 📝

1. **Paste Your Content**: Copy messy thoughts, tasks, notes into the input panel on the left
2. **Organize**: Click "Organize" or press Ctrl+Enter
3. **Explore**: Interact with the canvas:
   - **Drag** cards to rearrange
   - **Zoom** with scroll wheel
   - **Pan** by clicking and dragging empty space
   - **View connections** between related items
4. **Clear**: Use the Clear button to start fresh

### Tips
- Separate items with line breaks or bullet points for better categorization
- The AI learns from keywords in your content
- Up to 20 items are processed per submission

## Project Structure 📂

```
src/
├── components/
│   ├── InputPanel.tsx      # Left-side input form
│   ├── Canvas.tsx          # React Flow canvas
│   └── MindCard.tsx        # Individual node component
├── types/
│   └── index.ts            # TypeScript interfaces
├── utils/
│   ├── aiOrganizer.ts      # Mock AI categorization
│   └── layoutEngine.ts     # Force-directed layout
├── App.tsx                 # Main component
├── main.tsx                # Entry point
└── index.css               # Tailwind styles
```

## Technology Stack 🛠️

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Flow** - Interactive node canvas
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Vite** - Build tool

## How It Works 🧠

### Categorization Algorithm
The mock AI uses keyword matching to categorize content:
- Each category has associated keywords
- Content is scored based on keyword frequency
- Highest scoring category wins
- Default category is "Ideas" if no keywords match

### Layout Algorithm
Uses force-directed positioning with:
- Category centers placed in circular arrangement
- Nodes positioned around their category centers
- Repulsion forces to prevent overlap
- Boundary constraints to keep content on canvas

## Customization 🎨

### Add New Categories

Edit `src/types/index.ts`:
```typescript
export type CategoryType = 'Tasks' | 'Ideas' | 'Research' | 'Risks' | 'Priorities' | 'YourCategory';
```

Update `src/utils/aiOrganizer.ts`:
```typescript
const categoryKeywords = {
  // ... existing categories
  YourCategory: ['keyword1', 'keyword2'],
};
```

### Change Colors

Edit `tailwind.config.js` and `src/types/index.ts`:
```typescript
export const CATEGORY_COLORS: Record<CategoryType, string> = {
  // ... existing colors
  YourCategory: 'bg-yourcolor-900/50 border-yourcolor-500/50 text-yourcolor-100',
};
```

## Future Enhancements 🚀

- Real AI integration (OpenAI, Claude, local models)
- Save/load workspaces
- Collaboration features
- Custom category creation
- Advanced filtering and search
- Export to various formats (PDF, markdown)
- Dark/light theme toggle
- Keyboard shortcuts reference
- Undo/redo functionality

## Performance 📊

- Builds to ~400KB (gzipped ~131KB)
- Fast layout computation even with 20+ nodes
- Smooth 60fps animations
- Minimal bundle size with modern dependencies

## Keyboard Shortcuts ⌨️

- `Ctrl+Enter` - Quick organize
- `Scroll` - Zoom in/out
- `Click+Drag` - Pan the canvas
- `Drag Cards` - Rearrange manually

## License 📄

MIT

## Author 👨‍💻

Built with ❤️ using React Flow and Tailwind CSS

---

**Ready to transform chaos into clarity?** Open the app and start pasting! 🎉
