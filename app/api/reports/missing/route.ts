import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase configuration')
}

const supabase = createClient(supabaseUrl, supabaseKey)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.first_name || !body.last_name || !body.date_of_birth || !body.physical_description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Insert into missing_children table
    const { data, error } = await supabase
      .from('missing_children')
      .insert([
        {
          first_name: body.first_name,
          last_name: body.last_name,
          date_of_birth: body.date_of_birth,
          gender: body.gender || null,
          physical_description: body.physical_description,
          last_seen_location: body.last_seen_location,
          last_seen_date: body.last_seen_date,
          last_seen_time: body.last_seen_time || null,
          circumstances: body.circumstances || null,
          reporter_name: body.reporter_name,
          reporter_email: body.reporter_email,
          reporter_phone: body.reporter_phone,
          relationship: body.relationship,
          status: 'active',
          created_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to submit report' },
        { status: 500 }
      )
    }

    // Log activity
    await supabase.from('activity_log').insert([
      {
        action: 'missing_child_reported',
        case_id: data?.[0]?.id,
        case_type: 'missing',
        details: `Missing child report: ${body.first_name} ${body.last_name}`,
        timestamp: new Date().toISOString(),
      },
    ])

    return NextResponse.json(
      { success: true, caseId: data?.[0]?.id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
