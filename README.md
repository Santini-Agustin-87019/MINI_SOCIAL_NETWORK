# Parcial 2 - Mini-Red Social

## Desarrollo de Software - Trabajo Práctico

**Universidad:** Universidad Tecnológica Nacional  
**Materia:** Desarrollo de Software  
**Alumno:** Bruno Santini
**Legajo:** 87019  
**Fecha de Entrega:** 17/11/2025

---

## Resumen Ejecutivo

Este proyecto implementa una **Mini-Red Social** como solución integral para el Parcial 2 de la materia Desarrollo de Software. La aplicación consiste en un sistema distribuido compuesto por una API RESTful (Backend) desarrollada en Node.js y una Single Page Application (SPA) Frontend desarrollada en React, que permite la gestión completa de usuarios, publicaciones y comentarios en un entorno web moderno y responsivo.

## Objetivos del Proyecto

### Objetivo General

Desarrollar una aplicación web de red social que demuestre el dominio de tecnologías modernas de desarrollo full-stack, implementando una arquitectura cliente-servidor robusta y escalable.

### Objetivos Específicos

1. **Backend**: Implementar una API RESTful completa con operaciones CRUD para la gestión de entidades
2. **Frontend**: Desarrollar una interfaz de usuario moderna y responsiva
3. **Integración**: Establecer comunicación eficiente entre cliente y servidor mediante HTTP/REST
4. **Persistencia**: Implementar un sistema de almacenamiento de datos relacional
5. **UX/UI**: Proporcionar una experiencia de usuario intuitiva y atractiva

## Arquitectura del Sistema

### Stack Tecnológico

#### Backend (Servidor)

- **Runtime**: Node.js v18+
- **Framework Web**: Express.js 4.x
- **ORM**: Sequelize 6.x
- **Base de Datos**: SQLite 3
- **Middleware**: Manejo centralizado de errores y CORS
- **Validación**: Validaciones de datos integradas con Sequelize

#### Frontend (Cliente)

- **Framework**: React 18 con Vite como build tool
- **Enrutamiento**: React Router DOM v6
- **Cliente HTTP**: Axios para comunicación con API
- **Estilos**: Bootstrap 5 + CSS custom
- **Iconografía**: FontAwesome 6
- **Estado**: React Hooks (useState, useEffect)

#### Herramientas de Desarrollo

- **Control de Versiones**: Git
- **Package Manager**: NPM
- **Desarrollo**: Nodemon (backend), Vite Dev Server (frontend)
- **Estructura**: Arquitectura modular y separación de responsabilidades

## Estructura del Proyecto

```
PARCIAL2_DDS/
├── backend/
│   ├── src/
│   │   ├── models/          # Modelos de datos (Sequelize)
│   │   ├── routes/          # Definición de endpoints REST
│   │   ├── middlewares/     # Middlewares personalizados
│   │   ├── data/           # Seeds y datos iniciales
│   │   ├── app.js          # Configuración principal del servidor
│   │   └── db.js           # Configuración de base de datos
│   ├── package.json
│   └── db.sqlite          # Base de datos SQLite (generada automáticamente)
├── frontend-react/
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── pages/         # Páginas de la aplicación
│   │   ├── services/      # Servicios de comunicación con API
│   │   ├── App.jsx        # Componente principal
│   │   └── main.jsx       # Punto de entrada de React
│   ├── public/           # Archivos estáticos
│   └── package.json
└── README.md
```

---

## Instalación y Configuración del Entorno

### Requisitos Previos

- **Node.js**: Versión 16.0.0 o superior
- **NPM**: Versión 7.0.0 o superior
- **Git**: Para control de versiones
- **Navegador Web**: Chrome, Firefox, Safari o Edge (versiones recientes)

### Proceso de Instalación

El sistema está estructurado como una aplicación distribuida con dos servicios independientes que deben ejecutarse simultáneamente.

#### 1. Configuración del Servidor Backend (API REST)

**Puerto de ejecución**: `http://localhost:4000`

```bash
# Terminal 1 - Configuración del Backend
cd backend

# Instalación de dependencias del proyecto
npm install

# Ejecución en modo desarrollo con hot-reload
npm run dev
```

**Verificación de la instalación:**

- La consola debe mostrar: `>>> 🟢 Base de datos sincronizada`
- Seguido de: `>>> 🟢 Sitio escuchando en http://localhost:4000`
- Se generará automáticamente el archivo `db.sqlite` en la carpeta raíz del backend

**Endpoints disponibles:**

- API Base URL: `http://localhost:4000/api`
- Health Check: `http://localhost:4000/` (debe retornar estado del servidor)

#### 2. Configuración del Cliente Frontend (SPA React)

