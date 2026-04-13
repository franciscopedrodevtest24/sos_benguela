'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AlertCircle, Upload } from 'lucide-react'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'

export function FoundChildForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const formData = new FormData(e.currentTarget)
      const data = Object.fromEntries(formData)

      const response = await fetch('/api/reports/found', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitted(true)
        e.currentTarget.reset()
      } else {
        alert('Error submitting report. Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <Card className="p-8 text-center border-border/70 bg-background">
        <div className="mb-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <h3 className="text-lg font-semibold mb-2">Registo submetido com sucesso</h3>
        <p className="text-muted-foreground mb-6">
          Obrigado pelo apoio. O registo foi recebido e será analisado pela equipa com prioridade.
        </p>
        <Button onClick={() => setSubmitted(false)} className="cursor-pointer min-h-11">Submeter novo registo</Button>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-blue-800">
          Obrigado pela colaboração. Este registo ajuda a equipa a agir com rapidez e segurança.
        </p>
      </div>

      <Card className="p-5 border-border/70 bg-background/80">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">1. Dados observados da criança</h3>
        
        <FieldGroup>
          <Field>
            <FieldLabel>Idade estimada *</FieldLabel>
            <Input name="estimated_age" placeholder="Ex.: entre 5 e 7 anos" required className="min-h-11" />
          </Field>
          <Field>
            <FieldLabel>Género *</FieldLabel>
            <Select name="gender" required>
              <SelectTrigger className="min-h-11">
                <SelectValue placeholder="Selecionar género" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Masculino</SelectItem>
                <SelectItem value="female">Feminino</SelectItem>
                <SelectItem value="other">Outro</SelectItem>
                <SelectItem value="unknown">Desconhecido</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>

        <Field>
          <FieldLabel>Descrição física *</FieldLabel>
          <Textarea 
            name="physical_description" 
            placeholder="Altura, porte físico, cor do cabelo, sinais particulares, roupa que vestia."
            rows={4}
            required 
          />
        </Field>

        <Field>
          <FieldLabel>Características adicionais</FieldLabel>
          <Textarea 
            name="special_characteristics" 
            placeholder="Idioma, sotaque, objetos pessoais, cicatrizes, necessidades específicas."
            rows={3}
          />
        </Field>
      </div>
      </Card>

      <Card className="p-5 border-border/70 bg-background/80">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">2. Contexto do encontro</h3>
        
        <Field>
          <FieldLabel>Local onde encontrou a criança *</FieldLabel>
          <Input name="location_found" placeholder="Morada ou zona aproximada" required className="min-h-11" />
        </Field>

        <FieldGroup>
          <Field>
            <FieldLabel>Data *</FieldLabel>
            <Input name="date_found" type="date" required className="min-h-11" />
          </Field>
          <Field>
            <FieldLabel>Hora aproximada</FieldLabel>
            <Input name="time_found" type="time" className="min-h-11" />
          </Field>
        </FieldGroup>

        <Field>
          <FieldLabel>Estado atual da criança *</FieldLabel>
          <Select name="current_status" required>
            <SelectTrigger className="min-h-11">
              <SelectValue placeholder="Selecionar estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="safe_with_reporter">Em segurança comigo</SelectItem>
              <SelectItem value="at_police">Numa esquadra</SelectItem>
              <SelectItem value="at_hospital">Num hospital</SelectItem>
              <SelectItem value="at_shelter">Num abrigo</SelectItem>
              <SelectItem value="in_public_place">Ainda em espaço público</SelectItem>
              <SelectItem value="other">Outro</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <FieldLabel>Detalhes adicionais</FieldLabel>
          <Textarea 
            name="additional_details" 
            placeholder="Comportamento observado, idioma, informação relevante para validação."
            rows={4}
          />
        </Field>
      </div>
      </Card>

      <Card className="p-5 border-border/70 bg-background/80">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">3. Contacto para retorno</h3>
        
        <FieldGroup>
          <Field>
            <FieldLabel>Seu nome *</FieldLabel>
            <Input name="reporter_name" placeholder="Nome completo" required className="min-h-11" />
          </Field>
          <Field>
            <FieldLabel>Telefone *</FieldLabel>
            <Input name="reporter_phone" type="tel" placeholder="+351 9xx xxx xxx" required className="min-h-11" />
          </Field>
        </FieldGroup>

        <Field>
          <FieldLabel>Email *</FieldLabel>
          <Input name="reporter_email" type="email" placeholder="nome@dominio.com" required className="min-h-11" />
        </Field>

        <Field>
          <FieldLabel>Organização (se aplicável)</FieldLabel>
          <Input name="organization" placeholder="Ex.: PSP, hospital, instituição" className="min-h-11" />
        </Field>
      </div>
      </Card>

      <Card className="p-5 border-border/70 bg-background/80">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">4. Fotografias (recomendado)</h3>
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-border rounded-lg cursor-pointer bg-muted/50 hover:bg-muted transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Selecionar fotografias da criança</p>
              <p className="text-xs text-muted-foreground">PNG ou JPG até 10MB por ficheiro</p>
            </div>
            <input name="photos" type="file" accept="image/*" multiple className="hidden" />
          </label>
        </div>
      </div>
      </Card>

      <Button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full cursor-pointer min-h-11"
        size="lg"
      >
        {isSubmitting ? 'A submeter...' : 'Submeter registo'}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Ao submeter, confirma que as informações partilhadas são verdadeiras e autorizadas.
      </p>
    </form>
  )
}
