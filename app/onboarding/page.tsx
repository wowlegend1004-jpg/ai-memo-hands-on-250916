// app/onboarding/page.tsx
// 온보딩 페이지
// 회원가입 완료 후 사용자를 안내하는 페이지
// 관련 파일: app/signup/page.tsx, lib/auth/actions.ts

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '환영합니다 | AI 메모장',
  description: 'AI 메모장 서비스에 오신 것을 환영합니다'
}

export default function OnboardingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-green-600">
              AI 메모장에 오신 것을 환영합니다! 🎉
            </CardTitle>
            <CardDescription className="text-lg">
              이제 AI의 도움을 받아 더 스마트하게 메모를 관리해보세요
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl mb-2">📝</div>
                <h3 className="font-semibold mb-1">메모 작성</h3>
                <p className="text-sm text-muted-foreground">
                  텍스트와 음성으로 메모를 작성하세요
                </p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl mb-2">🤖</div>
                <h3 className="font-semibold mb-1">AI 요약</h3>
                <p className="text-sm text-muted-foreground">
                  AI가 자동으로 메모를 요약해드려요
                </p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl mb-2">🔍</div>
                <h3 className="font-semibold mb-1">스마트 검색</h3>
                <p className="text-sm text-muted-foreground">
                  태그와 키워드로 빠르게 찾으세요
                </p>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <Button size="lg" className="px-8">
                메모 작성 시작하기
              </Button>
              <p className="text-sm text-muted-foreground">
                언제든지 도움이 필요하시면 고객센터로 문의해주세요
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
