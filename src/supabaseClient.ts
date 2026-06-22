import { createClient } from '@supabase/supabase-client'

// Vite menggunakan import.meta.env untuk mengambil variabel lingkungan
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)