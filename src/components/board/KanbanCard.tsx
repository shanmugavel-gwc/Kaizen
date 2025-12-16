import { Badge } from '@/components/ui/badge';
import { Calendar, User } from 'lucide-react';
import { Kaizen, KaizenStatus, Priority, KaizenCategory } from '@/types/kaizen';
import { format } from 'date-fns';

interface KanbanCardProps {
  kaizen: Kaizen;
  onClick?: () => void;
}

const priorityVariants: Record<Priority, 'low' | 'medium' | 'high' | 'critical'> = {
  low: 'low',
  medium: 'medium',
  high: 'high',
  critical: 'critical',
};

const categoryVariants: Record<KaizenCategory, 'quality' | 'downtime' | 'safety' | 'cost' | 'energy'> = {
  quality: 'quality',
  downtime: 'downtime',
  delay: 'downtime',
  safety: 'safety',
  cost: 'cost',
  energy: 'energy',
};

export function KanbanCard({ kaizen, onClick }: KanbanCardProps) {
  const isOverdue = new Date(kaizen.dueDate) < new Date() && kaizen.status !== 'closed';

  return (
    <div
      className="kanban-card group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">
          {kaizen.title}
        </h4>
        <Badge variant={priorityVariants[kaizen.priority]} className="flex-shrink-0">
          {kaizen.priority}
        </Badge>
      </div>

      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
        {kaizen.machine} • {kaizen.line}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <Badge variant={categoryVariants[kaizen.category]} className="text-[10px]">
          {kaizen.category}
        </Badge>
        <Badge variant={kaizen.type === 'flow' ? 'default' : 'secondary'} className="text-[10px]">
          {kaizen.type}
        </Badge>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <User className="h-3 w-3" />
          <span className="truncate max-w-[80px]">{kaizen.owner.name}</span>
        </div>
        <div className={`flex items-center gap-1 ${isOverdue ? 'text-destructive' : ''}`}>
          <Calendar className="h-3 w-3" />
          <span>{format(new Date(kaizen.dueDate), 'MMM d')}</span>
        </div>
      </div>
    </div>
  );
}
