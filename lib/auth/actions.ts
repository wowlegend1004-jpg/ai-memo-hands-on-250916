// lib/auth/actions.ts
// 회원가입 및 인증 관련 서버 액션들
// Supabase Auth를 사용한 사용자 등록 및 에러 처리
// 관련 파일: app/signup/page.tsx, lib/supabase.ts, components/ui/signup-form.tsx

'use server'

import { createClient } from '@supabase/supabase-js'
import { redirect } from 'next/navigation'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// 서버 사이드 전용 Supabase 클라이언트
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

export interface SignUpResult {
  success: boolean
  error?: string
  needsVerification?: boolean
}

export async function signUpAction(email: string, password: string): Promise<SignUpResult> {
  try {
    const { data, error } = await supabaseAdmin.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`
      }
    })

    if (error) {
      // 사용자 친화적인 에러 메시지 매핑
      let friendlyMessage = '회원가입 중 오류가 발생했습니다.'
      
      if (error.message.includes('already registered')) {
        friendlyMessage = '이미 등록된 이메일 주소입니다.'
      } else if (error.message.includes('Invalid email')) {
        friendlyMessage = '올바른 이메일 주소를 입력해주세요.'
      } else if (error.message.includes('Password')) {
        friendlyMessage = '비밀번호는 최소 6자 이상이어야 합니다.'
      }

      return {
        success: false,
        error: friendlyMessage
      }
    }

    if (data.user && !data.user.email_confirmed_at) {
      return {
        success: true,
        needsVerification: true
      }
    }

    return {
      success: true
    }
  } catch (error) {
    console.error('SignUp error:', error)
    return {
      success: false,
      error: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.'
    }
  }
}

export async function redirectToOnboarding() {
  redirect('/onboarding')
}
