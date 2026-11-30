import { useState } from 'react';
import { Outlet } from 'react-router';
import { proyectoVacio } from '../../utils/formularioProyecto';

export default function CreacionProyecto() {
  const [proyecto, setProyecto] = useState(proyectoVacio);
  const [perfiles, setPerfiles] = useState([]);
  const [pasoCompleto, setPasoCompleto] = useState(false);
  return <Outlet context={{ proyecto, setProyecto, perfiles, setPerfiles, pasoCompleto, setPasoCompleto }} />;
}
