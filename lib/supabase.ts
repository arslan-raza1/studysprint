import { createClient } from '@supabase/supabase-js'

// Server-only Supabase client using SUPABASE_SECRET_KEY
// Never import this file in client components

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SECRET_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_SECRET_KEY environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseKey)
