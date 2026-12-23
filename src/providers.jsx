import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './auth/AuthContext'
import { I18nProvider } from './i18n'
// Everything except the Router (AuthProvider needs it). Shared by main.tsx and the tests so both exercise the same tree.
export default function Providers({ children }) {
  const [qc] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } } }))
  return _jsx(I18nProvider, { children: _jsx(QueryClientProvider, { client: qc, children: _jsxs(AuthProvider, { children: [children, _jsx(Toaster, { position: "bottom-center",} )]})})})
}
