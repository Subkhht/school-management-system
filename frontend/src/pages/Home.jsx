import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <div className="hero-section text-center">
        <Container>
          <h1 className="display-4 fw-bold mb-4">Sistema de Gestión Escolar</h1>
          <p className="lead">
            Administra estudiantes, cursos e inscripciones de manera eficiente
          </p>
        </Container>
      </div>

      <Container>
        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 text-center">
              <Card.Body>
                <div className="feature-icon">👨‍🎓</div>
                <Card.Title className="fw-bold">Estudiantes</Card.Title>
                <Card.Text>
                  Gestiona la información completa de todos los estudiantes
                </Card.Text>
                <Link to="/students" className="btn btn-primary">
                  Ver Estudiantes
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 text-center">
              <Card.Body>
                <div className="feature-icon">📚</div>
                <Card.Title className="fw-bold">Cursos</Card.Title>
                <Card.Text>
                  Administra el catálogo de cursos y sus detalles
                </Card.Text>
                <Link to="/courses" className="btn btn-primary">
                  Ver Cursos
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 text-center">
              <Card.Body>
                <div className="feature-icon">📝</div>
                <Card.Title className="fw-bold">Inscripciones</Card.Title>
                <Card.Text>
                  Registra y consulta las inscripciones de estudiantes
                </Card.Text>
                <Link to="/enrollments" className="btn btn-primary">
                  Ver Inscripciones
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mt-5">
          <Col>
            <Card className="bg-light">
              <Card.Body>
                <h3 className="text-center mb-4">Características Principales</h3>
                <Row>
                  <Col md={6}>
                    <ul className="list-unstyled">
                      <li className="mb-2">✅ CRUD completo de estudiantes</li>
                      <li className="mb-2">✅ CRUD completo de cursos</li>
                      <li className="mb-2">✅ Gestión de inscripciones</li>
                    </ul>
                  </Col>
                  <Col md={6}>
                    <ul className="list-unstyled">
                      <li className="mb-2">✅ Búsqueda y filtros</li>
                      <li className="mb-2">✅ Reportes por curso/estudiante</li>
                      <li className="mb-2">✅ Interfaz moderna y responsive</li>
                    </ul>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Home;
