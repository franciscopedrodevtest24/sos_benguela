import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase configuration')
}

const supabase = createClient(supabaseUrl, supabaseKey)

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const type = searchParams.get('type') || 'all' // 'missing', 'found', 'all'
    const status = searchParams.get('status') || 'all'

    let query

    if (type === 'missing' || type === 'all') {
      query = supabase.from('missing_children').select('*')
      if (status !== 'all') {
        query = query.eq('status', status)
      }
      const { data: missingData, error: missingError } = await query

      if (missingError) throw missingError

      if (type === 'missing') {
        return NextResponse.json({ data: missingData || [] })
      }

      // Fetch found children
      let foundQuery = supabase.from('found_children').select('*')
      if (status !== 'all') {
        foundQuery = foundQuery.eq('status', status)
      }
      const { data: foundData, error: foundError } = await foundQuery

      if (foundError) throw foundError

      return NextResponse.json({
        data: {
          missing: missingData || [],
          found: foundData || [],
        },
      })
    }

    // Fetch found children
    const { data, error } = await supabase.from('found_children').select('*')

    if (error) throw error

    if (status !== 'all') {
      return NextResponse.json({
        data: data?.filter((item) => item.status === status) || [],
      })
    }

    return NextResponse.json({ data: data || [] })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch cases' },
      { status: 500 }
    )
  }
}
