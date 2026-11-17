import { createBrowserRouter } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import LandingPage from '../pages/landing/Landing'
import ElegirRol from '../pages/03-elegirRol/ElegirRol'
import NotFoundPage from '../pages/NotFoundPage'
import Login from '../pages/Login/LoginPage'
import DashboardColaborador from '../pages/Inicio/InicioColaborador'
import DashboardOrganizacion from '../pages/Inicio/InicioColectivo'
import ExplorarProyectos from '../pages/menuColaborador/explorarProyectos'
import DetalleProyecto from '../pages/menuColaborador/detalleProyecto'
import PostulacionesEnviadas from '../pages/menuColaborador/misPostulaciones'
import Notificaciones from '../pages/menuColaborador/notificaciones'
import MisProyectos from '../pages/menuColectivo/misProyectos'
import ExplorarColaboradores from '../pages/menuColectivo/ExplorarColaboradores'
import PostulacionesRecibidas from '../pages/menuColectivo/postulacionesRecibidas'
import CrearProyecto from '../pages/featuresColectivo/crearProyectos'
import ArmarEquipo from '../pages/featuresColectivo/crearPerfiles'
import CreacionProyecto from '../pages/featuresColectivo/CreacionProyecto'
import EditarProyecto from '../pages/featuresColectivo/EditarProyecto'
import RegistrarseColaborador from '../pages/registrarse/RegistrarseColaborador';
import RegistrarseColectivo from '../pages/registrarse/RegistrarseColectivo';
import EditarPerfilColaborador from '../pages/editarPerfiles/EditarPerfilColaborador';
import EditarPerfilColectivo from '../pages/editarPerfiles/EditarPerfilColectivo';
import LogrosProyecto from '../pages/logros/LogrosProyecto';
import { GuestOnly, RequireSession } from './SessionAccess';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      {
        element: <GuestOnly />,
        children: [
          { path: 'login', element: <Login /> },
          { path: 'elegir-rol', element: <ElegirRol /> },
          { path: 'registrarse/colaborador', element: <RegistrarseColaborador /> },
          { path: 'registrarse/colectivo', element: <RegistrarseColectivo /> },
        ],
      },
      {
        element: <RequireSession roles={['collaborator']} />,
        children: [
          { path: 'inicio-colaborador', element: <DashboardColaborador /> },
          { path: 'proyectos', element: <ExplorarProyectos /> },
          { path: 'mis-postulaciones', element: <PostulacionesEnviadas /> },
          { path: 'colaboradores/:id/editar', element: <EditarPerfilColaborador /> },
        ],
      },
      {
        element: <RequireSession roles={['collective']} />,
        children: [
          { path: 'inicio-colectivo', element: <DashboardOrganizacion /> },
          { path: 'colaboradores', element: <ExplorarColaboradores /> },
          { path: 'colectivos/:id/editar', element: <EditarPerfilColectivo /> },
          { path: 'crear-proyecto', element: <CreacionProyecto />, children: [
            { index: true, element: <CrearProyecto /> },
            { path: 'perfiles', element: <ArmarEquipo /> },
          ] },
          { path: 'proyectos/:projectId/editar', element: <EditarProyecto /> },
          { path: 'postulaciones', element: <PostulacionesRecibidas /> },
        ],
      },
      {
        element: <RequireSession />,
        children: [
          { path: 'mis-proyectos', element: <MisProyectos /> },
          { path: 'proyectos/:projectId', element: <DetalleProyecto /> },
          { path: 'notificaciones', element: <Notificaciones /> },
          { path: 'proyectos/:projectId/logros', element: <LogrosProyecto /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
