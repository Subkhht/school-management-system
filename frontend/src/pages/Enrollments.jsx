import { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Button, Modal, Form, Alert, Spinner } from 'react-bootstrap';
import { enrollmentAPI, studentAPI, courseAPI } from '../services/api';

function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [currentEnrollment, setCurrentEnrollment] = useState({
    studentId: '',
    courseId: ''
  });

  useEffect(() => {
    loadEnrollments();
    loadStudents();
    loadCourses();
  }, []);

  const loadEnrollments = async () => {
    setLoading(true);
    try {
      const response = await enrollmentAPI.getAll();
      setEnrollments(response.data);
      setError('');
    } catch (err) {
      setError('Error al cargar inscripciones: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const loadStudents = async () => {
    try {
      const response = await studentAPI.getAll();
      setStudents(response.data);
    } catch (err) {
      console.error('Error al cargar estudiantes:', err);
    }
  };

  const loadCourses = async () => {
    try {
      const response = await courseAPI.getAll();
      setCourses(response.data);
    } catch (err) {
      console.error('Error al cargar cursos:', err);
    }
  };

  const handleShow = () => {
    setCurrentEnrollment({
      studentId: '',
      courseId: ''
    });
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setCurrentEnrollment({
      studentId: '',
      courseId: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const enrollmentData = {
        studentId: parseInt(currentEnrollment.studentId),
        courseId: parseInt(currentEnrollment.courseId)
      };

      await enrollmentAPI.enroll(enrollmentData);
      setSuccess('Inscripción realizada exitosamente');
      handleClose();
      loadEnrollments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Error al realizar inscripción: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (studentId, courseId) => {
    if (window.confirm('¿Estás seguro de eliminar esta inscripción?')) {
      try {
        await enrollmentAPI.unenroll(studentId, courseId);
        setSuccess('Inscripción eliminada exitosamente');
        loadEnrollments();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Error al eliminar inscripción: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleChange = (e) => {
    setCurrentEnrollment({
      ...currentEnrollment,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h2>Gestión de Inscripciones</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={handleShow}>
            + Nueva Inscripción
          </Button>
        </Col>
      </Row>

      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
      {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}

      {loading && !showModal ? (
        <div className="loading-spinner">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </Spinner>
        </div>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>ID</th>
              <th>Estudiante</th>
              <th>Curso</th>
              <th>Fecha de Inscripción</th>
              <th>Estado</th>
              <th>Calificación</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((enrollment) => (
              <tr key={enrollment.id}>
                <td>{enrollment.id}</td>
                <td>{enrollment.studentName || `ID: ${enrollment.studentId}`}</td>
                <td>{enrollment.courseName || `ID: ${enrollment.courseId}`}</td>
                <td>{enrollment.enrollmentDate || '-'}</td>
                <td>
                  <span className={`badge bg-${enrollment.status === 'ACTIVE' ? 'success' : 'secondary'}`}>
                    {enrollment.status || 'N/A'}
                  </span>
                </td>
                <td>{enrollment.grade || '-'}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(enrollment.studentId, enrollment.courseId)}
                  >
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Nueva Inscripción</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Estudiante *</Form.Label>
              <Form.Select
                name="studentId"
                value={currentEnrollment.studentId}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione un estudiante</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.firstName} {student.lastName} - {student.email}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Curso *</Form.Label>
              <Form.Select
                name="courseId"
                value={currentEnrollment.courseId}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione un curso</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.code} - {course.name} ({course.credits} créditos)
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? 'Guardando...' : 'Inscribir'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
}

export default Enrollments;
