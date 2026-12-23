import {jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './auth/ProtectedRoute'
import StudentLayout from './layouts/StudentLayout'
import { useI18n } from './i18n'
const Landing = lazy(() => import('./pages/Landing'))
const Identify = lazy(() => import('./pages/student/Identify'))
const Otp = lazy(() => import('./pages/student/Otp'))
const Dashboard = lazy(() => import('./pages/student/Dashboard'))
const Eligibility = lazy(() => import('./pages/student/Eligibility'))
const Apply = lazy(() => import('./pages/student/Apply'))
const MyApplication = lazy(() => import('./pages/student/MyApplication'))
const Notifications = lazy(() => import('./pages/student/Notifications'))
export default function App() {
  const { t } = useI18n()
  return _jsx(Suspense, { fallback: _jsx('p', { className: "p-6 text-muted" , role: "status", children: t('common.loading')}), children: _jsxs(Routes, { children: [
    _jsx(Route, { path: "/", element: _jsx(Landing, {} ),} ), _jsx(Route, { path: "/identify", element: _jsx(Identify, {} ),} ), _jsx(Route, { path: "/verify", element: _jsx(Otp, {} ),} )
    , _jsx(Route, { element: _jsx(ProtectedRoute, { roles: ['STUDENT'], to: "/identify",} ), children: _jsxs(Route, { element: _jsx(StudentLayout, {} ), children: [
      _jsx(Route, { path: "/dashboard", element: _jsx(Dashboard, {} ),} ), _jsx(Route, { path: "/eligibility", element: _jsx(Eligibility, {} ),} ), _jsx(Route, { path: "/apply", element: _jsx(Apply, {} ),} )
      , _jsx(Route, { path: "/my-application", element: _jsx(MyApplication, {} ),} ), _jsx(Route, { path: "/notifications", element: _jsx(Notifications, {} ),} )]})})
    , _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/", replace: true,} ),} )]})})
}
