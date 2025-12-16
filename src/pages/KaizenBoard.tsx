import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { KanbanColumn } from '@/components/board/KanbanColumn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockKaizens, getKaizensByStatus } from '@/data/mockKaizens';
import { KaizenStatus, Kaizen } from '@/types/kaizen';
import { Search, Filter, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const columns: { status: KaizenStatus; title: string }[] = [
  { status: 'new', title: 'New' },
  { status: 'under_review', title: 'Under Review' },
  { status: 'approved', title: 'Approved' },
  { status: 'in_progress', title: 'In Progress' },
  { status: 'implemented', title: 'Implemented' },
  { status: 'verified', title: 'Verified' },
  { status: 'standardized', title: 'Standardized' },
  { status: 'closed', title: 'Closed' },
];

export default function KaizenBoard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [plantFilter, setPlantFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const filteredKaizens = mockKaizens.filter((kaizen) => {
    const matchesSearch =
      kaizen.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      kaizen.machine.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlant = plantFilter === 'all' || kaizen.plant === plantFilter;
    const matchesCategory = categoryFilter === 'all' || kaizen.category === categoryFilter;
    const matchesPriority = priorityFilter === 'all' || kaizen.priority === priorityFilter;

    return matchesSearch && matchesPlant && matchesCategory && matchesPriority;
  });

  const getKaizensForColumn = (status: KaizenStatus) => {
    return filteredKaizens.filter((k) => k.status === status);
  };

  const handleCardClick = (kaizen: Kaizen) => {
    navigate(`/kaizen/${kaizen.id}`);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Kaizen Board</h1>
            <p className="text-muted-foreground">Track and manage all Kaizen initiatives</p>
          </div>
          <Button onClick={() => navigate('/create')}>
            <Plus className="h-4 w-4 mr-2" />
            New Kaizen
          </Button>
        </div>

        {/* Filters */}
        <div className="glass-card p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search Kaizens..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={plantFilter} onValueChange={setPlantFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Plant" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Plants</SelectItem>
                  <SelectItem value="Plant A">Plant A</SelectItem>
                  <SelectItem value="Plant B">Plant B</SelectItem>
                  <SelectItem value="Plant C">Plant C</SelectItem>
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="quality">Quality</SelectItem>
                  <SelectItem value="downtime">Downtime</SelectItem>
                  <SelectItem value="safety">Safety</SelectItem>
                  <SelectItem value="cost">Cost</SelectItem>
                  <SelectItem value="energy">Energy</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="overflow-x-auto pb-4 scrollbar-thin">
          <div className="flex gap-4 min-w-max">
            {columns.map((column) => (
              <KanbanColumn
                key={column.status}
                status={column.status}
                title={column.title}
                kaizens={getKaizensForColumn(column.status)}
                onCardClick={handleCardClick}
              />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
