import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function ResponsiveAutoExample() {
  return (
    <Container fluid>
      <Row>
        <Col sm={8} className='bg-dark text-white' >sm=8</Col>
        <Col sm={4} className='bg-primary text-white'>sm=4</Col>
      </Row>
      <Row>
        <Col sm className='bg-danger text-white'>sm=true</Col>
        <Col sm className='bg-success text-white'>sm=true</Col>
        <Col sm className='bg-info text-white'>sm=true</Col>
      </Row>
    </Container>
  );
}

export default ResponsiveAutoExample;