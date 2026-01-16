import React, { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'

// Lazy loading des composants
const Layout = lazy(() => import('@/Layout/Layout'))
const CurrentEmployees = lazy(() => import('@/Pages/Private/CurrentEmployees'))
const CreateEmployee = lazy(() => import('@/Pages/Private/CreateEmployee'))

const publicRouter = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Navigate to="/create-employee" replace />,
            },
            {
                path: 'create-employee',
                element: <CreateEmployee />,
            },
            {
                path: 'current-employees',
                element: <CurrentEmployees />,
            },
        ],
    },
])

export default publicRouter
