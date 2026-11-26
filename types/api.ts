export type ApiStatus = 'new' | 'in_progress' | 'approved' | 'rejected';
export type ApiPriority = 'low' | 'medium' | 'high';
export type ApiDirection = 'sport' | 'art' | 'science' | 'languages';

export interface ApiComment {
  id: string;
  author: string;
  text: string;
  date: string;
}

export interface ApiRequest {
  id: string;
  childName: string;
  childAge: number;
  circleName: string;
  direction: ApiDirection;
  status: ApiStatus;
  priority: ApiPriority;
  assignee?: string; // <-- Добавили исполнителя
  createdAt: string;
  comments: ApiComment[];
}

export interface ApiCategory {
  id: string;
  name: string;
  icon: string;
}

export interface RequestFilters {
  search?: string;
  status?: ApiStatus | 'all';
  priority?: ApiPriority | 'all';
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
