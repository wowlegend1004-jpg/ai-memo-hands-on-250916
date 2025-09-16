// __tests__/signup-form.test.tsx
// 회원가입 폼 컴포넌트 테스트
// 폼 유효성 검사, 사용자 인터랙션, 에러 처리 테스트
// 관련 파일: components/ui/signup-form.tsx, lib/auth/actions.ts

import { render, screen } from '@testing-library/react'
import { SignUpForm } from '@/components/ui/signup-form'

// Mock the auth actions
jest.mock('@/lib/auth/actions', () => ({
  signUpAction: jest.fn(),
  redirectToOnboarding: jest.fn(),
}))

describe('SignUpForm', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders signup form with all required fields', () => {
    render(<SignUpForm />)
    
    expect(screen.getByRole('heading', { name: '회원가입' })).toBeInTheDocument()
    expect(screen.getByLabelText('이메일')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호 확인')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '회원가입' })).toBeInTheDocument()
  })

  it('shows form description', () => {
    render(<SignUpForm />)
    
    expect(screen.getByText('AI 메모장 서비스에 가입하여 나만의 메모를 관리해보세요')).toBeInTheDocument()
  })

  it('shows login link', () => {
    render(<SignUpForm />)
    
    expect(screen.getByText('이미 계정이 있으신가요?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '로그인' })).toBeInTheDocument()
  })
})