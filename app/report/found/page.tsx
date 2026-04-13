import { FoundChildForm } from '@/components/forms/FoundChildForm'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft, ShieldCheck, PhoneCall, CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Report Found Child | Reunification Platform',
  description: 'Submit a report for a found child. Help us reunite this child with their family.',
}

export default function FoundReportPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_oklch(0.98_0.01_255),_oklch(1_0_0)_45%)]">
      <header className="border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="container mx-auto px-4 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 cursor-pointer">
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Button>
          </Link>
        </div>
      </header>

      <main className="py-12 px-4">
        <div className="container mx-auto max-w-5xl space-y-8">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                Registo de criança encontrada
              </p>
              <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">Formulário de identificação</h1>
              <p className="mt-3 text-muted-foreground leading-7">
                Obrigado pelo apoio. Este registo ajuda a equipa a validar a situação, cruzar dados e contactar
                familiares de forma segura.
              </p>
            </div>
            <Card className="p-5 border-border/70 bg-card/90">
              <h2 className="font-semibold">Recomendações imediatas</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <p className="inline-flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary" />
                  Mantenha a criança em local seguro enquanto aguarda orientação.
                </p>
                <p className="inline-flex items-start gap-2">
                  <PhoneCall className="h-4 w-4 mt-0.5 text-primary" />
                  Se houver risco imediato, contactar autoridades locais primeiro.
                </p>
                <p className="inline-flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 mt-0.5 text-primary" />
                  Evite partilhar dados da criança em redes sociais públicas.
                </p>
              </div>
            </Card>
          </div>

          <Card className="p-6 md:p-8 border-border/80 bg-card/95">
            <FoundChildForm />
          </Card>
        </div>
      </main>
    </div>
  )
}
