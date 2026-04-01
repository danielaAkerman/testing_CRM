export interface Profile {
  id: string
  full_name: string | null
  company_name: string | null
  created_at: string
}

export interface PipelineStage {
  id: string
  user_id: string
  name: string
  position: number
  color: string
  created_at: string
}

export interface Contact {
  id: string
  user_id: string
  stage_id: string | null
  name: string
  email: string | null
  phone: string | null
  company: string | null
  notes: string | null
  value: number
  created_at: string
  updated_at: string
  stage?: PipelineStage
}

export interface Activity {
  id: string
  user_id: string
  contact_id: string | null
  type: 'call' | 'email' | 'meeting' | 'note'
  description: string
  created_at: string
  contact?: Contact
}

export interface Task {
  id: string
  user_id: string
  contact_id: string | null
  title: string
  description: string | null
  due_date: string | null
  completed: boolean
  created_at: string
  contact?: Contact
}

export interface DashboardStats {
  totalContacts: number
  totalValue: number
  tasksToday: number
  activitiesThisWeek: number
}
