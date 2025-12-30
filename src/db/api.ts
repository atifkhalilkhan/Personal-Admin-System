import { supabase } from './supabase';
import type {
  Company,
  Client,
  Skill,
  Todo,
  Password,
  Transaction,
  File,
  Report,
  Wallet,
  DashboardStats,
} from '@/types/types';

// Helper function to get current user ID
const getCurrentUserId = async (): Promise<string> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    throw new Error('User not authenticated');
  }
  return user.id;
};

// Helper function to handle empty strings
const nullifyEmpty = (value: string | null | undefined): string | null => {
  return value && value.trim() !== '' ? value : null;
};

// ============= Dashboard =============
export const getDashboardStats = async (): Promise<DashboardStats> => {
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
  const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];

  const [
    companiesRes,
    clientsRes,
    filesRes,
    skillsRes,
    pendingTodosRes,
    completedTodosRes,
    missedTodosRes,
    allTransactionsRes,
    incomeRes,
    expensesRes,
  ] = await Promise.all([
    supabase.from('companies').select('id', { count: 'exact', head: true }),
    supabase.from('clients').select('id', { count: 'exact', head: true }),
    supabase.from('files').select('id', { count: 'exact', head: true }),
    supabase.from('skills').select('id', { count: 'exact', head: true }),
    supabase.from('todos').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('todos').select('id', { count: 'exact', head: true }).eq('status', 'completed'),
    supabase.from('todos').select('id', { count: 'exact', head: true }).eq('status', 'missed'),
    supabase.from('transactions').select('type, amount'),
    supabase
      .from('transactions')
      .select('amount')
      .eq('type', 'income')
      .gte('date', firstDayOfMonth)
      .lte('date', lastDayOfMonth),
    supabase
      .from('transactions')
      .select('amount')
      .eq('type', 'expense')
      .gte('date', firstDayOfMonth)
      .lte('date', lastDayOfMonth),
  ]);

  // Calculate wallet balance dynamically from all transactions
  const walletBalance = Array.isArray(allTransactionsRes.data)
    ? Math.round(
        allTransactionsRes.data.reduce((sum, t) => {
          return t.type === 'income' ? sum + Number(t.amount) : sum - Number(t.amount);
        }, 0)
      )
    : 0;

  const monthlyIncome = Array.isArray(incomeRes.data)
    ? Math.round(incomeRes.data.reduce((sum, t) => sum + Number(t.amount), 0))
    : 0;
  const monthlyExpenses = Array.isArray(expensesRes.data)
    ? Math.round(expensesRes.data.reduce((sum, t) => sum + Number(t.amount), 0))
    : 0;

  return {
    totalCompanies: companiesRes.count || 0,
    totalClients: clientsRes.count || 0,
    totalFiles: filesRes.count || 0,
    totalSkills: skillsRes.count || 0,
    pendingTodos: pendingTodosRes.count || 0,
    completedTodos: completedTodosRes.count || 0,
    missedTodos: missedTodosRes.count || 0,
    walletBalance,
    monthlyIncome,
    monthlyExpenses,
  };
};

