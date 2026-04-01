'use client'

import Link from 'next/link'
import type { Activity, Contact } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Empty } from '@/components/ui/empty'
import { Phone, Mail, Calendar, FileText, Activity as ActivityIcon } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

const activityConfig = {
  call: { icon: Phone, label: 'Llamada', color: 'text-green-600' },
  email: { icon: Mail, label: 'Email', color: 'text-blue-600' },
  meeting: { icon: Calendar, label: 'Reunión', color: 'text-amber-600' },
  note: { icon: FileText, label: 'Nota', color: 'text-gray-600' },
}

interface ActivityWithContact extends Activity {
  contact: Pick<Contact, 'id' | 'name'> | null
}

interface ActivitiesListProps {
  activities: ActivityWithContact[]
}

export function ActivitiesList({ activities }: ActivitiesListProps) {
  if (activities.length === 0) {
    return (
      <Empty
        icon={ActivityIcon}
        title="Sin actividades"
        description="Registra tu primera actividad para llevar un historial"
      />
    )
  }

  // Group activities by date
  const groupedActivities = activities.reduce((acc, activity) => {
    const date = format(new Date(activity.created_at), 'yyyy-MM-dd')
    if (!acc[date]) {
      acc[date] = []
    }
    acc[date].push(activity)
    return acc
  }, {} as Record<string, ActivityWithContact[]>)

  return (
    <div className="space-y-6">
      {Object.entries(groupedActivities).map(([date, dayActivities]) => (
        <div key={date}>
          <h2 className="text-sm font-medium text-muted-foreground mb-3">
            {format(new Date(date), "EEEE, d 'de' MMMM", { locale: es })}
          </h2>
          <div className="space-y-2">
            {dayActivities.map((activity) => {
              const config = activityConfig[activity.type as keyof typeof activityConfig] || activityConfig.note
              const Icon = config.icon

              return (
                <Card key={activity.id}>
                  <CardContent className="flex items-start gap-4 p-4">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted ${config.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{config.label}</span>
                        {activity.contact && (
                          <>
                            <span className="text-muted-foreground">con</span>
                            <Link
                              href={`/contacts/${activity.contact.id}`}
                              className="text-primary hover:underline font-medium"
                            >
                              {activity.contact.name}
                            </Link>
                          </>
                        )}
                      </div>
                      <p className="text-muted-foreground mt-1">{activity.description}</p>
                      <span className="text-xs text-muted-foreground mt-2 block">
                        {format(new Date(activity.created_at), 'HH:mm', { locale: es })}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
