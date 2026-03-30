import { createBrowserClient } from '@supabase/ssr'

function getSupabaseUrl() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  // Use a placeholder during build (CI/build servers without .env)
  if (!url || url === 'your-supabase-url' || !url.startsWith('http')) {
    return 'https://placeholder.supabase.co'
  }
  return url
}

function getSupabaseAnonKey() {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!key || key === 'your-supabase-anon-key') {
    return 'placeholder-anon-key'
  }
  return key
}

export function createClient() {
  return createBrowserClient(getSupabaseUrl(), getSupabaseAnonKey())
}
