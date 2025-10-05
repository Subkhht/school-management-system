import { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Button, Modal, Form, Alert, Spinner } from 'react-bootstrap';
import { courseAPI } from '../services/api';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentCourse, setCurrentCourse] = useState({
    name: '',
    code: '',
    description: '',
    credits: '',
    instructor: ''
  });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    setLoading(true);
    try {
      const response = await courseAPI.getAll();
      setCourses(response.data);
      setError('');
    } catch (err) {
      setError('Error al cargar cursos: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleShow = (course = null) => {
    if (course) {
      setCurrentCourse(course);
      setEditMode(true);
    } else {
      setCurrentCourse({
        name: '',
        code: '',
        description: '',
        credits: '',
        instructor: ''
      });
      setEditMode(false);
    }
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setCurrentCourse({
      name: '',
      code: '',
      description: '',
      credits: '',
      instructor: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const courseData = {
        ...currentCourse,
        credits: parseInt(currentCourse.credits)
      };

      if (editMode) {
        await courseAPI.update(currentCourse.id, courseData);
        setSuccess('Curso actualizado exitosamente');
      } else {
        await courseAPI.create(courseData);
        setSuccess('Curso creado exitosamente');
      }
      handleClose();
      loadCourses();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Error al guardar curso: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este curso?')) {
      try {
        await courseAPI.delete(id);
        setSuccess('Curso eliminado exitosamente');
        loadCourses();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Error al eliminar curso: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleChange = (e) => {
    setCurrentCourse({
      ...currentCourse,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h2>Gestión de Cursos</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => handleShow()}>
            + Nuevo Curso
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
              <th>Código</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Créditos</th>
              <th>Instructor</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td>{course.id}</td>
                <td>{course.code}</td>
                <td>{course.name}</td>
                <td>{course.description || '-'}</td>
                <td>{course.credits}</td>
                <td>{course.instructor || '-'}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => handleShow(course)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(course.id)}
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
          <Modal.Title>{editMode ? 'Editar Curso' : 'Nuevo Curso'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Código *</Form.Label>
              <Form.Control
                type="text"
                name="code"
                value={currentCourse.code}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Nombre *</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={currentCourse.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Descripción</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                value={currentCourse.description}
                onChange={handleChange}
                rows={3}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Créditos *</Form.Label>
              <Form.Control
                type="number"
                name="credits"
                value={currentCourse.credits}
                onChange={handleChange}
                min="1"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Instructor</Form.Label>
              <Form.Control
                type="text"
                name="instructor"
                value={currentCourse.instructor}
                onChange={handleChange}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
}

export default Courses;
