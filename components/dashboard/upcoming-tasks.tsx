import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface UpcomingTasksProps {
  userId: string
}

export async function UpcomingTasks({ userId }: UpcomingTasksProps) {
  const supabase = await createClient()
  
  const { data: tasks } = await supabase
    .from('tasks')
    .select(`
      id,
      title,
      due_date,
      completed,
      contact:contacts(id, name)
    `)
    .eq('user_id', userId)
    .eq('completed', false)
    .order('due_date', { ascending: true, nullsFirst: false })
    .limit(5)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Tareas Próximas</CardTitle>
          <CardDescription>Tus tareas pendientes más urgentes</CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/tasks">
            Ver todas
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {!tasks || tasks.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No hay tareas pendientes. ¡Buen trabajo!
          </p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
              >
                <Checkbox disabled className="mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{task.title}</p>
                  {task.contact && (
                    <p className="text-xs text-muted-foreground">
                      {(task.contact as { name: string }).name}
                    </p>
                  )}
                </div>
                {task.due_date && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                    <Calendar className="h-3 w-3" />
                    {format(new Date(task.due_date), 'dd MMM', { locale: es })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
