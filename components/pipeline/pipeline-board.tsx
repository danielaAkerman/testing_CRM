'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Contact, PipelineStage } from '@/lib/types'
import { PipelineColumn } from './pipeline-column'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Empty } from '@/components/ui/empty'
import { Kanban } from 'lucide-react'

interface PipelineBoardProps {
  stages: PipelineStage[]
  contacts: Contact[]
  userId: string
}

export function PipelineBoard({ stages, contacts, userId }: PipelineBoardProps) {
  const [draggedContact, setDraggedContact] = useState<Contact | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleDragStart = (contact: Contact) => {
    setDraggedContact(contact)
  }

  const handleDragEnd = () => {
    setDraggedContact(null)
  }

  const handleDrop = async (stageId: string) => {
    if (!draggedContact || draggedContact.stage_id === stageId) {
      setDraggedContact(null)
      return
    }

    const { error } = await supabase
      .from('contacts')
      .update({ stage_id: stageId, updated_at: new Date().toISOString() })
      .eq('id', draggedContact.id)
      .eq('user_id', userId)

    if (error) {
      toast.error('Error al mover el contacto')
      return
    }

    toast.success('Contacto movido correctamente')
    router.refresh()
    setDraggedContact(null)
  }

  if (stages.length === 0) {
    return (
      <Empty
        icon={Kanban}
        title="Sin etapas de pipeline"
        description="Crea tu primera etapa para empezar a organizar tus contactos"
      />
    )
  }

  // Group contacts by stage
  const contactsByStage = stages.reduce((acc, stage) => {
    acc[stage.id] = contacts.filter(c => c.stage_id === stage.id)
    return acc
  }, {} as Record<string, Contact[]>)

  // Contacts without a stage
  const unassignedContacts = contacts.filter(c => !c.stage_id)

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {stages.map((stage) => (
        <PipelineColumn
          key={stage.id}
          stage={stage}
          contacts={contactsByStage[stage.id] || []}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDrop={() => handleDrop(stage.id)}
          isDraggedOver={draggedContact?.stage_id !== stage.id}
        />
      ))}
      {unassignedContacts.length > 0 && (
        <PipelineColumn
          stage={{
            id: 'unassigned',
            name: 'Sin Asignar',
            color: '#9ca3af',
            position: -1,
            user_id: userId,
            created_at: '',
          }}
          contacts={unassignedContacts}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDrop={() => {}}
          isDraggedOver={false}
        />
      )}
    </div>
  )
}
