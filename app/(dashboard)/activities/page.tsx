import { createClient } from '@/lib/supabase/server'
import { ActivitiesList } from '@/components/activities/activities-list'
import { AddActivityDialog } from '@/components/activities/add-activity-dialog'

export default async function ActivitiesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: activities } = await supabase
    .from('activities')
    .select(`
      *,
      contact:contacts(id, name)
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const { data: contacts } = await supabase
    .from('contacts')
    .select('id, name')
    .eq('user_id', user.id)
    .order('name')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Actividades</h1>
          <p className="text-muted-foreground">
            Historial de todas tus interacciones
          </p>
        </div>
        <AddActivityDialog userId={user.id} contacts={contacts || []} />
      </div>

      <ActivitiesList activities={activities || []} />
    </div>
  )
}
