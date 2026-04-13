'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Zap, CircleCheckBig } from 'lucide-react'

interface Match {
  missing_child_id: string
  found_child_id: string
  missing_child_name: string
  found_child_info: string
  match_score: number
  details: {
    missing: any
    found: any
  }
}

export function MatchesList() {
  const [matches, setMatches] = useState<Match[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchMatches()
  }, [])

  const fetchMatches = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/dashboard/matches')
      const data = await response.json()
      setMatches(data.data || [])
    } catch (error) {
      console.error('Error fetching matches:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-100 text-emerald-800 border-emerald-200'
    if (score >= 60) return 'bg-blue-100 text-blue-800 border-blue-200'
    return 'bg-amber-100 text-amber-800 border-amber-200'
  }

  const getScoreBadge = (score: number) => {
    if (score >= 80) return 'High Confidence'
    if (score >= 60) return 'Medium Confidence'
    return 'Potential Match'
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <p className="text-muted-foreground">Analyzing cases for potential matches...</p>
      </div>
    )
  }

  if (matches.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">No potential matches found at this time. New cases are being analyzed continuously.</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <Zap className="h-5 w-5 text-amber-600" />
        <p className="text-sm text-amber-800">
          {matches.length} correspondência{matches.length === 1 ? '' : 's'} potencial(is) encontrada(s). Revise e
          valide antes de qualquer ação de reunificação.
        </p>
      </div>

      {matches.map((match) => (
        <Card
          key={`${match.missing_child_id}-${match.found_child_id}`}
          className="p-6 border-border/70 bg-card/90"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg">
                Desaparecida: {match.missing_child_name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Encontrada: {match.found_child_info}
              </p>
            </div>
            <Badge className={getScoreColor(match.match_score)}>
              {getScoreBadge(match.match_score)} ({match.match_score}%)
            </Badge>
          </div>

          <div className="mb-4">
            <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${Math.max(8, match.match_score)}%` }}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div className="space-y-2 text-sm">
              <h4 className="font-semibold">Dados da criança desaparecida</h4>
              <div className="space-y-1 text-muted-foreground">
                <p><strong>Nome:</strong> {match.details.missing.first_name} {match.details.missing.last_name}</p>
                <p><strong>Nascimento:</strong> {new Date(match.details.missing.date_of_birth).toLocaleDateString()}</p>
                <p><strong>Última localização:</strong> {match.details.missing.last_seen_location}</p>
                <p><strong>Data:</strong> {new Date(match.details.missing.last_seen_date).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <h4 className="font-semibold">Dados da criança encontrada</h4>
              <div className="space-y-1 text-muted-foreground">
                <p><strong>Idade estimada:</strong> {match.details.found.estimated_age}</p>
                <p><strong>Gênero:</strong> {match.details.found.gender || 'Não informado'}</p>
                <p><strong>Local:</strong> {match.details.found.location_found}</p>
                <p><strong>Data:</strong> {new Date(match.details.found.date_found).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button size="sm" className="cursor-pointer min-h-10 gap-2">
              <CircleCheckBig className="h-4 w-4" />
              Revisar match
            </Button>
            <Button size="sm" variant="outline" className="cursor-pointer min-h-10">
              Descartar
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
