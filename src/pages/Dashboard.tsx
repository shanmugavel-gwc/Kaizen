import { MainLayout } from '@/components/layout/MainLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { StatusChart } from '@/components/dashboard/StatusChart';
import { CategoryChart } from '@/components/dashboard/CategoryChart';
import { TypeSplitChart } from '@/components/dashboard/TypeSplitChart';
import { Button } from '@/components/ui/button';
import { getKPIStats } from '@/data/mockKaizens';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Clock,
  CheckCircle2,
  Award,
  Timer,
  Plus,
  Kanban,
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const stats = getKPIStats();

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0]}</h1>
            <p className="text-muted-foreground">Here's your Kaizen overview for today</p>
          </div>
          <div className="flex gap-3">
            <Button variant="glass" onClick={() => navigate('/board')}>
              <Kanban className="h-4 w-4 mr-2" />
              View Board
            </Button>
            <Button onClick={() => navigate('/create')}>
              <Plus className="h-4 w-4 mr-2" />
              New Kaizen
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <KPICard
            title="Open Kaizens"
            value={stats.open}
            change={12}
            trend="up"
            icon={FileText}
            color="info"
          />
          <KPICard
            title="In Progress"
            value={stats.inProgress}
            change={-5}
            trend="down"
            icon={Clock}
            color="warning"
          />
          <KPICard
            title="Verified"
            value={stats.verified}
            change={18}
            trend="up"
            icon={CheckCircle2}
            color="success"
          />
          <KPICard
            title="Standardized"
            value={stats.standardized}
            change={8}
            trend="up"
            icon={Award}
            color="primary"
          />
          <KPICard
            title="Avg. Closure (days)"
            value={stats.avgClosureTime}
            change={-3}
            trend="down"
            icon={Timer}
            color="primary"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <StatusChart />
          <CategoryChart />
          <TypeSplitChart />
        </div>

        {/* Recent Activity */}
        <div className="glass-card p-4">
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: 'Kaizen #142 moved to Verified', user: 'Sarah Johnson', time: '2 hours ago', type: 'success' },
              { action: 'New Kaizen created: Reduce cycle time', user: 'John Smith', time: '4 hours ago', type: 'info' },
              { action: 'Action item completed on Kaizen #138', user: 'Mike Chen', time: '6 hours ago', type: 'primary' },
              { action: 'Kaizen #135 standardized', user: 'Diana Ross', time: '1 day ago', type: 'primary' },
              { action: 'Review requested for Kaizen #141', user: 'Tom Wilson', time: '1 day ago', type: 'warning' },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      activity.type === 'success'
                        ? 'bg-success'
                        : activity.type === 'warning'
                        ? 'bg-warning'
                        : activity.type === 'info'
                        ? 'bg-info'
                        : 'bg-primary'
                    }`}
                  />
                  <div>
                    <p className="text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">by {activity.user}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
