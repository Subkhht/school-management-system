CREATE DATABASE IF NOT EXISTS school_management;
USE school_management;

-- La tabla students se creará automáticamente con Hibernate
-- La tabla courses se creará automáticamente con Hibernate
-- La tabla enrollments se creará automáticamente con Hibernate

-- Script opcional para insertar datos de prueba
-- Puedes ejecutar esto después de que las tablas se creen

-- INSERT INTO students (first_name, last_name, email, phone_number, address) VALUES
-- ('Juan', 'Pérez', 'juan.perez@example.com', '1234567890', 'Calle 123'),
-- ('María', 'González', 'maria.gonzalez@example.com', '0987654321', 'Avenida 456'),
-- ('Carlos', 'Rodríguez', 'carlos.rodriguez@example.com', '5551234567', 'Boulevard 789');

-- INSERT INTO courses (name, code, description, credits, instructor) VALUES
-- ('Matemáticas Avanzadas', 'MAT101', 'Curso de matemáticas nivel avanzado', 4, 'Dr. López'),
-- ('Programación en Java', 'CS201', 'Introducción a la programación orientada a objetos', 3, 'Ing. Martínez'),
-- ('Base de Datos', 'DB301', 'Diseño y gestión de bases de datos relacionales', 4, 'Dra. Fernández');
