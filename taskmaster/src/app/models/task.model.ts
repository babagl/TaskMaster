export interface Task {
  id: string;
  name: string;
  description: string;
  dueDate: string;
  status: 'en-cours' | 'termine';
  createdAt: string;
}

export type TaskFilter = 'toutes' | 'en-cours' | 'termine';
export type TaskSort = 'date-asc' | 'date-desc';
