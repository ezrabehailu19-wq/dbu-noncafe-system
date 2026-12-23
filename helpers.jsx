import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import App from '../src/App'
import Providers from '../src/providers'
import { pending } from '../src/auth/pending'
import { mockConfig, mockReset } from '../src/api/mock'

export const fast = () => {
  mockReset()
  mockConfig.latencyMs = 5
  pending.clear()
}

export function mount(path = '/', transition = true) {
  window.history.pushState({}, '', path)
  return render(
    <StrictMode>
      <BrowserRouter future={{ v7_startTransition: transition, v7_relativeSplatPath: true }}>
        <Providers>
          <App />
        </Providers>
      </BrowserRouter>
    </StrictMode>
  )
}

export const path = () => window.location.pathname

export async function enterId(u, id) {
  await u.type(await screen.findByLabelText('University ID'), id)
  await u.click(screen.getByRole('button', { name: 'Continue' }))
}

export async function enterCode(u, code) {
  await u.type(await screen.findByLabelText('Verification code'), code)
  await u.click(screen.getByRole('button', { name: 'Verify' }))
}

export async function login(u, id = 'DBU1400001') {
  await enterId(u, id)
  await enterCode(u, '123456')
}

export const back = () =>
  new Promise((res) => {
    window.addEventListener('popstate', () => setTimeout(res, 50), { once: true })
    window.history.back()
  })

export const readyReadTerms = async () => {
  const b = await screen.findByRole('button', { name: 'Read Terms and Conditions' })
  await waitFor(() => expect(b).toBeEnabled())
  return b
}
