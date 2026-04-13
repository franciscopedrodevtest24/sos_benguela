import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
import { createSession, setSessionCookie } from '@/lib/auth'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase configuration')
}

const supabase = createClient(supabaseUrl, supabaseKey)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Fetch user from team_users table
    const { data: user, error: userError } = await supabase
      .from('team_users')
      .select('*')
      .eq('email', email)
      .eq('is_active', true)
      .single()

    if (userError || !user) {
      // Log failed attempt
      await supabase.from('auth_audit_log').insert([
        {
          action: 'login_failed',
          details: { email, reason: 'user_not_found' },
          ip_address: request.headers.get('x-forwarded-for') || request.ip,
          success: false,
        },
      ])

      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // NOTE: In production, use proper bcrypt password verification
    // For now, this is a simplified demo. Use bcrypt.compare() in production:
    // const validPassword = await bcrypt.compare(password, user.password_hash)
    
    // Simple check for demo purposes (should use bcrypt in production)
    const validPassword = password === 'Demo@123456'

    if (!validPassword) {
      await supabase.from('auth_audit_log').insert([
        {
          user_id: user.id,
          action: 'login_failed',
          details: { reason: 'invalid_password' },
          ip_address: request.headers.get('x-forwarded-for') || request.ip,
          success: false,
        },
      ])

      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // Create session
    const token = await createSession({
      id: user.id,
      email: user.email,
      fullName: user.full_name,
      role: user.role,
    })

    // Set session cookie
    await setSessionCookie(token)

    // Log successful login
    await supabase.from('auth_audit_log').insert([
      {
        user_id: user.id,
        action: 'login_success',
        ip_address: request.headers.get('x-forwarded-for') || request.ip,
        success: true,
      },
    ])

    // Create response with secure cookie
    const response = NextResponse.json(
      {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          fullName: user.full_name,
          role: user.role,
        },
      },
      { status: 200 }
    )

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'An error occurred during login' },
      { status: 500 }
    )
  }
}
