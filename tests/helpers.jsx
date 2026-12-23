import {jsx as _jsx} from "react/jsx-runtime";import { render, screen, waitFor } from '@testing-library/react'

import { expect } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import App from '../src/App'
import Providers from '../src/providers'
import { pending } from '../src/auth/pending'
import { mockConfig, mockReset } from '../src/api/mock'
export const fast = () => { mockReset(); mockConfig.latencyMs = 5; pending.clear() }
/** Same tree as main.tsx. `transition` enables the React Router v7 behaviour that exposed the original bug. */
export function mount(path = '/', transition = true) {
  window.history.pushState({}, '', path)
  return render(_jsx(StrictMode, { children: _jsx(BrowserRouter, { future: { v7_startTransition: transition, v7_relativeSplatPath: true }, children: _jsx(Providers, { children: _jsx(App, {} )})})}))
}
export const path = () => window.location.pathname
export async function enterId(u, id) {
  await u.type(await screen.findByLabelText('University ID'), id); await u.click(screen.getByRole('button', { name: 'Continue' })) }
export async function enterCode(u, code) {
  await u.type(await screen.findByLabelText('Verification code'), code); await u.click(screen.getByRole('button', { name: 'Verify' })) }
export async function login(u, id = 'DBU1400001') { await enterId(u, id); await enterCode(u, '123456') }
/** history.back() is async (popstate): resolve once the router has seen it. */
export const back = () => new Promise(res => { window.addEventListener('popstate', () => setTimeout(res, 50), { once: true }); window.history.back() })
/** The button is intentionally disabled until the terms have loaded from the backend. */
export const readyReadTerms = async () => { const b = await screen.findByRole('button', { name: 'Read Terms and Conditions' }); await waitFor(() => expect(b).toBeEnabled()); return b }
