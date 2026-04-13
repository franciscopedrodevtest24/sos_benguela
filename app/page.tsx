import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ShieldCheck, SearchCheck, Workflow, PhoneCall } from 'lucide-react'
import Image from 'next/image'

export default function HomePage() {
  const whatsapp = process.env.NEXT_PUBLIC_OFFICIAL_WHATSAPP || '+351 900 000 000'

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_oklch(0.98_0.01_255),_oklch(1_0_0)_45%)]">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            
            <h1 className="text-xl font-semibold tracking-tight text-primary"><span className='text-red-600' >SOS</span><span className='text-yellow-500'>.</span><span className='text-black' >BENGUELA</span></h1>
          </div>
          <nav className="flex gap-6 items-center">
            <Link href="#como-funciona" className="text-sm hover:text-primary transition-colors">
              Como funciona
            </Link>
            <Link href="#acao" className="text-sm hover:text-primary transition-colors">
              Ação rápida
            </Link>
            {/* <Link href="/team" className="text-sm hover:text-primary transition-colors">
              Acesso da equipa
            </Link> */}
          </nav>
        </div>
      </header>

      <section className="py-20 px-4 relative">
       
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-[1.3fr_1fr] gap-8 items-start relative z-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              Plataforma inicial de resposta rápida
            </p>
            <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Estrutura simples para localizar e reunir crianças com as suas famílias
            </h2>
            <p className="mt-5 text-base md:text-lg text-muted-foreground leading-7 max-w-3xl">
              Este sistema foi desenhado para o momento atual: recolha de casos, verificação interna e cruzamento de
              informação com prioridade total em segurança e confidencialidade.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/report/missing">
                <Button size="lg" className="w-full sm:w-auto cursor-pointer min-h-11">
                  Registar criança desaparecida
                </Button>
              </Link>
              <Link href="/report/found">
                <Button size="lg" variant="outline" className="w-full sm:w-auto cursor-pointer min-h-11">
                  Registar criança encontrada
                </Button>
              </Link>
            </div>
          </div>

          <Card className="p-6 border-border/70 bg-card/90">
            <h3 className="text-lg font-semibold">Canal oficial de triagem</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Centralizar toda a comunicação num único número reduz falhas de coordenação.
            </p>
            <div className="mt-5 rounded-lg border border-border/70 bg-background p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">WhatsApp oficial</p>
              <p className="mt-1 text-xl font-semibold">{whatsapp}</p>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Recomendação: usar este número apenas para receção inicial e encaminhar validações finais para a equipa.
            </p>
          </Card>
        </div>
      </section>

      <section id="como-funciona" className="py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 border-border/70 bg-card/90">
              <SearchCheck className="h-6 w-6 text-primary mb-3" />
              <h4 className="font-semibold mb-2">1. Registo estruturado</h4>
              <p className="text-sm text-muted-foreground">
                Dois formulários separados, com campos essenciais para comparação confiável entre casos.
              </p>
            </Card>
            <Card className="p-6 border-border/70 bg-card/90">
              <Workflow className="h-6 w-6 text-primary mb-3" />
              <h4 className="font-semibold mb-2">2. Triagem interna</h4>
              <p className="text-sm text-muted-foreground">
                A equipa valida entradas, cruza descrições e prioriza correspondências com melhor pontuação.
              </p>
            </Card>
            <Card className="p-6 border-border/70 bg-card/90">
              <ShieldCheck className="h-6 w-6 text-primary mb-3" />
              <h4 className="font-semibold mb-2">3. Reencontro seguro</h4>
              <p className="text-sm text-muted-foreground">
                Nenhum contacto final sem confirmação humana e registo de decisão para rastreabilidade.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section id="acao" className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Card className="p-6 md:p-8 border-border/70 bg-card/90">
            <h3 className="text-2xl font-semibold tracking-tight">Prioridades imediatas</h3>
            <div className="mt-5 grid md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-lg border border-border/70 bg-background p-4">
                <p className="font-medium">Operação diária</p>
                <p className="text-muted-foreground mt-1">Receber, validar, cruzar e contactar com procedimento único.</p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background p-4">
                <p className="font-medium">Proteção de dados</p>
                <p className="text-muted-foreground mt-1">Acesso restrito, dados sensíveis não públicos e logs internos.</p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background p-4">
                <p className="font-medium">Tempo de resposta</p>
                <p className="text-muted-foreground mt-1">Canal único de entrada e dashboard para reduzir atrasos.</p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background p-4">
                <p className="font-medium">Escalabilidade simples</p>
                <p className="text-muted-foreground mt-1">Começar com o essencial e evoluir processos em fases.</p>
              </div>
            </div>
            <div className="mt-6">
              <Link href="/team">
                <Button className="cursor-pointer min-h-11 gap-2">
                  <PhoneCall className="h-4 w-4" />
                  Abrir painel da equipa
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-border bg-background">
        <div className="container mx-auto max-w-6xl text-sm text-muted-foreground">
          <p>Plataforma de apoio à localização e reunificação. Uso interno e confidencial.</p>
        </div>
      </footer>
    </div>
  )
}
