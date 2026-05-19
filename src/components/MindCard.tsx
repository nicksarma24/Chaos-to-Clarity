import { FC, memo } from 'react';
import { Handle, Position } from 'reactflow';
import { CATEGORY_COLORS, CATEGORY_ICONS, CategoryType } from '../types';

interface MindCardProps {
  data: {
    label: string;
    category: CategoryType;
  };
}

const MindCard: FC<MindCardProps> = memo(({ data }) => {
  const colors = CATEGORY_COLORS[data.category];
  const icon = CATEGORY_ICONS[data.category];

  return (
    <div
      className={`node-card p-4 rounded-lg border-2 shadow-lg min-w-[200px] max-w-[250px] transform hover:scale-105 transition-transform ${colors}`}
    >
      <Handle type="target" position={Position.Top} />
      
      <div className="flex items-start gap-2 mb-2">
        <span className="text-xl">{icon}</span>
        <span className="text-xs font-bold uppercase opacity-75">
          {data.category}
        </span>
      </div>
      
      <p className="text-sm leading-relaxed line-clamp-4">
        {data.label}
      </p>
      
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
});

MindCard.displayName = 'MindCard';

export default MindCard;
