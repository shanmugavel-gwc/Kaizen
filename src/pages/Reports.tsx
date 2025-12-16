import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Download, FileBarChart, DollarSign, Clock, TrendingUp } from 'lucide-react';

const plantSummaryData = [
  { plant: 'Plant A', completed: 45, inProgress: 23, new: 12 },
  { plant: 'Plant B', completed: 38, inProgress: 18, new: 8 },
  { plant: 'Plant C', completed: 22, inProgress: 12, new: 5 },
];

const savingsData = [
  { month: 'Jan', savings: 120000 },
  { month: 'Feb', savings: 145000 },
  { month: 'Mar', savings: 180000 },
  { month: 'Apr', savings: 210000 },
  { month: 'May', savings: 195000 },
  { month: 'Jun', savings: 240000 },
];

const agingData = [
  { name: '< 7 days', value: 35, color: 'hsl(142, 76%, 46%)' },
  { name: '7-14 days', value: 28, color: 'hsl(174, 72%, 46%)' },
  { name: '14-30 days', value: 22, color: 'hsl(38, 92%, 50%)' },
  { name: '> 30 days', value: 15, color: 'hsl(0, 84%, 60%)' },
];

const cultureMetrics = [
  { metric: 'Kaizens per Employee', value: 2.4, target: 3.0, status: 'warning' },
  { metric: 'Participation Rate', value: 78, target: 85, status: 'warning' },
  { metric: 'Ideas Implemented', value: 68, target: 60, status: 'success' },
  { metric: 'Avg Implementation Time', value: 14, target: 21, status: 'success' },
];

export default function Reports() {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Reports & Analytics</h1>
            <p className="text-muted-foreground">Comprehensive Kaizen performance insights</p>
          </div>
          <div className="flex gap-3">
            <Select defaultValue="ytd">
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mtd">This Month</SelectItem>
                <SelectItem value="qtd">This Quarter</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="kpi-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <FileBarChart className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">Total Kaizens</span>
            </div>
            <p className="text-3xl font-bold">138</p>
            <p className="text-xs text-success mt-1">+23% vs last period</p>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-success/10">
                <DollarSign className="h-5 w-5 text-success" />
              </div>
              <span className="text-sm text-muted-foreground">Total Savings</span>
            </div>
            <p className="text-3xl font-bold">$1.09M</p>
            <p className="text-xs text-success mt-1">+18% vs last period</p>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-info/10">
                <Clock className="h-5 w-5 text-info" />
              </div>
              <span className="text-sm text-muted-foreground">Avg. Closure</span>
            </div>
            <p className="text-3xl font-bold">14 days</p>
            <p className="text-xs text-success mt-1">-3 days vs last period</p>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <TrendingUp className="h-5 w-5 text-warning" />
              </div>
              <span className="text-sm text-muted-foreground">Productivity Impact</span>
            </div>
            <p className="text-3xl font-bold">+12%</p>
            <p className="text-xs text-success mt-1">+4% vs last period</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Kaizen by Plant */}
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Kaizen Summary by Plant</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={plantSummaryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 22%)" />
                <XAxis dataKey="plant" stroke="hsl(215, 20%, 65%)" />
                <YAxis stroke="hsl(215, 20%, 65%)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(222, 47%, 14%)',
                    border: '1px solid hsl(217, 33%, 22%)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="completed" name="Completed" fill="hsl(142, 76%, 46%)" stackId="a" />
                <Bar dataKey="inProgress" name="In Progress" fill="hsl(38, 92%, 50%)" stackId="a" />
                <Bar dataKey="new" name="New" fill="hsl(217, 91%, 60%)" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Savings Trend */}
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Savings & Productivity Impact</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={savingsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 22%)" />
                <XAxis dataKey="month" stroke="hsl(215, 20%, 65%)" />
                <YAxis stroke="hsl(215, 20%, 65%)" tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(222, 47%, 14%)',
                    border: '1px solid hsl(217, 33%, 22%)',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Savings']}
                />
                <Line
                  type="monotone"
                  dataKey="savings"
                  stroke="hsl(174, 72%, 46%)"
                  strokeWidth={3}
                  dot={{ fill: 'hsl(174, 72%, 46%)', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Kaizen Aging */}
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Kaizen Aging Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={agingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {agingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(222, 47%, 14%)',
                    border: '1px solid hsl(217, 33%, 22%)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Culture Metrics */}
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4">Culture Metrics</h3>
            <div className="space-y-4">
              {cultureMetrics.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                  <div>
                    <p className="font-medium">{metric.metric}</p>
                    <p className="text-xs text-muted-foreground">Target: {metric.target}{typeof metric.target === 'number' && metric.target > 10 ? '%' : ''}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold">
                      {metric.value}{typeof metric.value === 'number' && metric.value > 10 ? '%' : ''}
                    </span>
                    <Badge variant={metric.status as any}>
                      {metric.status === 'success' ? 'On Target' : 'Below Target'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
