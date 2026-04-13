'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, Filter, MapPin, CalendarDays } from 'lucide-react'
import { FieldGroup, Field } from '@/components/ui/field'

export interface Case {
  id: string
  first_name?: string
  last_name?: string
  estimated_age?: string
  gender: string
  status: string
  location?: string
  date?: string
  created_at: string
}

interface CasesListProps {
  type: 'missing' | 'found' | 'all'
}

export function CasesList({ type }: CasesListProps) {
  const [cases, setCases] = useState<Case[]>([])
  const [filteredCases, setFilteredCases] = useState<Case[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    fetchCases()
  }, [type])

  useEffect(() => {
    filterCases()
  }, [cases, searchTerm, statusFilter])

  const fetchCases = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`/api/dashboard/cases?type=${type}&status=all`)
      const data = await response.json()

      if (type === 'all' && data.data) {
        const allCases = [
          ...(data.data.missing || []).map((c: any) => ({
            ...c,
            type: 'missing',
            location: c.last_seen_location,
            date: c.last_seen_date,
          })),
          ...(data.data.found || []).map((c: any) => ({
            ...c,
            type: 'found',
            location: c.location_found,
            date: c.date_found,
          })),
        ]
        setCases(allCases)
      } else {
        setCases(data.data || [])
      }
    } catch (error) {
      console.error('Error fetching cases:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filterCases = () => {
    let filtered = cases

    if (searchTerm) {
      filtered = filtered.filter(
        (c) =>
          `${c.first_name || ''} ${c.last_name || ''}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.location?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((c) => c.status === statusFilter)
    }

    setFilteredCases(filtered)
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      active: 'bg-red-100 text-red-700 border-red-200',
      'pending_verification': 'bg-amber-100 text-amber-800 border-amber-200',
      verified: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      matched: 'bg-blue-100 text-blue-800 border-blue-200',
      resolved: 'bg-zinc-100 text-zinc-800 border-zinc-200',
    }
    return colors[status] || 'bg-zinc-100 text-zinc-800 border-zinc-200'
  }

  const getTypeColor = (type: string) => {
    return type === 'missing' ? 'border-l-red-500/70' : 'border-l-emerald-500/70'
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <p className="text-muted-foreground">Loading cases...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="p-4 border-border/70 bg-background/85">
        <FieldGroup>
          <Field>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome ou localização..."
                className="pl-10 min-h-11"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </Field>
          <Field>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="flex items-center gap-2 min-h-11">
                <Filter className="h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os status</SelectItem>
                <SelectItem value="active">Ativo (desaparecido)</SelectItem>
                <SelectItem value="pending_verification">Aguardando verificação</SelectItem>
                <SelectItem value="verified">Verificado (encontrado)</SelectItem>
                <SelectItem value="matched">Com match</SelectItem>
                <SelectItem value="resolved">Resolvido</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>
      </Card>

      {/* Cases Grid */}
      {filteredCases.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No cases found matching your criteria.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredCases.map((caseItem) => (
            <Card
              key={caseItem.id}
              className={`p-6 border-l-4 border-border/70 bg-card/90 ${getTypeColor(caseItem.type || 'found')}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">
                      {caseItem.first_name} {caseItem.last_name || `Age ~${caseItem.estimated_age}`}
                    </h3>
                    <Badge className={getStatusColor(caseItem.status)}>
                      {caseItem.status.replace(/_/g, ' ')}
                    </Badge>
                  </div>
                  <div className="grid gap-2 text-sm text-muted-foreground">
                    <p>
                      <strong>Gênero:</strong> {caseItem.gender || 'Não informado'}
                    </p>
                    <p className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {caseItem.location || 'Local não informado'}
                    </p>
                    <p className="inline-flex items-center gap-2">
                      <CalendarDays className="h-4 w-4" />
                      {new Date(caseItem.date || caseItem.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="cursor-pointer min-h-10">
                  Ver detalhes
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Summary */}
      <div className="text-sm text-muted-foreground text-center">
        Showing {filteredCases.length} of {cases.length} cases
      </div>
    </div>
  )
}