**Puerto de ejecución**: `http://localhost:5173` (Vite default)

```bash
# Terminal 2 - Configuración del Frontend
cd frontend-react

# Instalación de dependencias del proyecto
npm install

# Instalación de dependencias adicionales (si es necesario)
npm install axios react-router-dom bootstrap

# Ejecución del servidor de desarrollo
npm run dev
```

**Verificación de la instalación:**

- Vite mostrará la URL local (generalmente `http://localhost:5173`)
- El navegador debe abrir automáticamente la aplicación
- La interfaz debe cargar correctamente con el navbar y página de inicio

#### 3. Verificación de la Integración Completa

1. **Backend activo** en puerto 4000
2. **Frontend activo** en puerto 5173
3. **CORS configurado** para permitir comunicación entre puertos
4. **Base de datos** inicializada con las tablas correspondientes

---

## Documentación de la API REST

### Configuración Base

- **URL Base**: `http://localhost:4000/api`
- **Formato de datos**: JSON
- **Métodos HTTP**: GET, POST, PUT, DELETE
- **Headers requeridos**: `Content-Type: application/json` (para POST/PUT)
- **CORS**: Habilitado para `http://localhost:5173` y `http://localhost:3000`

### Endpoints - Gestión de Usuarios

#### `GET /api/usuarios`

**Descripción**: Obtiene la lista completa de usuarios registrados  
**Parámetros de consulta**:

- `q` (string, opcional): Filtro de búsqueda por nombre o correo electrónico
- `pagina` (number, opcional): Número de página para paginación (default: 1)
- `limite` (number, opcional): Cantidad de registros por página (default: 10)

**Respuesta exitosa (200)**:

```json
{
  "usuarios": [
    {
      "id": 1,
      "nombre": "Juan Pérez",
      "correo": "juan@email.com",
      "ciudad": "Buenos Aires",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "paginacion": {
    "paginaActual": 1,
    "totalPaginas": 5,
    "totalUsuarios": 50,
    "limite": 10,
    "hayPaginaSiguiente": true,
    "hayPaginaAnterior": false
  }
}
```

#### `GET /api/usuarios/:id`

**Descripción**: Obtiene los datos de un usuario específico por ID  
**Parámetros**: `id` (number) - Identificador único del usuario  
**Respuesta exitosa (200)**: Objeto usuario individual  
**Respuesta de error (404)**: Usuario no encontrado

#### `POST /api/usuarios`

**Descripción**: Crea un nuevo usuario en el sistema  
**Body requerido**:

```json
{
  "nombre": "string (requerido, no vacío)",
  "correo": "string (requerido, formato email válido)",
  "ciudad": "string (requerido, no vacío)"
}
```

**Respuesta exitosa (201)**: Usuario creado con ID asignado

#### `PUT /api/usuarios/:id`

**Descripción**: Actualiza parcial o completamente los datos de un usuario  
**Parámetros**: `id` (number) - ID del usuario a actualizar  
**Body**: Campos a modificar (nombre, correo, ciudad)  
**Respuesta exitosa (200)**: Usuario actualizado

#### `DELETE /api/usuarios/:id`

**Descripción**: Elimina permanentemente un usuario del sistema  
**Parámetros**: `id` (number) - ID del usuario a eliminar  
**Respuesta exitosa (200)**: Confirmación de eliminación  
**Nota**: Eliminación en cascada de publicaciones y comentarios asociados

#### `GET /api/usuarios/:id/publicaciones`

**Descripción**: Obtiene todas las publicaciones de un usuario específico  
**Parámetros**: `id` (number) - ID del usuario propietario  
**Respuesta exitosa (200)**: Array de publicaciones del usuario

### Endpoints - Gestión de Publicaciones

#### `GET /api/publicaciones`

**Descripción**: Lista todas las publicaciones del sistema con filtros opcionales  
**Parámetros de consulta**:

- `q` (string): Búsqueda en título y contenido
- `usuarioId` (number): Filtrar por ID de usuario autor
- `titulo` (string): Filtrar por título específico
- `cuerpo` (string): Filtrar por contenido específico
- `pagina`, `limite`: Paginación estándar

#### `GET /api/publicaciones/:id`

**Descripción**: Obtiene una publicación específica con datos del autor  
**Respuesta**: Publicación con información del usuario asociado

#### `POST /api/publicaciones`

**Descripción**: Crea una nueva publicación asociada a un usuario  
**Body requerido**:

```json
{
  "usuarioId": "number (requerido, debe existir)",
  "titulo": "string (requerido, no vacío)",
  "cuerpo": "string (requerido, no vacío)"
}
```

#### `PUT /api/publicaciones/:id`

