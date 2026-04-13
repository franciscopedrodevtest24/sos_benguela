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
    if (!body.estimated_age || !body.physical_description || !body.location_found) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Insert into found_children table
    const { data, error } = await supabase
      .from('found_children')
      .insert([
        {
          estimated_age: body.estimated_age,
          gender: body.gender || null,
          physical_description: body.physical_description,
          special_characteristics: body.special_characteristics || null,
          location_found: body.location_found,
          date_found: body.date_found,
          time_found: body.time_found || null,
          current_status: body.current_status,
          additional_details: body.additional_details || null,
          reporter_name: body.reporter_name,
          reporter_email: body.reporter_email,
          reporter_phone: body.reporter_phone,
          organization: body.organization || null,
          status: 'pending_verification',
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
        action: 'found_child_reported',
        case_id: data?.[0]?.id,
        case_type: 'found',
        details: `Found child report: Age ${body.estimated_age}, Gender: ${body.gender}`,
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
