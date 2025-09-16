// __tests__/signup-page.test.tsx
// 회원가입 페이지 테스트
// 페이지 렌더링과 메타데이터 테스트
// 관련 파일: app/signup/page.tsx, components/ui/signup-form.tsx

import { render, screen } from '@testing-library/react'
import SignUpPage from '@/app/signup/page'

// Mock the SignUpForm component
jest.mock('@/components/ui/signup-form', () => ({
  SignUpForm: () => <div data-testid="signup-form">Mocked SignUpForm</div>
}))

describe('SignUpPage', () => {
  it('renders the signup page with form', () => {
    render(<SignUpPage />)
    
    expect(screen.getByTestId('signup-form')).toBeInTheDocument()
  })

  it('applies correct styling classes', () => {
    const { container } = render(<SignUpPage />)
    const pageContainer = container.firstChild as HTMLElement
    
    expect(pageContainer).toHaveClass('min-h-screen', 'flex', 'items-center', 'justify-center')
  })
})
