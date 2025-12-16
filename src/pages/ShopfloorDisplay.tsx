import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { mockKaizens } from '@/data/mockKaizens';
import { format } from 'date-fns';
import { Zap, Clock, User, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ShopfloorDisplay() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter for today's active kaizens
  const todaysKaizens = mockKaizens
    .filter(k => ['in_progress', 'approved'].includes(k.status))
    .slice(0, 8);

  const stats = {
    total: todaysKaizens.length,
    onTrack: todaysKaizens.filter(k => new Date(k.dueDate) >= new Date()).length,
    overdue: todaysKaizens.filter(k => new Date(k.dueDate) < new Date()).length,
  };

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-xl bg-primary flex items-center justify-center">
            <Zap className="h-10 w-10 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Shopfloor Display</h1>
            <p className="text-xl text-muted-foreground">Today's Kaizen Actions</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-5xl font-bold font-mono">{format(currentTime, 'HH:mm:ss')}</p>
          <p className="text-xl text-muted-foreground">{format(currentTime, 'EEEE, MMMM d, yyyy')}</p>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 text-center">
          <p className="text-6xl font-bold text-primary">{stats.total}</p>
          <p className="text-xl text-muted-foreground mt-2">Active Actions</p>
        </div>
        <div className="glass-card p-6 text-center">
          <p className="text-6xl font-bold text-success">{stats.onTrack}</p>
          <p className="text-xl text-muted-foreground mt-2">On Track</p>
        </div>
        <div className="glass-card p-6 text-center">
          <p className="text-6xl font-bold text-destructive">{stats.overdue}</p>
          <p className="text-xl text-muted-foreground mt-2">Overdue</p>
        </div>
      </div>

      {/* Action Items */}
      <div className="glass-card p-6">
        <h2 className="text-2xl font-bold mb-6">Action Items</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {todaysKaizens.map((kaizen) => {
            const isOverdue = new Date(kaizen.dueDate) < new Date();
            return (
              <div
                key={kaizen.id}
                className={`
                  p-5 rounded-xl border-2 transition-all
                  ${isOverdue 
                    ? 'border-destructive bg-destructive/5' 
                    : 'border-border bg-card hover:border-primary/50'
                  }
                `}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{kaizen.title}</h3>
                    <p className="text-lg text-muted-foreground mb-3">
                      {kaizen.machine} • {kaizen.line}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-lg">
                        <User className="h-5 w-5 text-muted-foreground" />
                        <span>{kaizen.owner.name}</span>
                      </div>
                      <div className={`flex items-center gap-2 text-lg ${isOverdue ? 'text-destructive' : ''}`}>
                        <Clock className="h-5 w-5" />
                        <span>{format(new Date(kaizen.dueDate), 'MMM d')}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {isOverdue ? (
                      <AlertCircle className="h-8 w-8 text-destructive" />
                    ) : (
                      <CheckCircle2 className="h-8 w-8 text-success" />
                    )}
                    <Badge 
                      variant={kaizen.priority as any} 
                      className="text-sm px-3 py-1"
                    >
                      {kaizen.priority}
                    </Badge>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Auto-refresh indicator */}
      <div className="fixed bottom-4 right-4 flex items-center gap-2 text-sm text-muted-foreground">
        <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
        <span>Auto-refreshing</span>
      </div>
    </div>
  );
}
