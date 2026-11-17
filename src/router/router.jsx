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
import PostulacionesRecibidas from '../pages/menuColectivo/postulacionesRecibidas'
import CrearProyecto from '../pages/featuresColectivo/crearProyectos'
import ArmarEquipo from '../pages/featuresColectivo/crearPerfiles'
import RegistrarseColaborador from '../pages/registrarse/RegistrarseColaborador';
import RegistrarseColectivo from '../pages/registrarse/RegistrarseColectivo';
import EditarPerfilColaborador from '../pages/editarPerfiles/EditarPerfilColaborador';
import EditarPerfilColectivo from '../pages/editarPerfiles/EditarPerfilColectivo';
import LogrosProyecto from '../pages/logros/LogrosProyecto';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'login', element: <Login /> },
      { path: 'inicio-colaborador', element: <DashboardColaborador /> },
      { path: 'inicio-colectivo', element: <DashboardOrganizacion /> },
      { path: 'proyectos', element: <ExplorarProyectos /> },
      { path: 'mis-postulaciones', element: <PostulacionesEnviadas /> },
      { path: 'mis-proyectos', element: <MisProyectos /> },
      { path: 'crear-proyecto', element: <CrearProyecto /> },
      { path: 'crear-proyecto/perfiles', element: <ArmarEquipo /> },
      { path: 'postulaciones', element: <PostulacionesRecibidas /> },
      { path: 'notificaciones', element: <Notificaciones /> },
      { path: 'proyectos/:projectId/logros', element: <LogrosProyecto /> },
      { path: 'proyectos/:projectId', element: <DetalleProyecto /> },
      { path: 'elegir-rol', element: <ElegirRol /> },
      {path: 'registrarse/colaborador', element: <RegistrarseColaborador />},
      {path: 'colaboradores/:id/editar', element: <EditarPerfilColaborador />},
      { path: '*', element: <NotFoundPage /> },
      {path: 'registrarse/colectivo', element: <RegistrarseColectivo />},
      {path: 'colectivos/:id/editar', element: <EditarPerfilColectivo />},
    ],
  },
])
