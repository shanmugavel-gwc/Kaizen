import { KanbanCard } from './KanbanCard';
import { Kaizen, KaizenStatus } from '@/types/kaizen';
import { cn } from '@/lib/utils';

interface KanbanColumnProps {
  status: KaizenStatus;
  title: string;
  kaizens: Kaizen[];
  onCardClick?: (kaizen: Kaizen) => void;
}

const statusColors: Record<KaizenStatus, string> = {
  new: 'bg-status-new',
  under_review: 'bg-status-review',
  approved: 'bg-status-approved',
  in_progress: 'bg-status-progress',
  implemented: 'bg-status-implemented',
  verified: 'bg-status-verified',
  standardized: 'bg-status-standardized',
  closed: 'bg-status-closed',
};

export function KanbanColumn({ status, title, kaizens, onCardClick }: KanbanColumnProps) {
  return (
    <div className="kanban-column min-w-[280px] max-w-[280px]">
      <div className="flex items-center gap-2 mb-3 sticky top-0 bg-secondary/30 py-2">
        <div className={cn('h-2 w-2 rounded-full', statusColors[status])} />
        <h3 className="font-medium text-sm">{title}</h3>
        <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
          {kaizens.length}
        </span>
      </div>
      <div className="space-y-2">
        {kaizens.map((kaizen) => (
          <KanbanCard
            key={kaizen.id}
            kaizen={kaizen}
            onClick={() => onCardClick?.(kaizen)}
          />
        ))}
      </div>
    </div>
  );
}
