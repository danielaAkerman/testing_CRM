import { createClient } from '@/lib/supabase/server'
import { ContactsTable } from '@/components/contacts/contacts-table'
import { AddContactDialog } from '@/components/pipeline/add-contact-dialog'

export default async function ContactsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: contacts } = await supabase
    .from('contacts')
    .select(`
      *,
      stage:pipeline_stages(id, name, color)
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const { data: stages } = await supabase
    .from('pipeline_stages')
    .select('*')
    .eq('user_id', user.id)
    .order('position')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Contactos</h1>
          <p className="text-muted-foreground">
            Gestiona todos tus contactos y clientes potenciales
          </p>
        </div>
        <AddContactDialog userId={user.id} stages={stages || []} />
      </div>

      <ContactsTable contacts={contacts || []} />
    </div>
  )
}
