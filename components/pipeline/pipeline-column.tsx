'use client'

import type { Contact, PipelineStage } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ContactCard } from './contact-card'

interface PipelineColumnProps {
  stage: PipelineStage
  contacts: Contact[]
  onDragStart: (contact: Contact) => void
  onDragEnd: () => void
  onDrop: () => void
  isDraggedOver: boolean
}

export function PipelineColumn({
  stage,
  contacts,
  onDragStart,
  onDragEnd,
  onDrop,
  isDraggedOver,
}: PipelineColumnProps) {
  const totalValue = contacts.reduce((sum, c) => sum + (c.value || 0), 0)

  return (
    <Card
      className={`w-72 shrink-0 transition-colors ${
        isDraggedOver ? 'ring-2 ring-primary ring-offset-2' : ''
      }`}
      onDragOver={(e) => {
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
      }}
      onDrop={(e) => {
        e.preventDefault()
        onDrop()
      }}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: stage.color }}
            />
            <CardTitle className="text-sm font-medium">{stage.name}</CardTitle>
          </div>
          <Badge variant="secondary" className="text-xs">
            {contacts.length}
          </Badge>
        </div>
        {totalValue > 0 && (
          <p className="text-xs text-muted-foreground">
            ${totalValue.toLocaleString()}
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-2 max-h-[calc(100vh-280px)] overflow-y-auto">
        {contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            onDragStart={() => onDragStart(contact)}
            onDragEnd={onDragEnd}
          />
        ))}
        {contacts.length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-4">
            Arrastra contactos aquí
          </p>
        )}
      </CardContent>
    </Card>
  )
}
