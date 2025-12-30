// Database types matching the Supabase schema

export type UserRole = 'admin';

export interface Profile {
  id: string;
  username: string;
  email: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Company {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  website: string | null;
  hosting_info: string | null;
  domain_info: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  status: string;
  bio: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  user_id: string;
  name: string;
  progress: number;
  notes: string | null;
  resources: string | null;
  created_at: string;
  updated_at: string;
}

export type TodoStatus = 'pending' | 'completed' | 'missed';
export type TodoEntityType = 'company' | 'client' | 'skill' | 'none';

export interface Todo {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: TodoStatus;
  entity_type: TodoEntityType;
  entity_id: string | null;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export type PasswordCategory =
  | 'employee_email'
  | 'hosting'
  | 'domain'
  | 'google'
  | 'instagram'
  | 'facebook'
  | 'twitter'
  | 'linkedin'
  | 'youtube'
  | 'tiktok'
  | 'other';

export interface Password {
  id: string;
  user_id: string;
  title: string;
  category: PasswordCategory;
  username: string | null;
  encrypted_password: string;
  url: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export type TransactionType = 'income' | 'expense';
export type TransactionSource = 'company' | 'client' | 'other';

export interface Transaction {
  id: string;
  user_id: string;
  type: TransactionType;
  source: TransactionSource;
  source_id: string | null;
  amount: number;
  description: string | null;
  date: string;
  created_at: string;
  updated_at: string;
}

export type FileCategory =
  | 'marketing'
  | 'branding'
  | 'development'
  | 'icons'
  | 'office'
  | 'general';

export type FileEntityType = 'company' | 'client' | 'skill';

export interface File {
  id: string;
  user_id: string;
  entity_type: FileEntityType;
  entity_id: string;
  category: FileCategory;
  filename: string;
  file_path: string;
  file_size: number | null;
  mime_type: string | null;
  created_at: string;
}

export interface Report {
  id: string;
  user_id: string;
  title: string;
  type: string;
  period_start: string;
  period_end: string;
  file_path: string | null;
  data: Record<string, unknown> | null;
  created_at: string;
}

export interface Wallet {
  id: string;
  balance: number;
  updated_at: string;
}

// Dashboard statistics
export interface DashboardStats {
  totalCompanies: number;
  totalClients: number;
  totalFiles: number;
  totalSkills: number;
  pendingTodos: number;
  completedTodos: number;
  missedTodos: number;
  walletBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
}
