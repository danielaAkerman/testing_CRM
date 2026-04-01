'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Task } from '@/lib/types'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldLabel } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'
import { toast } from 'sonner'
import { Plus, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface ContactTasksProps {
  tasks: Task[]
  contactId: string
  userId: string
}

export function ContactTasks({ tasks, contactId, userId }: ContactTasksProps) {
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('')
  const router = useRouter()
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.from('tasks').insert({
      user_id: userId,
      contact_id: contactId,
      title,
      due_date: dueDate || null,
    })

    if (error) {
      toast.error('Error al crear la tarea')
      setLoading(false)
      return
    }

    toast.success('Tarea creada')
    setShowForm(false)
    setTitle('')
    setDueDate('')
    router.refresh()
    setLoading(false)
  }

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

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Tareas</CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Añadir
        </Button>
      </CardHeader>
      <CardContent>
        {showForm && (
          <form onSubmit={handleSubmit} className="mb-4 p-4 rounded-lg bg-muted/50 space-y-4">
            <Field>
              <FieldLabel>Título de la tarea</FieldLabel>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Enviar propuesta"
                required
              />
            </Field>
            <Field>
              <FieldLabel>Fecha límite (opcional)</FieldLabel>
              <Input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </Field>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? <Spinner className="mr-2" /> : null}
                Crear
              </Button>
            </div>
          </form>
        )}

        {tasks.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Sin tareas pendientes
          </p>
        ) : (
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-start gap-3 p-3 rounded-lg bg-muted/50 ${
                  task.completed ? 'opacity-60' : ''
                }`}
              >
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={(checked) => toggleTask(task.id, checked as boolean)}
                  className="mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${task.completed ? 'line-through' : ''}`}>
                    {task.title}
                  </p>
                  {task.due_date && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <Calendar className="h-3 w-3" />
                      {format(new Date(task.due_date), 'dd MMM yyyy', { locale: es })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
