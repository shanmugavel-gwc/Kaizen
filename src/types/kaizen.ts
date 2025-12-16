export type UserRole = 'operator' | 'supervisor' | 'ci_lead' | 'plant_head' | 'admin';

export type KaizenStatus = 
  | 'new' 
  | 'under_review' 
  | 'approved' 
  | 'in_progress' 
  | 'implemented' 
  | 'verified' 
  | 'standardized' 
  | 'closed';

export type KaizenCategory = 'quality' | 'downtime' | 'delay' | 'safety' | 'cost' | 'energy';

export type KaizenType = 'flow' | 'process';

export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  plant?: string;
}

export interface Kaizen {
  id: string;
  title: string;
  description: string;
  plant: string;
  line: string;
  machine: string;
  category: KaizenCategory;
  type: KaizenType;
  status: KaizenStatus;
  priority: Priority;
  owner: User;
  createdBy: User;
  createdAt: Date;
  dueDate: Date;
  baselineKPIs?: Record<string, number>;
  currentKPIs?: Record<string, number>;
  improvementPercentage?: number;
}

export interface ActionItem {
  id: string;
  kaizenId: string;
  task: string;
  owner: User;
  dueDate: Date;
  status: 'pending' | 'in_progress' | 'completed';
  evidence?: string[];
  comments?: string[];
}

export interface KPIData {
  label: string;
  value: number;
  change?: number;
  trend?: 'up' | 'down' | 'stable';
}
