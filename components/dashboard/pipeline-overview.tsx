import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface PipelineOverviewProps {
  userId: string
}

export async function PipelineOverview({ userId }: PipelineOverviewProps) {
  const supabase = await createClient()
  
  const { data: stages } = await supabase
    .from('pipeline_stages')
    .select(`
      id,
      name,
      color,
      position,
      contacts:contacts(id, value)
    `)
    .eq('user_id', userId)
    .order('position')

  const stagesWithStats = stages?.map(stage => ({
    ...stage,
    count: stage.contacts?.length || 0,
    value: stage.contacts?.reduce((sum: number, c: { value?: number }) => sum + (c.value || 0), 0) || 0,
  })) || []

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Pipeline de Ventas</CardTitle>
          <CardDescription>Estado actual de tus oportunidades</CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/pipeline">
            Ver pipeline
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {stagesWithStats.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No hay etapas configuradas. Ve al pipeline para empezar.
          </p>
        ) : (
          <div className="space-y-3">
            {stagesWithStats.map((stage) => (
              <div
                key={stage.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: stage.color }}
                  />
                  <span className="font-medium">{stage.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{stage.count} contactos</Badge>
                  <span className="text-sm font-medium">
                    ${stage.value.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
