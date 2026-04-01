import { createClient } from '@/lib/supabase/server'
import { TasksList } from '@/components/tasks/tasks-list'
import { AddTaskDialog } from '@/components/tasks/add-task-dialog'

export default async function TasksPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: tasks } = await supabase
    .from('tasks')
    .select(`
      *,
      contact:contacts(id, name)
    `)
    .eq('user_id', user.id)
    .order('completed')
    .order('due_date', { ascending: true, nullsFirst: false })

  const { data: contacts } = await supabase
    .from('contacts')
    .select('id, name')
    .eq('user_id', user.id)
    .order('name')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tareas</h1>
          <p className="text-muted-foreground">
            Gestiona todas tus tareas y seguimientos
          </p>
        </div>
        <AddTaskDialog userId={user.id} contacts={contacts || []} />
      </div>

      <TasksList tasks={tasks || []} userId={user.id} />
    </div>
  )
}