// ============= Companies =============
export const getCompanies = async (): Promise<Company[]> => {
  const { data, error } = await supabase
    .from('companies')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getCompany = async (id: string): Promise<Company | null> => {
  const { data, error } = await supabase.from('companies').select('*').eq('id', id).maybeSingle();

  if (error) throw error;
  return data;
};

export const createCompany = async (company: Partial<Company>): Promise<Company> => {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from('companies')
    .insert({
      user_id: userId,
      name: company.name,
      email: nullifyEmpty(company.email),
      website: nullifyEmpty(company.website),
      hosting_info: nullifyEmpty(company.hosting_info),
      domain_info: nullifyEmpty(company.domain_info),
      notes: nullifyEmpty(company.notes),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateCompany = async (id: string, company: Partial<Company>): Promise<Company> => {
  const { data, error } = await supabase
    .from('companies')
    .update({
      name: company.name,
      email: nullifyEmpty(company.email),
      website: nullifyEmpty(company.website),
      hosting_info: nullifyEmpty(company.hosting_info),
      domain_info: nullifyEmpty(company.domain_info),
      notes: nullifyEmpty(company.notes),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteCompany = async (id: string): Promise<void> => {
  const { error } = await supabase.from('companies').delete().eq('id', id);
  if (error) throw error;
};

// ============= Clients =============
export const getClients = async (): Promise<Client[]> => {
  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getClient = async (id: string): Promise<Client | null> => {
  const { data, error } = await supabase.from('clients').select('*').eq('id', id).maybeSingle();

  if (error) throw error;
  return data;
};

export const createClient = async (client: Partial<Client>): Promise<Client> => {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from('clients')
    .insert({
      user_id: userId,
      name: client.name,
      email: nullifyEmpty(client.email),
      phone: nullifyEmpty(client.phone),
      status: client.status || 'active',
      bio: nullifyEmpty(client.bio),
      notes: nullifyEmpty(client.notes),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateClient = async (id: string, client: Partial<Client>): Promise<Client> => {
  const { data, error } = await supabase
    .from('clients')
    .update({
      name: client.name,
      email: nullifyEmpty(client.email),
      phone: nullifyEmpty(client.phone),
      status: client.status,
      bio: nullifyEmpty(client.bio),
      notes: nullifyEmpty(client.notes),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteClient = async (id: string): Promise<void> => {
  const { error } = await supabase.from('clients').delete().eq('id', id);
  if (error) throw error;
};

// ============= Skills =============
export const getSkills = async (): Promise<Skill[]> => {
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getSkill = async (id: string): Promise<Skill | null> => {
  const { data, error } = await supabase.from('skills').select('*').eq('id', id).maybeSingle();

  if (error) throw error;
  return data;
};

export const createSkill = async (skill: Partial<Skill>): Promise<Skill> => {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from('skills')
    .insert({
      user_id: userId,
      name: skill.name,
      progress: skill.progress || 0,
      notes: nullifyEmpty(skill.notes),
      resources: nullifyEmpty(skill.resources),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateSkill = async (id: string, skill: Partial<Skill>): Promise<Skill> => {
  const { data, error } = await supabase
    .from('skills')
    .update({
      name: skill.name,
      progress: skill.progress,
      notes: nullifyEmpty(skill.notes),
      resources: nullifyEmpty(skill.resources),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteSkill = async (id: string): Promise<void> => {
  const { error } = await supabase.from('skills').delete().eq('id', id);
  if (error) throw error;
};

// ============= Todos =============
export const getTodos = async (filters?: {
  status?: string;
  entity_type?: string;
  date_from?: string;
  date_to?: string;
}): Promise<Todo[]> => {
  let query = supabase.from('todos').select('*');

  if (filters?.status) {
    query = query.eq('status', filters.status);
  }
  if (filters?.entity_type) {
    query = query.eq('entity_type', filters.entity_type);
  }
  if (filters?.date_from) {
    query = query.gte('due_date', filters.date_from);
  }
  if (filters?.date_to) {
    query = query.lte('due_date', filters.date_to);
  }

  const { data, error } = await query.order('due_date', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getTodo = async (id: string): Promise<Todo | null> => {
  const { data, error } = await supabase.from('todos').select('*').eq('id', id).maybeSingle();

  if (error) throw error;
  return data;
};

export const createTodo = async (todo: Partial<Todo>): Promise<Todo> => {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from('todos')
    .insert({
      user_id: userId,
      title: todo.title,
      description: nullifyEmpty(todo.description),
      status: todo.status || 'pending',
      entity_type: todo.entity_type || 'none',
      entity_id: nullifyEmpty(todo.entity_id),
      due_date: nullifyEmpty(todo.due_date),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateTodo = async (id: string, todo: Partial<Todo>): Promise<Todo> => {
  const { data, error } = await supabase
    .from('todos')
    .update({
      title: todo.title,
      description: nullifyEmpty(todo.description),
      status: todo.status,
      entity_type: todo.entity_type,
      entity_id: nullifyEmpty(todo.entity_id),
      due_date: nullifyEmpty(todo.due_date),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteTodo = async (id: string): Promise<void> => {
  const { error } = await supabase.from('todos').delete().eq('id', id);
  if (error) throw error;
};

// ============= Passwords =============
export const getPasswords = async (): Promise<Password[]> => {
  const { data, error } = await supabase
    .from('passwords')
    .select('*')
    .order('category', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getPassword = async (id: string): Promise<Password | null> => {
  const { data, error } = await supabase.from('passwords').select('*').eq('id', id).maybeSingle();

  if (error) throw error;
  return data;
};

export const createPassword = async (password: Partial<Password>): Promise<Password> => {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from('passwords')
    .insert({
      user_id: userId,
      title: password.title,
      category: password.category,
      username: nullifyEmpty(password.username),
      encrypted_password: password.encrypted_password,
      url: nullifyEmpty(password.url),
      notes: nullifyEmpty(password.notes),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updatePassword = async (id: string, password: Partial<Password>): Promise<Password> => {
  const { data, error } = await supabase
    .from('passwords')
    .update({
      title: password.title,
      category: password.category,
      username: nullifyEmpty(password.username),
      encrypted_password: password.encrypted_password,
      url: nullifyEmpty(password.url),
      notes: nullifyEmpty(password.notes),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deletePassword = async (id: string): Promise<void> => {
  const { error } = await supabase.from('passwords').delete().eq('id', id);
  if (error) throw error;
};

// ============= Transactions =============
export const getTransactions = async (filters?: {
  type?: string;
  date_from?: string;
  date_to?: string;
}): Promise<Transaction[]> => {
  let query = supabase.from('transactions').select('*');

  if (filters?.type) {
    query = query.eq('type', filters.type);
  }
  if (filters?.date_from) {
    query = query.gte('date', filters.date_from);
  }
  if (filters?.date_to) {
    query = query.lte('date', filters.date_to);
  }

  const { data, error } = await query.order('date', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getTransaction = async (id: string): Promise<Transaction | null> => {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const createTransaction = async (
  transaction: Partial<Transaction>
): Promise<Transaction> => {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from('transactions')
    .insert({
      user_id: userId,
      type: transaction.type,
      source: transaction.source || 'other',
      source_id: nullifyEmpty(transaction.source_id),
      amount: transaction.amount,
      description: nullifyEmpty(transaction.description),
      date: transaction.date || new Date().toISOString().split('T')[0],
    })
    .select()
    .single();

  if (error) throw error;

  // Update wallet balance
  await updateWalletBalance();

  return data;
};

export const updateTransaction = async (
  id: string,
  transaction: Partial<Transaction>
): Promise<Transaction> => {
  const { data, error } = await supabase
    .from('transactions')
    .update({
      type: transaction.type,
      source: transaction.source,
      source_id: nullifyEmpty(transaction.source_id),
      amount: transaction.amount,
      description: nullifyEmpty(transaction.description),
      date: transaction.date,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  // Update wallet balance
  await updateWalletBalance();

  return data;
};

export const deleteTransaction = async (id: string): Promise<void> => {
  const { error } = await supabase.from('transactions').delete().eq('id', id);
  if (error) throw error;

  // Update wallet balance
  await updateWalletBalance();
};

// Helper function to update wallet balance
const updateWalletBalance = async (): Promise<void> => {
  const { data: transactions } = await supabase.from('transactions').select('type, amount');

  const balance = Array.isArray(transactions)
    ? transactions.reduce((sum, t) => {
        return t.type === 'income' ? sum + Number(t.amount) : sum - Number(t.amount);
      }, 0)
    : 0;

  await supabase.from('wallet').update({ balance, updated_at: new Date().toISOString() });
};

// ============= Files =============
export const getFiles = async (entity_type: string, entity_id: string): Promise<File[]> => {
  const { data, error } = await supabase
    .from('files')
    .select('*')
    .eq('entity_type', entity_type)
    .eq('entity_id', entity_id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createFile = async (file: Partial<File>): Promise<File> => {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from('files')
    .insert({
      user_id: userId,
      entity_type: file.entity_type,
      entity_id: file.entity_id,
      category: file.category || 'general',
      filename: file.filename,
      file_path: file.file_path,
      file_size: file.file_size,
      mime_type: nullifyEmpty(file.mime_type),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteFile = async (id: string, file_path: string): Promise<void> => {
  // Delete from storage
  const { error: storageError } = await supabase.storage
    .from('app-8htq955mv401_files')
    .remove([file_path]);

  if (storageError) throw storageError;

  // Delete from database
  const { error } = await supabase.from('files').delete().eq('id', id);
  if (error) throw error;
};

export const uploadFile = async (
  file: globalThis.File,
  entity_type: string,
  entity_id: string,
  category: string
): Promise<string> => {
  // Sanitize filename: allow only a-z, A-Z, 0-9, _, -, ., and spaces
  const sanitizeFilename = (filename: string): string => {
    const lastDotIndex = filename.lastIndexOf('.');
    const nameWithoutExt = lastDotIndex > 0 ? filename.substring(0, lastDotIndex) : filename;
    const extension = lastDotIndex > 0 ? filename.substring(lastDotIndex) : '';
    
    // Replace invalid characters with underscore
    const sanitizedName = nameWithoutExt.replace(/[^a-zA-Z0-9_\-. ]/g, '_');
    
    // Remove multiple consecutive underscores/spaces and trim
    const cleanedName = sanitizedName
      .replace(/[_\s]+/g, '_')
      .replace(/^[_\s]+|[_\s]+$/g, '');
    
    return cleanedName + extension;
  };

  const sanitizedFilename = sanitizeFilename(file.name);
  const fileExt = sanitizedFilename.split('.').pop();
  const timestamp = Date.now();
  
  // Organize files by module: entity_type/entity_id/category/timestamp.ext
  const fileName = `${entity_type}/${entity_id}/${category}/${timestamp}.${fileExt}`;

  const { error: uploadError } = await supabase.storage
    .from('app-8htq955mv401_files')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (uploadError) throw uploadError;

  return fileName;
};

export const getFileUrl = (path: string): string => {
  const { data } = supabase.storage.from('app-8htq955mv401_files').getPublicUrl(path);
  return data.publicUrl;
};

export const downloadFile = async (filePath: string, originalFilename: string): Promise<void> => {
  try {
    // Download file from Supabase storage
    const { data, error } = await supabase.storage
      .from('app-8htq955mv401_files')
      .download(filePath);

    if (error) throw error;
    if (!data) throw new Error('No file data received');

    // Create blob URL and trigger download
    const blob = new Blob([data]);
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = originalFilename; // Use original filename
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Download failed:', error);
    throw error;
  }
};

// ============= Reports =============
export const getReports = async (): Promise<Report[]> => {
  const { data, error } = await supabase
    .from('reports')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createReport = async (report: Partial<Report>): Promise<Report> => {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from('reports')
    .insert({
      user_id: userId,
      title: report.title,
      type: report.type,
      period_start: report.period_start,
      period_end: report.period_end,
      file_path: nullifyEmpty(report.file_path),
      data: report.data || null,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

// ============= Wallet =============
export const getWallet = async (): Promise<Wallet | null> => {
  // Calculate balance dynamically from all transactions
  const { data: transactions } = await supabase.from('transactions').select('type, amount');

  const balance = Array.isArray(transactions)
    ? transactions.reduce((sum, t) => {
        return t.type === 'income' ? sum + Number(t.amount) : sum - Number(t.amount);
      }, 0)
    : 0;

  // Return wallet with calculated balance (rounded to whole number)
  return {
    id: 'wallet',
    balance: Math.round(balance),
    updated_at: new Date().toISOString(),
  };
};

// Get monthly financial summary
export const getMonthlyFinancialSummary = async (): Promise<{
  monthlyIncome: number;
  monthlyExpenses: number;
  totalBalance: number;
}> => {
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    .toISOString()
    .split('T')[0];
  const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)
    .toISOString()
    .split('T')[0];

  // Get all transactions for monthly calculation
  const { data: monthlyTransactions } = await supabase
    .from('transactions')
    .select('type, amount')
    .gte('date', firstDayOfMonth)
    .lte('date', lastDayOfMonth);

  // Get all transactions for total balance
  const { data: allTransactions } = await supabase.from('transactions').select('type, amount');

  const monthlyIncome = Array.isArray(monthlyTransactions)
    ? Math.round(
        monthlyTransactions
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + Number(t.amount), 0)
      )
    : 0;

  const monthlyExpenses = Array.isArray(monthlyTransactions)
    ? Math.round(
        monthlyTransactions
          .filter((t) => t.type === 'expense')
          .reduce((sum, t) => sum + Number(t.amount), 0)
      )
    : 0;

  const totalBalance = Array.isArray(allTransactions)
    ? Math.round(
        allTransactions.reduce((sum, t) => {
          return t.type === 'income' ? sum + Number(t.amount) : sum - Number(t.amount);
        }, 0)
      )
    : 0;

  return {
    monthlyIncome,
    monthlyExpenses,
    totalBalance,
  };
};
