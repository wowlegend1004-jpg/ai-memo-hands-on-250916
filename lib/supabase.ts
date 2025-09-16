// lib/supabase.ts
// Supabase 클라이언트 설정 파일
// 인증 및 데이터베이스 연결을 위한 Supabase 클라이언트를 제공
// 관련 파일: app/signup/page.tsx, lib/auth/actions.ts

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
