import { createBrowserRouter } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import LandingPage from '../pages/landing/Landing'
import NotFoundPage from '../pages/NotFoundPage'
import Login from '../pages/Login/LoginPage'
import DashboardColaborador from '../pages/Inicio/InicioColaborador'
import DashboardOrganizacion from '../pages/Inicio/InicioColectivo'
import ExplorarProyectos from '../pages/menuColaborador/explorarProyectos'
import FiltrosBusqueda from '../pages/menuColaborador/filtrarProyectos'
import PostulacionesEnviadas from '../pages/menuColaborador/misPostulaciones'
import Notificaciones from '../pages/menuColaborador/notificaciones'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'login', element: <Login /> },
      { path: 'inicioColaborador', element: <DashboardColaborador /> },
      { path: 'inicioColectivo', element: <DashboardOrganizacion /> },
      { path: 'proyectos', element: <ExplorarProyectos /> },
      { path: 'filtrar-proyectos', element: <FiltrosBusqueda /> },
      { path: 'mis-postulaciones', element: <PostulacionesEnviadas /> },
      { path: 'notificaciones', element: <Notificaciones /> },
      // { path: 'proyectos/:projectId', element: <ProjectDetailPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
