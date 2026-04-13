'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft, Activity, ShieldCheck, TimerReset, Workflow } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CasesList } from '@/components/dashboard/CasesList'
import { MatchesList } from '@/components/dashboard/MatchesList'

export default function TeamPage() {
  const [activeTab, setActiveTab] = useState('matches')

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_oklch(0.98_0.01_255),_oklch(1_0_0)_45%)]">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2 cursor-pointer">
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </Button>
            </Link>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-primary">Command Center</h1>
          </div>
          <div className="rounded-lg border border-border/80 bg-card/70 px-3 py-2 text-right">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">Modo</div>
            <div className="text-sm font-medium">Demo operacional</div>
          </div>
        </div>
      </header>

      <main className="py-8 px-4">
        <div className="container mx-auto max-w-7xl space-y-8">
          <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <Card className="border-border/70 bg-card/90 p-6 md:p-8">
              <p className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground">
                <Activity className="h-3.5 w-3.5 text-primary" />
                Operação de reunificação
              </p>
              <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
                Dashboard de triagem, validação e decisão em tempo real
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                Centralize relatos de crianças desaparecidas e encontradas, priorize correspondências com maior
                confiança e mantenha rastreabilidade em cada etapa de verificação.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border/70 bg-background p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Resposta</p>
                  <p className="mt-2 text-xl font-semibold">Rápida</p>
                </div>
                <div className="rounded-xl border border-border/70 bg-background p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Risco</p>
                  <p className="mt-2 text-xl font-semibold">Controlado</p>
                </div>
                <div className="rounded-xl border border-border/70 bg-background p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Fluxo</p>
                  <p className="mt-2 text-xl font-semibold">Auditável</p>
                </div>
              </div>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <Card className="p-5 border-border/70 bg-card/90">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Pontuação automática</p>
                  <Workflow className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-3 text-2xl font-semibold">40%+</p>
                <p className="text-sm text-muted-foreground mt-1">threshold para potencial correspondência</p>
              </Card>
              <Card className="p-5 border-border/70 bg-card/90">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Tempo de triagem</p>
                  <TimerReset className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-3 text-2xl font-semibold">Contínuo</p>
                <p className="text-sm text-muted-foreground mt-1">análise ocorre a cada nova entrada</p>
              </Card>
              <Card className="p-5 border-border/70 bg-card/90 sm:col-span-2 lg:col-span-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Compliance</p>
                  <ShieldCheck className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-3 text-2xl font-semibold">Verificação humana</p>
                <p className="text-sm text-muted-foreground mt-1">nenhuma reunificação sem validação final</p>
              </Card>
            </div>
          </section>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6 h-auto rounded-xl bg-muted/70 p-1.5">
              <TabsTrigger value="matches" className="py-2.5 cursor-pointer">Matches prioritários</TabsTrigger>
              <TabsTrigger value="missing" className="py-2.5 cursor-pointer">Desaparecidos</TabsTrigger>
              <TabsTrigger value="found" className="py-2.5 cursor-pointer">Encontrados</TabsTrigger>
            </TabsList>

            <TabsContent value="matches">
              <Card className="p-6 border-border/80 bg-card/95">
                <h3 className="text-lg font-semibold mb-6">Análise automática de correspondências</h3>
                <MatchesList />
              </Card>
            </TabsContent>

            <TabsContent value="missing">
              <Card className="p-6 border-border/80 bg-card/95">
                <h3 className="text-lg font-semibold mb-6">Relatos de crianças desaparecidas</h3>
                <CasesList type="missing" />
              </Card>
            </TabsContent>

            <TabsContent value="found">
              <Card className="p-6 border-border/80 bg-card/95">
                <h3 className="text-lg font-semibold mb-6">Relatos de crianças encontradas</h3>
                <CasesList type="found" />
              </Card>
            </TabsContent>
          </Tabs>

          <div className="grid md:grid-cols-3 gap-6 mt-2">
            <Card className="p-6 border-border/70 bg-card/85">
              <h4 className="font-semibold mb-2">Como funciona</h4>
              <p className="text-sm text-muted-foreground">
                O sistema cruza descrição física, local, idade estimada e janela temporal para sugerir pares
                com maior probabilidade de correspondência.
              </p>
            </Card>
            <Card className="p-6 border-border/70 bg-card/85">
              <h4 className="font-semibold mb-2">Verificação obrigatória</h4>
              <p className="text-sm text-muted-foreground">
                Toda sugestão passa por revisão da equipe antes de qualquer contato com famílias ou acionamento de
                rede de proteção.
              </p>
            </Card>
            <Card className="p-6 border-border/70 bg-card/85">
              <h4 className="font-semibold mb-2">Segurança de dados</h4>
              <p className="text-sm text-muted-foreground">
                Informações sensíveis devem permanecer com acesso controlado, trilha de auditoria e governança de
                permissões por perfil.
              </p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
