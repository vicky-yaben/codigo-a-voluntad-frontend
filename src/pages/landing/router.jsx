import { createBrowserRouter } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import LandingPage from '../pages/landing/Landing'
import ElegirRol from '../pages/03-elegirRol/ElegirRol'
import NotFoundPage from '../pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'elegir-rol', element: <ElegirRol /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])