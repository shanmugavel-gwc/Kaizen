import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Building2,
  Users,
  Tags,
  Target,
  Plus,
  Pencil,
  Trash2,
  Search,
} from 'lucide-react';

const plants = [
  { id: 1, name: 'Plant A', location: 'Chicago, IL', lines: 4, active: true },
  { id: 2, name: 'Plant B', location: 'Detroit, MI', lines: 3, active: true },
  { id: 3, name: 'Plant C', location: 'Austin, TX', lines: 2, active: false },
];

const users = [
  { id: 1, name: 'John Smith', email: 'john@company.com', role: 'operator', plant: 'Plant A' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@company.com', role: 'supervisor', plant: 'Plant A' },
  { id: 3, name: 'Mike Chen', email: 'mike@company.com', role: 'ci_lead', plant: 'Plant B' },
  { id: 4, name: 'Diana Ross', email: 'diana@company.com', role: 'plant_head', plant: 'Plant A' },
];

const categories = [
  { id: 1, name: 'Quality', color: 'quality', kaizens: 32 },
  { id: 2, name: 'Downtime', color: 'downtime', kaizens: 28 },
  { id: 3, name: 'Safety', color: 'safety', kaizens: 15 },
  { id: 4, name: 'Cost', color: 'cost', kaizens: 42 },
  { id: 5, name: 'Energy', color: 'energy', kaizens: 21 },
];

const kpis = [
  { id: 1, name: 'OEE', unit: '%', target: 85, threshold: 75 },
  { id: 2, name: 'Cycle Time', unit: 'seconds', target: 40, threshold: 50 },
  { id: 3, name: 'Defect Rate', unit: '%', target: 0.5, threshold: 2 },
  { id: 4, name: 'Setup Time', unit: 'minutes', target: 15, threshold: 25 },
];

export default function Admin() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Admin Settings</h1>
          <p className="text-muted-foreground">Manage system configuration and master data</p>
        </div>

        <Tabs defaultValue="plants" className="space-y-6">
          <TabsList className="glass-card p-1">
            <TabsTrigger value="plants" className="gap-2">
              <Building2 className="h-4 w-4" />
              Plants & Lines
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              Users & Roles
            </TabsTrigger>
            <TabsTrigger value="categories" className="gap-2">
              <Tags className="h-4 w-4" />
              Categories
            </TabsTrigger>
            <TabsTrigger value="kpis" className="gap-2">
              <Target className="h-4 w-4" />
              KPI Definitions
            </TabsTrigger>
          </TabsList>

          {/* Plants Tab */}
          <TabsContent value="plants" className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search plants..." className="pl-10" />
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Plant
              </Button>
            </div>
            <div className="glass-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Lines</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {plants.map((plant) => (
                    <TableRow key={plant.id}>
                      <TableCell className="font-medium">{plant.name}</TableCell>
                      <TableCell>{plant.location}</TableCell>
                      <TableCell>{plant.lines}</TableCell>
                      <TableCell>
                        <Badge variant={plant.active ? 'success' : 'secondary'}>
                          {plant.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search users..." className="pl-10" />
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </div>
            <div className="glass-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Plant</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="capitalize">
                          {user.role.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>{user.plant}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories" className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">Manage Kaizen categories</p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Category
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((category) => (
                <div key={category.id} className="glass-card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant={category.color as any} className="text-sm">
                      {category.name}
                    </Badge>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Pencil className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {category.kaizens} Kaizens
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* KPIs Tab */}
          <TabsContent value="kpis" className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">Define KPI targets and thresholds</p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add KPI
              </Button>
            </div>
            <div className="glass-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>KPI Name</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Threshold</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {kpis.map((kpi) => (
                    <TableRow key={kpi.id}>
                      <TableCell className="font-medium">{kpi.name}</TableCell>
                      <TableCell>{kpi.unit}</TableCell>
                      <TableCell>
                        <Badge variant="success">{kpi.target} {kpi.unit}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="warning">{kpi.threshold} {kpi.unit}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
