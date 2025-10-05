# Frontend - School Management System

Este es el frontend del Sistema de Gestión Escolar construido con React y Vite.

## 🚀 Inicio Rápido

### Instalación de dependencias
```bash
npm install
```

### Modo desarrollo
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Build para producción
```bash
npm run build
```

## 📦 Dependencias Principales

- **React 18**: Librería de UI
- **React Router DOM**: Navegación
- **Axios**: Cliente HTTP
- **Bootstrap & React-Bootstrap**: Framework CSS
- **Vite**: Build tool

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/      # Componentes reutilizables
│   │   └── Navigation.jsx
│   ├── pages/           # Páginas de la aplicación
│   │   ├── Home.jsx
│   │   ├── Students.jsx
│   │   ├── Courses.jsx
│   │   └── Enrollments.jsx
│   ├── services/        # Servicios API
│   │   └── api.js
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── index.html
├── package.json
└── vite.config.js
```

## 🔌 Configuración de API

La URL base de la API está configurada en `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

Asegúrate de que el backend esté corriendo en `http://localhost:8080` antes de iniciar el frontend.

## ✨ Características

- ✅ CRUD completo de estudiantes
- ✅ CRUD completo de cursos
- ✅ Gestión de inscripciones
- ✅ Interfaz responsive
- ✅ Validación de formularios
- ✅ Manejo de errores
- ✅ Alertas de éxito/error
- ✅ Modales para crear/editar
