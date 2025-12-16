import { Kaizen, User, KaizenStatus, KaizenCategory, KaizenType, Priority } from '@/types/kaizen';

const mockUsers: User[] = [
  { id: '1', name: 'John Smith', email: 'john@kaizen.com', role: 'operator', plant: 'Plant A' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@kaizen.com', role: 'supervisor', plant: 'Plant A' },
  { id: '3', name: 'Mike Chen', email: 'mike@kaizen.com', role: 'ci_lead', plant: 'Plant A' },
  { id: '4', name: 'Diana Ross', email: 'diana@kaizen.com', role: 'operator', plant: 'Plant B' },
  { id: '5', name: 'Tom Wilson', email: 'tom@kaizen.com', role: 'supervisor', plant: 'Plant B' },
];

const statuses: KaizenStatus[] = ['new', 'under_review', 'approved', 'in_progress', 'implemented', 'verified', 'standardized', 'closed'];
const categories: KaizenCategory[] = ['quality', 'downtime', 'safety', 'cost', 'energy'];
const types: KaizenType[] = ['flow', 'process'];
const priorities: Priority[] = ['low', 'medium', 'high', 'critical'];
const plants = ['Plant A', 'Plant B', 'Plant C'];
const lines = ['Line 1', 'Line 2', 'Line 3', 'Line 4'];
const machines = ['CNC Machine 01', 'Assembly Station 02', 'Welding Robot 03', 'Press Machine 04', 'Conveyor Belt 05'];

const kaizenTitles = [
  'Reduce cycle time on CNC operation',
  'Eliminate bottleneck at welding station',
  'Improve safety guards on press machine',
  'Reduce energy consumption in paint shop',
  'Standardize setup procedure for line changeover',
  'Implement 5S in assembly area',
  'Reduce scrap rate on stamping process',
  'Optimize material flow in warehouse',
  'Improve ergonomics at packing station',
  'Reduce downtime on injection molding',
  'Implement visual management system',
  'Reduce water usage in cleaning process',
  'Improve first-pass yield on testing',
  'Standardize tool organization',
  'Reduce changeover time',
];

function randomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generateMockKaizens(count: number): Kaizen[] {
  const kaizens: Kaizen[] = [];
  
  for (let i = 0; i < count; i++) {
    const owner = mockUsers[Math.floor(Math.random() * mockUsers.length)];
    const createdBy = mockUsers[Math.floor(Math.random() * mockUsers.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const category = categories[Math.floor(Math.random() * categories.length)];
    
    kaizens.push({
      id: `kaizen-${i + 1}`,
      title: kaizenTitles[i % kaizenTitles.length],
      description: `This Kaizen aims to improve ${category} in the manufacturing process.`,
      plant: plants[Math.floor(Math.random() * plants.length)],
      line: lines[Math.floor(Math.random() * lines.length)],
      machine: machines[Math.floor(Math.random() * machines.length)],
      category,
      type: types[Math.floor(Math.random() * types.length)],
      status,
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      owner,
      createdBy,
      createdAt: randomDate(new Date(2024, 0, 1), new Date()),
      dueDate: randomDate(new Date(), new Date(2025, 11, 31)),
      baselineKPIs: {
        cycleTime: Math.floor(Math.random() * 100) + 50,
        defectRate: Math.random() * 5,
        oee: Math.random() * 30 + 60,
      },
      improvementPercentage: status === 'closed' || status === 'verified' ? Math.floor(Math.random() * 30) + 10 : undefined,
    });
  }
  
  return kaizens;
}

export const mockKaizens = generateMockKaizens(50);

export function getKaizensByStatus(status: KaizenStatus): Kaizen[] {
  return mockKaizens.filter(k => k.status === status);
}

export function getKPIStats() {
  const total = mockKaizens.length;
  const open = mockKaizens.filter(k => k.status === 'new').length;
  const inProgress = mockKaizens.filter(k => ['under_review', 'approved', 'in_progress'].includes(k.status)).length;
  const verified = mockKaizens.filter(k => k.status === 'verified').length;
  const standardized = mockKaizens.filter(k => k.status === 'standardized').length;
  const closed = mockKaizens.filter(k => k.status === 'closed').length;
  
  // Calculate average closure time (mock data)
  const avgClosureTime = 14; // days
  
  return {
    total,
    open,
    inProgress,
    verified,
    standardized,
    closed,
    avgClosureTime,
  };
}
