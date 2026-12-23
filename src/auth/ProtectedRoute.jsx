import {jsx as _jsx} from "react/jsx-runtime";import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from './useAuth'
import { useI18n } from '../i18n'

// UI gating only. The Spring Boot backend MUST enforce authorization on every endpoint.
export default function ProtectedRoute({ roles, to }) {
  const { user, loading } = useAuth(); const { t } = useI18n()
  if (loading) return _jsx('p', { className: "p-10 text-muted" , role: "status", children: t('common.loading')})
  return user && roles.includes(user.role) ? _jsx(Outlet, {} ) : _jsx(Navigate, { to: to, replace: true,} )
}