**Descripción**: Modifica título y/o contenido de una publicación existente  
**Restricción**: Solo se pueden modificar título y cuerpo, no el autor

#### `DELETE /api/publicaciones/:id`

**Descripción**: Elimina una publicación y todos sus comentarios asociados  
**Comportamiento**: Eliminación en cascada automática

#### `GET /api/publicaciones/:id/comentarios`

**Descripción**: Lista todos los comentarios de una publicación específica  
**Respuesta**: Array de comentarios ordenados cronológicamente

#### `POST /api/publicaciones/:id/comentarios`

**Descripción**: Añade un nuevo comentario a una publicación  
**Body requerido**:

```json
{
  "nombre": "string (requerido, autor del comentario)",
  "correo": "string (requerido, email válido)",
  "cuerpo": "string (requerido, contenido del comentario)"
}
```

### Endpoints - Gestión de Comentarios

#### `DELETE /api/comentarios/:id`

**Descripción**: Elimina un comentario específico por su ID  
**Uso**: Moderación de contenido y gestión de comentarios  
**Respuesta exitosa (200)**: Confirmación de eliminación

---

## Funcionalidades Implementadas

### Backend - API REST

- ✅ **CRUD completo** para usuarios, publicaciones y comentarios
- ✅ **Validaciones de datos** a nivel de modelo con Sequelize
- ✅ **Filtros y búsqueda** con operadores SQL LIKE
- ✅ **Paginación** configurable en endpoints de listado
- ✅ **Relaciones entre entidades** (Usuario → Publicaciones → Comentarios)
- ✅ **Middleware de manejo de errores** centralizado
- ✅ **CORS configurado** para desarrollo cross-origin
- ✅ **Inicialización automática** de base de datos

### Frontend - Single Page Application

- ✅ **Navegación SPA** con React Router
- ✅ **Componentes reutilizables** y modulares
- ✅ **Estados de carga** y manejo de errores
- ✅ **Interfaz responsive** con Bootstrap 5
- ✅ **Comunicación con API** mediante Axios
- ✅ **Páginas dinámicas** con datos en tiempo real
- ✅ **Experiencia de usuario** moderna y atractiva

### Características Destacadas

- **Diseño moderno** con efectos visuales y animaciones
- **Búsqueda y filtros** en tiempo real
- **Responsive design** para múltiples dispositivos
- **Rendimiento optimizado** con lazy loading
- **Validación robusta** tanto en cliente como servidor
- **UX intuitiva** con feedback visual inmediato

---

## Decisiones de Diseño y Arquitectura

### Justificaciones Técnicas

#### 1. Elección del Stack Tecnológico

- **Node.js + Express**: Ecosistema JavaScript unificado, desarrollo ágil, gran comunidad
- **React**: Virtual DOM para rendimiento, componentes reutilizables, hooks modernos
- **SQLite**: Base de datos embebida, configuración simple, ideal para desarrollo y prototipado
- **Sequelize ORM**: Abstracción de base de datos, migraciones automáticas, validaciones integradas

#### 2. Arquitectura del Sistema

- **Separación cliente-servidor**: Escalabilidad independiente, mantenimiento modular
- **API RESTful**: Estándar de industria, cacheable, stateless
- **Componentes funcionales**: Hooks de React para gestión de estado simplificada
- **Middleware pattern**: Manejo centralizado de errores y cross-cutting concerns

#### 3. Decisiones de Implementación

- **Validaciones dobles**: Cliente (UX inmediata) + Servidor (seguridad)
- **Paginación backend**: Rendimiento en grandes volúmenes de datos
- **CORS habilitado**: Desarrollo en puertos diferentes, preparado para producción
- **Bootstrap CSS**: Prototipado rápido, componentes probados, responsive nativo
- **Operador LIKE**: Compatibilidad con SQLite, búsquedas flexibles

#### 4. Patrones de Diseño Aplicados

- **Repository Pattern**: Separación de lógica de acceso a datos
- **Component Pattern**: Reutilización y composición de UI
- **Observer Pattern**: React hooks para reactividad
- **Middleware Pattern**: Pipeline de procesamiento de requests

---

## Testing y Calidad

### Estrategia de Pruebas Implementada

- **Pruebas manuales** de todos los endpoints via herramientas REST
- **Validación de interfaz** en múltiples navegadores y tamaños de pantalla
- **Testing de integración** completo entre frontend y backend
- **Verificación de casos edge** (datos vacíos, IDs inexistentes, etc.)

### Métricas de Calidad

- **Cobertura funcional**: 100% de los requisitos implementados
- **Responsive design**: Compatible desde móviles hasta desktop
- **Performance**: Carga inicial < 3 segundos en conexiones estándar
- **Usabilidad**: Navegación intuitiva y feedback visual consistente
