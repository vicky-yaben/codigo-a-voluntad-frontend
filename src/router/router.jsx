import { createBrowserRouter } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import LandingPage from '../pages/landing/Landing'
import NotFoundPage from '../pages/NotFoundPage'
import Login from '../pages/Login/LoginPage'
import DashboardColaborador from '../pages/Inicio/InicioColaborador'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'login', element: <Login /> },
      { path: 'inicioColaborador', element: <DashboardColaborador />},
    //   { path: 'proyectos', element: <ProjectsPage /> },
    //   { path: 'proyectos/:projectId', element: <ProjectDetailPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
