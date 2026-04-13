import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase configuration')
}

const supabase = createClient(supabaseUrl, supabaseKey)

// Simple similarity scoring for text matching
function calculateSimilarity(str1: string, str2: string): number {
  const s1 = str1.toLowerCase().trim()
  const s2 = str2.toLowerCase().trim()

  if (s1 === s2) return 1.0

  // Simple Levenshtein-like distance
  const longer = s1.length > s2.length ? s1 : s2
  const shorter = s1.length > s2.length ? s2 : s1

  if (longer.length === 0) return 1.0

  const editDistance = getEditDistance(longer, shorter)
  return (longer.length - editDistance) / longer.length
}

function getEditDistance(s1: string, s2: string): number {
  const costs = []
  for (let i = 0; i <= s1.length; i++) {
    let lastValue = i
    for (let j = 0; j <= s2.length; j++) {
      if (i === 0) {
        costs[j] = j
      } else if (j > 0) {
        let newValue = costs[j - 1]
        if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
          newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1
        }
        costs[j - 1] = lastValue
        lastValue = newValue
      }
    }
    if (i > 0) costs[s2.length] = lastValue
  }
  return costs[s2.length]
}

function calculateMatchScore(missingChild: any, foundChild: any): number {
  let score = 0
  let weights = 0

  // Gender match (high weight)
  if (missingChild.gender && foundChild.gender) {
    const genderMatch = missingChild.gender.toLowerCase() === foundChild.gender.toLowerCase() ? 1 : 0
    score += genderMatch * 30
    weights += 30
  }

  // Physical description similarity (high weight)
  if (missingChild.physical_description && foundChild.physical_description) {
    const descSimilarity = calculateSimilarity(
      missingChild.physical_description,
      foundChild.physical_description
    )
    score += descSimilarity * 40
    weights += 40
  }

  // Location proximity (medium weight)
  if (missingChild.last_seen_location && foundChild.location_found) {
    const locationMatch = missingChild.last_seen_location.toLowerCase().includes(
      foundChild.location_found.toLowerCase()
    ) ||
      foundChild.location_found.toLowerCase().includes(
        missingChild.last_seen_location.toLowerCase()
      )
      ? 1
      : 0
    score += locationMatch * 20
    weights += 20
  }

  // Date proximity (medium weight)
  if (missingChild.last_seen_date && foundChild.date_found) {
    const missingDate = new Date(missingChild.last_seen_date)
    const foundDate = new Date(foundChild.date_found)
    const daysDiff = Math.abs(missingDate.getTime() - foundDate.getTime()) / (1000 * 3600 * 24)

    // More recent matches are better
    const dateScore = daysDiff <= 7 ? 1 : daysDiff <= 30 ? 0.5 : 0
    score += dateScore * 10
    weights += 10
  }

  return weights > 0 ? (score / weights) * 100 : 0
}

export async function GET(request: NextRequest) {
  try {
    // Fetch all missing and found children
    const { data: missingChildren, error: missingError } = await supabase
      .from('missing_children')
      .select('*')
      .eq('status', 'active')

    const { data: foundChildren, error: foundError } = await supabase
      .from('found_children')
      .select('*')
      .in('status', ['pending_verification', 'verified'])

    if (missingError || foundError) {
      throw missingError || foundError
    }

    // Calculate match scores
    const potentialMatches = []

    for (const missing of missingChildren || []) {
      for (const found of foundChildren || []) {
        const matchScore = calculateMatchScore(missing, found)

        // Only include matches with reasonable confidence (>40%)
        if (matchScore >= 40) {
          potentialMatches.push({
            missing_child_id: missing.id,
            found_child_id: found.id,
            missing_child_name: `${missing.first_name} ${missing.last_name}`,
            found_child_info: `Age ~${found.estimated_age}, ${found.gender || 'Unknown gender'}`,
            match_score: Math.round(matchScore),
            details: {
              missing,
              found,
            },
          })
        }
      }
    }

    // Sort by match score (highest first)
    potentialMatches.sort((a, b) => b.match_score - a.match_score)

    return NextResponse.json({ data: potentialMatches })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Failed to calculate matches' },
      { status: 500 }
    )
  }
}
