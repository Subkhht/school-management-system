# Backend - School Management System

Este es el backend del Sistema de Gestión Escolar construido con Spring Boot.

## 🚀 Inicio Rápido

### Prerrequisitos
- Java 17 o superior
- Maven 3.8+
- MySQL 8.0

### Configuración de Base de Datos

1. Crear la base de datos en MySQL:
```sql
CREATE DATABASE school_management;
```

2. Configurar credenciales en `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/school_management
spring.datasource.username=root
spring.datasource.password=tu_password
```

### Ejecutar la aplicación

Con Maven:
```bash
mvn spring-boot:run
```

O compilar y ejecutar el JAR:
```bash
mvn clean package
java -jar target/school-management-1.0.0.jar
```

La API estará disponible en `http://localhost:8080`

## 📊 Arquitectura

### Capas de la Aplicación

1. **Model (Entidades JPA)**
   - `Student`: Entidad de estudiantes
   - `Course`: Entidad de cursos
   - `Enrollment`: Entidad de inscripciones

2. **Repository (Capa de Datos)**
   - Spring Data JPA repositories
   - Consultas personalizadas con `@Query`

3. **Service (Lógica de Negocio)**
   - Lógica de validación
   - Transformación entre entidades y DTOs
   - Gestión de relaciones

4. **Controller (API REST)**
   - Endpoints RESTful
   - Validación de entrada
   - Manejo de respuestas HTTP

5. **Exception (Manejo de Errores)**
   - `GlobalExceptionHandler`
   - Excepciones personalizadas
   - Respuestas de error estandarizadas

6. **DTO (Data Transfer Objects)**
   - Validaciones con Bean Validation
   - Separación de la capa de presentación

## 📋 API Endpoints

### Estudiantes
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/students` | Listar todos |
| GET | `/api/students/{id}` | Obtener por ID |
| POST | `/api/students` | Crear estudiante |
| PUT | `/api/students/{id}` | Actualizar estudiante |
| DELETE | `/api/students/{id}` | Eliminar estudiante |
| GET | `/api/students/search?keyword={keyword}` | Buscar estudiantes |

### Cursos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/courses` | Listar todos |
| GET | `/api/courses/{id}` | Obtener por ID |
| POST | `/api/courses` | Crear curso |
| PUT | `/api/courses/{id}` | Actualizar curso |
| DELETE | `/api/courses/{id}` | Eliminar curso |
| GET | `/api/courses/search?keyword={keyword}` | Buscar cursos |

### Inscripciones
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/enrollments` | Listar todas |
| POST | `/api/enrollments` | Crear inscripción |
| DELETE | `/api/enrollments/{studentId}/{courseId}` | Eliminar inscripción |
| GET | `/api/enrollments/student/{studentId}` | Por estudiante |
| GET | `/api/enrollments/course/{courseId}` | Por curso |

## 🗄️ Modelo de Datos

### Student (Estudiante)
```java
- id: Long
- firstName: String
- lastName: String
- email: String (único)
- phoneNumber: String
- address: String
- courses: Set<Course> (Many-to-Many)
```

### Course (Curso)
```java
- id: Long
- name: String
- code: String (único)
- description: String
- credits: Integer
- instructor: String
- students: Set<Student> (Many-to-Many)
```

### Enrollment (Inscripción)
```java
- id: Long
- studentId: Long
- courseId: Long
- enrollmentDate: LocalDate
- status: String
- grade: Double
```

## 🔧 Tecnologías

- Spring Boot 3.2.0
- Spring Data JPA
- Spring Validation
- MySQL Driver
- Lombok
- Maven

## 📝 Ejemplo de Uso

### Crear un Estudiante
```json
POST /api/students
{
  "firstName": "Juan",
  "lastName": "Pérez",
  "email": "juan.perez@example.com",
  "phoneNumber": "123456789",
  "address": "Calle 123"
}
```

### Crear un Curso
```json
POST /api/courses
{
  "name": "Matemáticas Avanzadas",
  "code": "MAT101",
  "description": "Curso de matemáticas nivel avanzado",
  "credits": 4,
  "instructor": "Dr. López"
}
```

### Inscribir un Estudiante en un Curso
```json
POST /api/enrollments
{
  "studentId": 1,
  "courseId": 1
}
```
