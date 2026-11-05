# Trabajo Práctico Integrador: Código a Voluntad - Frontend
**Materia:** Desarrollo de Software (DDSW)  
**Comisión:** Martes  
**Grupo:** Grupo 3  

Este repositorio contiene la aplicación Frontend desarrollada con **React** y empaquetada mediante **Vite**.

---

## 🛠️ Tecnologías Utilizadas

- **[React](https://react.dev/)**: Biblioteca principal para la interfaz de usuario.
- **[Vite](https://vitejs.dev/)**: Entorno de desarrollo rápido y empaquetador para el frontend.
- **[ESLint](https://eslint.org/)**: Linter para análisis estático de código.

---

## 📋 Requisitos Previos

Asegúrate de tener instaladas las siguientes herramientas en tu sistema:

- **[Node.js](https://nodejs.org/)** (versión recomendada: 18.x o superior)
- **npm** (incluido con Node.js), **pnpm** o **yarn**

---

## 🚀 Primeros Pasos

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd ddsw-martes-2c2026-frontend-group-3
```

### 2. Configurar Variables de Entorno

El proyecto incluye un archivo de plantilla para las variables de entorno (`.env.example` o `.env-example`).

Crea tu archivo local `.env`:

- En Linux/macOS:
  ```bash
  cp .env.example .env
  ```
- En Windows (PowerShell):
  ```powershell
  Copy-Item .env.example .env
  ```

Edita el archivo `.env` según corresponda (por ejemplo, configurando la URL del backend en `VITE_API_BASE_URL`).

> ⚠️ **Nota:** El archivo `.env` nunca debe subirse al repositorio Git ya que contiene credenciales o configuraciones locales específicas de tu entorno.

### 3. Instalar Dependencias

Ejecuta el siguiente comando en la raíz del proyecto para descargar todas las dependencias necesarias:

```bash
npm install
```

### 4. Ejecutar en Modo Desarrollo

Para iniciar el servidor de desarrollo local con Vite:

```bash
npm run dev
```

La consola te indicará la URL local (generalmente [http://localhost:5173](http://localhost:5173)). Abre esa dirección en tu navegador para interactuar con la aplicación.

---

## 📜 Scripts Disponibles

En el directorio del proyecto puedes ejecutar:

- `npm run dev`: Inicia el servidor de desarrollo local con recarga rápida (HMR).
- `npm run build`: Compila la aplicación optimizada para producción dentro de la carpeta `dist/`.
- `npm run preview`: Permite previsualizar localmente la versión compilada para producción.
- `npm run lint`: Ejecuta el linter ESLint para detectar posibles errores y mantener el estilo de código.

---

## 📁 Estructura del Proyecto

```text
├── public/              # Archivos estáticos públicos
├── src/                 # Código fuente de React
│   ├── assets/          # Imágenes y recursos estáticos
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Punto de entrada de la aplicación
│   └── index.css        # Estilos globales
├── .env.example         # Plantilla de variables de entorno
├── .gitignore           # Archivos ignorados por Git
├── eslint.config.js     # Configuración de ESLint
├── index.html           # HTML base de la aplicación
├── package.json         # Dependencias y scripts del proyecto
└── vite.config.js       # Configuración de Vite
```
