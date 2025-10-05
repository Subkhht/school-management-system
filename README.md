# 🎓 Sistema de Gestión Escolar

Sistema completo de gestión escolar con frontend y backend profesional.

<img width="1917" height="936" alt="image" src="https://github.com/user-attachments/assets/4e5b7645-1ff7-49fd-a20d-2b5471499754" />

## 🚀 Tecnologías

### Backend
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **MySQL 8.0**
- **Lombok**
- **Bean Validation**
- **Maven**

### Frontend
- **React 18**
- **Vite**
- **React Router**
- **Axios**
- **Bootstrap 5**

## 📋 Funcionalidades

- ✅ Gestión completa de Estudiantes (CRUD)
- ✅ Gestión completa de Cursos (CRUD)
- ✅ Gestión de Inscripciones (Relación muchos a muchos)
- ✅ Reportes de estudiantes por curso
- ✅ Reportes de cursos por estudiante
- ✅ API RESTful completa
- ✅ Interfaz de usuario moderna y responsive

## 🏗️ Arquitectura

### Backend (Arquitectura por Capas)
```
backend/
├── model/          # Entidades JPA
├── repository/     # Repositorios Spring Data
├── service/        # Lógica de negocio
├── controller/     # REST Controllers
├── dto/            # Data Transfer Objects
└── exception/      # Manejo de excepciones
```

### Frontend (Componentes React)
```
frontend/
├── components/     # Componentes React
├── services/       # Servicios API
├── pages/          # Páginas de la aplicación
└── App.jsx         # Componente principal
```

## 🔧 Instalación y Configuración

### Prerrequisitos
- Java 17 o superior
- Node.js 18 o superior
- MySQL 8.0
- Maven 3.8+

### Base de Datos
1. Crear la base de datos:
```sql
CREATE DATABASE school_management;
```

### Backend
1. Navegar al directorio backend:
```bash
cd backend
```

2. Configurar `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/school_management
spring.datasource.username=root
spring.datasource.password=tu_password
```

3. Ejecutar el backend:
```bash
mvn spring-boot:run
```

El backend estará disponible en: `http://localhost:8080`

### Frontend
1. Navegar al directorio frontend:
```bash
cd frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar el frontend:
```bash
npm run dev
```

El frontend estará disponible en: `http://localhost:5173`

## 📊 API Endpoints

### Estudiantes
- `GET /api/students` - Listar todos los estudiantes
- `GET /api/students/{id}` - Obtener un estudiante
- `POST /api/students` - Crear estudiante
- `PUT /api/students/{id}` - Actualizar estudiante
- `DELETE /api/students/{id}` - Eliminar estudiante
- `GET /api/students/{id}/courses` - Cursos de un estudiante

### Cursos
- `GET /api/courses` - Listar todos los cursos
- `GET /api/courses/{id}` - Obtener un curso
- `POST /api/courses` - Crear curso
- `PUT /api/courses/{id}` - Actualizar curso
- `DELETE /api/courses/{id}` - Eliminar curso
- `GET /api/courses/{id}/students` - Estudiantes de un curso

### Inscripciones
- `POST /api/enrollments` - Inscribir estudiante en curso
- `DELETE /api/enrollments/{studentId}/{courseId}` - Eliminar inscripción
- `GET /api/enrollments` - Listar todas las inscripciones

## 👨‍💻 Desarrollo

El proyecto sigue las mejores prácticas:
- Arquitectura en capas
- Principios SOLID
- Manejo de excepciones centralizado
- Validación de datos
- DTOs para transferencia de datos
- Código limpio y documentado

## 📝 Licencia

MIT License
