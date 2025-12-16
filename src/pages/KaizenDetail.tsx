import { MainLayout } from '@/components/layout/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockKaizens } from '@/data/mockKaizens';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import {
  ArrowLeft,
  Calendar,
  User,
  MapPin,
  Cog,
  Clock,
  CheckCircle2,
  FileText,
  Image,
  MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const timelineSteps = [
  { id: 1, name: 'Identification', status: 'completed' },
  { id: 2, name: 'Ideas & Plan', status: 'completed' },
  { id: 3, name: 'Implementation', status: 'current' },
  { id: 4, name: 'Review', status: 'pending' },
  { id: 5, name: 'Standardization', status: 'pending' },
];

export default function KaizenDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const kaizen = mockKaizens.find(k => k.id === id);

  if (!kaizen) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Kaizen not found</p>
          <Button variant="link" onClick={() => navigate('/board')}>
            Go back to board
          </Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold">{kaizen.title}</h1>
                <Badge variant={kaizen.status.replace('_', '') as any}>
                  {kaizen.status.replace('_', ' ')}
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {kaizen.plant} • {kaizen.line}
                </span>
                <span className="flex items-center gap-1">
                  <Cog className="h-4 w-4" />
                  {kaizen.machine}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {kaizen.owner.name}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Due {format(new Date(kaizen.dueDate), 'MMM d, yyyy')}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge variant={kaizen.category as any}>{kaizen.category}</Badge>
            <Badge variant={kaizen.priority as any}>{kaizen.priority}</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Timeline */}
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4">Kaizen Timeline</h3>
              <div className="flex items-center justify-between">
                {timelineSteps.map((step, index) => (
                  <div key={step.id} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          'h-10 w-10 rounded-full flex items-center justify-center',
                          step.status === 'completed'
                            ? 'bg-success text-success-foreground'
                            : step.status === 'current'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary text-muted-foreground'
                        )}
                      >
                        {step.status === 'completed' ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          step.id
                        )}
                      </div>
                      <p className="text-xs mt-2 text-center max-w-[80px]">{step.name}</p>
                    </div>
                    {index < timelineSteps.length - 1 && (
                      <div
                        className={cn(
                          'h-0.5 w-12 lg:w-20 mx-1',
                          step.status === 'completed' ? 'bg-success' : 'bg-secondary'
                        )}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4">Problem Description</h3>
              <p className="text-muted-foreground">{kaizen.description}</p>
            </div>

            {/* KPIs */}
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4">KPI Tracking</h3>
              <div className="grid grid-cols-3 gap-4">
                {kaizen.baselineKPIs && Object.entries(kaizen.baselineKPIs).map(([key, value]) => (
                  <div key={key} className="text-center p-4 bg-secondary/50 rounded-lg">
                    <p className="text-2xl font-bold text-primary">
                      {typeof value === 'number' ? value.toFixed(1) : value}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize mt-1">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                  </div>
                ))}
              </div>
              {kaizen.improvementPercentage && (
                <div className="mt-4 p-4 bg-success/10 rounded-lg text-center">
                  <p className="text-3xl font-bold text-success">+{kaizen.improvementPercentage}%</p>
                  <p className="text-sm text-muted-foreground">Overall Improvement</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="glass-card p-4">
              <h3 className="font-semibold mb-4">Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  View Documents
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Image className="h-4 w-4 mr-2" />
                  Evidence Gallery
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Comments (5)
                </Button>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="glass-card p-4">
              <h3 className="font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { action: 'Status changed to In Progress', time: '2 hours ago' },
                  { action: 'Action item completed', time: '1 day ago' },
                  { action: 'Comment added by Sarah', time: '2 days ago' },
                  { action: 'Evidence uploaded', time: '3 days ago' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                    <div>
                      <p className="text-sm">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team */}
            <div className="glass-card p-4">
              <h3 className="font-semibold mb-4">Team</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium text-primary">
                    {kaizen.owner.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{kaizen.owner.name}</p>
                    <p className="text-xs text-muted-foreground">Owner</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-info/20 flex items-center justify-center text-sm font-medium text-info">
                    {kaizen.createdBy.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{kaizen.createdBy.name}</p>
                    <p className="text-xs text-muted-foreground">Created by</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
