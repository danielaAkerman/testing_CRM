import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, DollarSign, CheckSquare, Activity } from 'lucide-react'
import { RecentActivities } from '@/components/dashboard/recent-activities'
import { UpcomingTasks } from '@/components/dashboard/upcoming-tasks'
import { PipelineOverview } from '@/components/dashboard/pipeline-overview'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch dashboard stats
  const [contactsResult, tasksResult, activitiesResult] = await Promise.all([
    supabase.from('contacts').select('id, value', { count: 'exact' }).eq('user_id', user.id),
    supabase.from('tasks').select('id', { count: 'exact' }).eq('user_id', user.id).eq('completed', false),
    supabase.from('activities').select('id', { count: 'exact' }).eq('user_id', user.id),
  ])

  const totalContacts = contactsResult.count || 0
  const totalValue = contactsResult.data?.reduce((sum, c) => sum + (c.value || 0), 0) || 0
  const pendingTasks = tasksResult.count || 0
  const totalActivities = activitiesResult.count || 0

  const stats = [
    {
      title: 'Contactos Totales',
      value: totalContacts.toString(),
      description: 'En tu base de datos',
      icon: Users,
    },
    {
      title: 'Valor del Pipeline',
      value: `$${totalValue.toLocaleString()}`,
      description: 'Valor potencial total',
      icon: DollarSign,
    },
    {
      title: 'Tareas Pendientes',
      value: pendingTasks.toString(),
      description: 'Por completar',
      icon: CheckSquare,
    },
    {
      title: 'Actividades',
      value: totalActivities.toString(),
      description: 'Registradas en total',
      icon: Activity,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Resumen de tu actividad y métricas principales
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <PipelineOverview userId={user.id} />
        <UpcomingTasks userId={user.id} />
      </div>

      <RecentActivities userId={user.id} />
    </div>
  )
}
