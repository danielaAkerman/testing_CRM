'use client'

import type { Contact } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Building2, Mail, DollarSign } from 'lucide-react'
import Link from 'next/link'

interface ContactCardProps {
  contact: Contact
  onDragStart: () => void
  onDragEnd: () => void
}

export function ContactCard({ contact, onDragStart, onDragEnd }: ContactCardProps) {
  const initials = contact.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <Card
      className="cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move'
        onDragStart()
      }}
      onDragEnd={onDragEnd}
    >
      <CardContent className="p-3">
        <Link href={`/contacts/${contact.id}`} className="block">
          <div className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{contact.name}</p>
              {contact.company && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                  <Building2 className="h-3 w-3" />
                  <span className="truncate">{contact.company}</span>
                </div>
              )}
              {contact.email && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                  <Mail className="h-3 w-3" />
                  <span className="truncate">{contact.email}</span>
                </div>
              )}
            </div>
          </div>
          {contact.value > 0 && (
            <div className="flex items-center gap-1 text-xs font-medium text-green-600 mt-2">
              <DollarSign className="h-3 w-3" />
              {contact.value.toLocaleString()}
            </div>
          )}
        </Link>
      </CardContent>
    </Card>
  )
}
