'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AlertCircle, Upload } from 'lucide-react'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'

export function MissingChildForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const formData = new FormData(e.currentTarget)
      const data = Object.fromEntries(formData)

      const response = await fetch('/api/reports/missing', {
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
          O seu reporte foi recebido. A equipa vai iniciar verificação e cruzamento de dados de imediato.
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
          Todas as informações são confidenciais e usadas apenas para validação e reunificação.
        </p>
      </div>

      <Card className="p-5 border-border/70 bg-background/80">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">1. Dados da criança</h3>
        
        <FieldGroup>
          <Field>
            <FieldLabel>Nome *</FieldLabel>
            <Input name="first_name" placeholder="Nome da criança" required className="min-h-11" />
          </Field>
          <Field>
            <FieldLabel>Apelido *</FieldLabel>
            <Input name="last_name" placeholder="Apelido da criança" required className="min-h-11" />
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel>Data de nascimento *</FieldLabel>
            <Input name="date_of_birth" type="date" required className="min-h-11" />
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
                <SelectItem value="prefer_not_to_say">Prefiro não informar</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>

        <Field>
          <FieldLabel>Descrição física *</FieldLabel>
          <Textarea 
            name="physical_description" 
            placeholder="Altura, porte físico, cor de cabelo, marcas distintivas, roupa usada na última vez em que foi vista."
            rows={4}
            required 
          />
        </Field>
      </div>
      </Card>

      <Card className="p-5 border-border/70 bg-background/80">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">2. Última localização conhecida</h3>
        
        <Field>
          <FieldLabel>Local da última observação *</FieldLabel>
          <Input name="last_seen_location" placeholder="Cidade, morada ou zona" required className="min-h-11" />
        </Field>

        <FieldGroup>
          <Field>
            <FieldLabel>Data *</FieldLabel>
            <Input name="last_seen_date" type="date" required className="min-h-11" />
          </Field>
          <Field>
            <FieldLabel>Hora aproximada</FieldLabel>
            <Input name="last_seen_time" type="time" className="min-h-11" />
          </Field>
        </FieldGroup>

        <Field>
          <FieldLabel>Circunstâncias</FieldLabel>
          <Textarea 
            name="circumstances" 
            placeholder="Descreva o contexto em que a criança desapareceu."
            rows={4}
          />
        </Field>
      </div>
      </Card>

      <Card className="p-5 border-border/70 bg-background/80">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">3. Contacto para seguimento</h3>
        
        <FieldGroup>
          <Field>
            <FieldLabel>Nome do responsável *</FieldLabel>
            <Input name="reporter_name" placeholder="Nome completo" required className="min-h-11" />
          </Field>
          <Field>
            <FieldLabel>Relação com a criança *</FieldLabel>
            <Input name="relationship" placeholder="Ex.: Mãe, Pai, Tutor, Assistente social" required className="min-h-11" />
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel>Email *</FieldLabel>
            <Input name="reporter_email" type="email" placeholder="nome@dominio.com" required className="min-h-11" />
          </Field>
          <Field>
            <FieldLabel>Telefone *</FieldLabel>
            <Input name="reporter_phone" type="tel" placeholder="+351 9xx xxx xxx" required className="min-h-11" />
          </Field>
        </FieldGroup>
      </div>
      </Card>

      <Card className="p-5 border-border/70 bg-background/80">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">4. Fotografia (opcional, recomendada)</h3>
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-border rounded-lg cursor-pointer bg-muted/50 hover:bg-muted transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Selecionar fotografia recente</p>
              <p className="text-xs text-muted-foreground">PNG ou JPG até 10MB</p>
            </div>
            <input name="photo" type="file" accept="image/*" className="hidden" />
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
