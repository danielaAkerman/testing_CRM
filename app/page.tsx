import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Users, 
  Kanban, 
  CheckSquare, 
  Activity, 
  ArrowRight,
  BarChart3,
  Zap
} from 'lucide-react'

const features = [
  {
    icon: Kanban,
    title: 'Pipeline Visual',
    description: 'Visualiza tu proceso de ventas con tableros Kanban intuitivos. Arrastra y suelta contactos entre etapas.',
  },
  {
    icon: Users,
    title: 'Gestión de Contactos',
    description: 'Centraliza toda la información de tus clientes potenciales en un solo lugar accesible.',
  },
  {
    icon: CheckSquare,
    title: 'Tareas y Seguimiento',
    description: 'Nunca pierdas una oportunidad. Crea tareas y recordatorios para dar seguimiento a tus contactos.',
  },
  {
    icon: Activity,
    title: 'Historial de Actividades',
    description: 'Registra llamadas, emails y reuniones. Mantén un historial completo de cada interacción.',
  },
  {
    icon: BarChart3,
    title: 'Métricas del Pipeline',
    description: 'Visualiza el valor potencial de tu pipeline y el progreso de tus oportunidades de venta.',
  },
  {
    icon: Zap,
    title: 'Rápido e Intuitivo',
    description: 'Diseñado para pequeñas empresas. Sin complicaciones, sin curva de aprendizaje.',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Users className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">CRM Pro</span>
          </div>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Iniciar sesión</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Empezar gratis</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance">
          Gestiona tus clientes
          <br />
          <span className="text-primary">con simplicidad</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
          El CRM diseñado para pequeñas empresas que quieren crecer sin complicarse. 
          Pipeline visual, seguimiento de actividades y gestión de contactos en una sola herramienta.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/auth/sign-up">
              Comenzar ahora
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/auth/login">Ya tengo cuenta</Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Todo lo que necesitas</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Funcionalidades pensadas para impulsar tu negocio
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Empieza a gestionar tus clientes hoy
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Crea tu cuenta gratuita y organiza tu pipeline de ventas en minutos.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link href="/auth/sign-up">
              Crear cuenta gratis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>CRM Pro - Gestiona tus clientes con simplicidad</p>
        </div>
      </footer>
    </div>
  )
}
