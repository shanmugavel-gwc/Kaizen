import { MainLayout } from '@/components/layout/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, AlertTriangle, Link } from 'lucide-react';

const valueStreamStages = [
  { id: 1, name: 'Raw Material', leadTime: 2, bottleneck: false, kaizens: 3 },
  { id: 2, name: 'Cutting', leadTime: 4, bottleneck: false, kaizens: 5 },
  { id: 3, name: 'Machining', leadTime: 12, bottleneck: true, kaizens: 8 },
  { id: 4, name: 'Assembly', leadTime: 6, bottleneck: false, kaizens: 4 },
  { id: 5, name: 'Testing', leadTime: 3, bottleneck: false, kaizens: 2 },
  { id: 6, name: 'Packaging', leadTime: 2, bottleneck: false, kaizens: 1 },
  { id: 7, name: 'Shipping', leadTime: 1, bottleneck: false, kaizens: 0 },
];

export default function FlowKaizen() {
  const totalLeadTime = valueStreamStages.reduce((sum, stage) => sum + stage.leadTime, 0);

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Flow Kaizen</h1>
            <p className="text-muted-foreground">Value stream optimization and lead time reduction</p>
          </div>
          <Button>
            <Link className="h-4 w-4 mr-2" />
            Link Kaizen to Stage
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="kpi-card">
            <p className="text-2xl font-bold">{totalLeadTime} days</p>
            <p className="text-sm text-muted-foreground">Total Lead Time</p>
          </div>
          <div className="kpi-card">
            <p className="text-2xl font-bold">{valueStreamStages.length}</p>
            <p className="text-sm text-muted-foreground">Value Stream Stages</p>
          </div>
          <div className="kpi-card">
            <p className="text-2xl font-bold text-destructive">1</p>
            <p className="text-sm text-muted-foreground">Bottlenecks Identified</p>
          </div>
          <div className="kpi-card">
            <p className="text-2xl font-bold text-primary">
              {valueStreamStages.reduce((sum, s) => sum + s.kaizens, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Linked Kaizens</p>
          </div>
        </div>

        {/* Value Stream Map */}
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-6">Value Stream Map</h3>
          <div className="overflow-x-auto scrollbar-thin pb-4">
            <div className="flex items-center gap-2 min-w-max">
              {valueStreamStages.map((stage, index) => (
                <div key={stage.id} className="flex items-center">
                  <div
                    className={`
                      relative p-4 rounded-lg min-w-[160px] border-2 transition-all
                      ${stage.bottleneck 
                        ? 'border-destructive bg-destructive/10' 
                        : 'border-border bg-card hover:border-primary/50'
                      }
                    `}
                  >
                    {stage.bottleneck && (
                      <div className="absolute -top-2 -right-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                      </div>
                    )}
                    <h4 className="font-medium text-sm mb-2">{stage.name}</h4>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                      <Clock className="h-3 w-3" />
                      <span>{stage.leadTime} days</span>
                    </div>
                    <Badge variant={stage.kaizens > 0 ? 'default' : 'secondary'} className="text-[10px]">
                      {stage.kaizens} Kaizens
                    </Badge>
                  </div>
                  {index < valueStreamStages.length - 1 && (
                    <ArrowRight className="h-5 w-5 text-muted-foreground mx-2 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Improvement Opportunities */}
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-4">Improvement Opportunities</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
              <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium">Machining Bottleneck</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Lead time of 12 days is 40% of total. Consider adding capacity or reducing batch sizes.
                </p>
                <div className="flex gap-2 mt-3">
                  <Badge variant="high">High Priority</Badge>
                  <Badge variant="quality">8 Active Kaizens</Badge>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-warning/10 rounded-lg border border-warning/20">
              <Clock className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium">Assembly Wait Time</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Parts waiting in queue before assembly. Implement pull system to reduce WIP.
                </p>
                <div className="flex gap-2 mt-3">
                  <Badge variant="medium">Medium Priority</Badge>
                  <Badge variant="downtime">4 Active Kaizens</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
