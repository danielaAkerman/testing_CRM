'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import type { Task, Contact } from '@/lib/types'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Empty } from '@/components/ui/empty'
import { Calendar, CheckSquare, Trash2 } from 'lucide-react'
import { format, isToday, isPast, isTomorrow } from 'date-fns'
import { es } from 'date-fns/locale'
import { toast } from 'sonner'

interface TaskWithContact extends Task {
  contact: Pick<Contact, 'id' | 'name'> | null
}

interface TasksListProps {
  tasks: TaskWithContact[]
  userId: string
}

export function TasksList({ tasks, userId }: TasksListProps) {
  const router = useRouter()
  const supabase = createClient()

  async function toggleTask(taskId: string, completed: boolean) {
    const { error } = await supabase
      .from('tasks')
      .update({ completed })
      .eq('id', taskId)
      .eq('user_id', userId)

    if (error) {
      toast.error('Error al actualizar la tarea')
      return
    }

    router.refresh()
  }

  async function deleteTask(taskId: string) {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId)
      .eq('user_id', userId)

    if (error) {
      toast.error('Error al eliminar la tarea')
      return
    }

    toast.success('Tarea eliminada')
    router.refresh()
  }

  function getDueDateBadge(dueDate: string | null) {
    if (!dueDate) return null

    const date = new Date(dueDate)
    if (isToday(date)) {
      return <Badge variant="default">Hoy</Badge>
    }
    if (isTomorrow(date)) {
      return <Badge variant="secondary">Mañana</Badge>
    }
    if (isPast(date)) {
      return <Badge variant="destructive">Vencida</Badge>
    }
    return null
  }

  if (tasks.length === 0) {
    return (
      <Empty
        icon={CheckSquare}
        title="Sin tareas"
        description="Crea tu primera tarea para empezar a organizar tu trabajo"
      />
    )
  }

  const pendingTasks = tasks.filter((t) => !t.completed)
  const completedTasks = tasks.filter((t) => t.completed)

  return (
    <div className="space-y-6">
      {pendingTasks.length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-muted-foreground mb-3">
            Pendientes ({pendingTasks.length})
          </h2>
          <div className="space-y-2">
            {pendingTasks.map((task) => (
              <Card key={task.id}>
                <CardContent className="flex items-center gap-4 p-4">
                  <Checkbox
                    checked={false}
                    onCheckedChange={() => toggleTask(task.id, true)}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {task.contact && (
                        <Link
                          href={`/contacts/${task.contact.id}`}
                          className="text-sm text-primary hover:underline"
                        >
                          {task.contact.name}
                        </Link>
                      )}
                      {task.due_date && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {format(new Date(task.due_date), 'dd MMM', { locale: es })}
                        </div>
                      )}
                    </div>
                  </div>
                  {getDueDateBadge(task.due_date)}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteTask(task.id)}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {completedTasks.length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-muted-foreground mb-3">
            Completadas ({completedTasks.length})
          </h2>
          <div className="space-y-2">
            {completedTasks.map((task) => (
              <Card key={task.id} className="opacity-60">
                <CardContent className="flex items-center gap-4 p-4">
                  <Checkbox
                    checked={true}
                    onCheckedChange={() => toggleTask(task.id, false)}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium line-through">{task.title}</p>
                    {task.contact && (
                      <p className="text-sm text-muted-foreground">
                        {task.contact.name}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteTask(task.id)}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
