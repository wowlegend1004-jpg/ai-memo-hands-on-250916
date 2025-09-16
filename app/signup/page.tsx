// app/signup/page.tsx
// 회원가입 페이지
// 사용자가 이메일과 비밀번호로 계정을 생성하는 페이지
// 관련 파일: components/ui/signup-form.tsx, lib/auth/actions.ts, app/layout.tsx

import { SignUpForm } from '@/components/ui/signup-form'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '회원가입 | AI 메모장',
  description: 'AI 메모장 서비스에 가입하여 나만의 메모를 관리해보세요'
}

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <SignUpForm />
      </div>
    </div>
  )
}
