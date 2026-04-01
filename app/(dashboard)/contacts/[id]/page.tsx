import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ContactDetails } from '@/components/contacts/contact-details'
import { ContactActivities } from '@/components/contacts/contact-activities'
import { ContactTasks } from '@/components/contacts/contact-tasks'

interface ContactPageProps {
  params: Promise<{ id: string }>
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: contact } = await supabase
    .from('contacts')
    .select(`
      *,
      stage:pipeline_stages(id, name, color)
    `)
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!contact) {
    notFound()
  }

  const { data: stages } = await supabase
    .from('pipeline_stages')
    .select('*')
    .eq('user_id', user.id)
    .order('position')

  const { data: activities } = await supabase
    .from('activities')
    .select('*')
    .eq('contact_id', id)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('contact_id', id)
    .eq('user_id', user.id)
    .order('due_date', { ascending: true, nullsFirst: false })

  return (
    <div className="space-y-6">
      <ContactDetails
        contact={contact}
        stages={stages || []}
        userId={user.id}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <ContactActivities
          activities={activities || []}
          contactId={id}
          userId={user.id}
        />
        <ContactTasks
          tasks={tasks || []}
          contactId={id}
          userId={user.id}
        />
      </div>
    </div>
  )
}
