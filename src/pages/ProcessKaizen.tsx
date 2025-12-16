import { MainLayout } from '@/components/layout/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Cog, TrendingUp, TrendingDown, AlertCircle, Link } from 'lucide-react';
import { useState } from 'react';

const machines = [
  {
    id: 'cnc-01',
    name: 'CNC Machine 01',
    line: 'Line 1',
    oee: { availability: 87, performance: 92, quality: 98.5 },
    downtimeReasons: [
      { reason: 'Setup/Changeover', hours: 12 },
      { reason: 'Breakdown', hours: 8 },
      { reason: 'Material Shortage', hours: 4 },
    ],
    cycleTime: 45,
    targetCycleTime: 40,
    setupTime: 25,
    targetSetupTime: 15,
    kaizens: 6,
  },
  {
    id: 'weld-02',
    name: 'Welding Robot 02',
    line: 'Line 2',
    oee: { availability: 78, performance: 88, quality: 96 },
    downtimeReasons: [
      { reason: 'Breakdown', hours: 18 },
      { reason: 'Scheduled Maintenance', hours: 10 },
      { reason: 'Quality Issues', hours: 6 },
    ],
    cycleTime: 32,
    targetCycleTime: 28,
    setupTime: 18,
    targetSetupTime: 12,
    kaizens: 8,
  },
];

export default function ProcessKaizen() {
  const [selectedMachine, setSelectedMachine] = useState(machines[0].id);
  const machine = machines.find(m => m.id === selectedMachine) || machines[0];
  
  const overallOEE = (machine.oee.availability * machine.oee.performance * machine.oee.quality) / 10000;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Process Kaizen</h1>
            <p className="text-muted-foreground">Machine-level performance and improvement tracking</p>
          </div>
          <div className="flex gap-3">
            <Select value={selectedMachine} onValueChange={setSelectedMachine}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select machine" />
              </SelectTrigger>
              <SelectContent>
                {machines.map(m => (
                  <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button>
              <Link className="h-4 w-4 mr-2" />
              Link Kaizen
            </Button>
          </div>
        </div>

        {/* Machine Header */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-14 w-14 rounded-xl bg-primary/20 flex items-center justify-center">
              <Cog className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">{machine.name}</h2>
              <p className="text-muted-foreground">{machine.line}</p>
            </div>
            <Badge variant="default" className="ml-auto">{machine.kaizens} Active Kaizens</Badge>
          </div>

          {/* OEE */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-secondary/50 rounded-lg text-center">
              <p className="text-3xl font-bold text-primary">{overallOEE.toFixed(1)}%</p>
              <p className="text-sm text-muted-foreground mt-1">Overall OEE</p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Availability</span>
                <span className="text-sm font-medium">{machine.oee.availability}%</span>
              </div>
              <Progress value={machine.oee.availability} className="h-2" />
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Performance</span>
                <span className="text-sm font-medium">{machine.oee.performance}%</span>
              </div>
              <Progress value={machine.oee.performance} className="h-2" />
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Quality</span>
                <span className="text-sm font-medium">{machine.oee.quality}%</span>
              </div>
              <Progress value={machine.oee.quality} className="h-2" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Cycle Time & Setup */}
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Time Analysis</h3>
            <div className="space-y-4">
              <div className="p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Cycle Time</span>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">{machine.cycleTime}s</span>
                    <TrendingDown className="h-4 w-4 text-destructive" />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Target: {machine.targetCycleTime}s</span>
                  <Badge variant="destructive" className="text-[10px]">
                    +{machine.cycleTime - machine.targetCycleTime}s over target
                  </Badge>
                </div>
                <Progress 
                  value={(machine.targetCycleTime / machine.cycleTime) * 100} 
                  className="h-2 mt-2" 
                />
              </div>
              <div className="p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Setup Time</span>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">{machine.setupTime}min</span>
                    <TrendingDown className="h-4 w-4 text-destructive" />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Target: {machine.targetSetupTime}min</span>
                  <Badge variant="warning" className="text-[10px]">
                    +{machine.setupTime - machine.targetSetupTime}min over target
                  </Badge>
                </div>
                <Progress 
                  value={(machine.targetSetupTime / machine.setupTime) * 100} 
                  className="h-2 mt-2" 
                />
              </div>
            </div>
          </div>

          {/* Downtime Analysis */}
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Downtime Reasons (Last 30 Days)</h3>
            <div className="space-y-3">
              {machine.downtimeReasons.map((reason, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    <span className="text-sm">{reason.reason}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">{reason.hours}h</span>
                    <p className="text-xs text-muted-foreground">
                      {((reason.hours / machine.downtimeReasons.reduce((sum, r) => sum + r.hours, 0)) * 100).toFixed(0)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total Downtime</span>
                <span className="font-semibold">
                  {machine.downtimeReasons.reduce((sum, r) => sum + r.hours, 0)}h
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Linked Kaizens */}
        <div className="glass-card p-6">
          <h3 className="font-semibold mb-4">Linked Kaizens</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Reduce setup time by 40%', status: 'in_progress', category: 'downtime' },
              { title: 'Improve cycle time consistency', status: 'approved', category: 'quality' },
              { title: 'Implement TPM checklist', status: 'implemented', category: 'downtime' },
            ].map((kaizen, index) => (
              <div key={index} className="p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
                <h4 className="font-medium text-sm mb-2">{kaizen.title}</h4>
                <div className="flex gap-2">
                  <Badge variant={kaizen.status.replace('_', '') as any} className="text-[10px]">
                    {kaizen.status.replace('_', ' ')}
                  </Badge>
                  <Badge variant={kaizen.category as any} className="text-[10px]">
                    {kaizen.category}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
