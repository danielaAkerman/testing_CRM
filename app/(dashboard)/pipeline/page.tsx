import { createClient } from '@/lib/supabase/server'
import { PipelineBoard } from '@/components/pipeline/pipeline-board'
import { AddStageDialog } from '@/components/pipeline/add-stage-dialog'
import { AddContactDialog } from '@/components/pipeline/add-contact-dialog'

export default async function PipelinePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: stages } = await supabase
    .from('pipeline_stages')
    .select(`
      id,
      name,
      color,
      position,
      user_id,
      created_at
    `)
    .eq('user_id', user.id)
    .order('position')

  const { data: contacts } = await supabase
    .from('contacts')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Pipeline de Ventas</h1>
          <p className="text-muted-foreground">
            Arrastra y suelta contactos entre las etapas
          </p>
        </div>
        <div className="flex gap-2">
          <AddStageDialog userId={user.id} stageCount={stages?.length || 0} />
          <AddContactDialog userId={user.id} stages={stages || []} />
        </div>
      </div>

      <PipelineBoard
        stages={stages || []}
        contacts={contacts || []}
        userId={user.id}
      />
    </div>
  )
}
