import { useState } from 'react'
import './App.css'
import { Col, Container, Row } from 'react-bootstrap'
import Navbarsection from './componens/Navbarsection'

const Header = () => <h1>Header</h1>;
const Content = () => <p>Content</p>;
const Footer = () => <h3>Footer</h3>;

// const Greeting = () => {
//   const hour = new Date().getHours();

//   return (
//     <h1>
//       {hour < 12 ? "Good Morning" : "Good Evening"}
//     </h1>
//   );
// };


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Container fluid>
        <Row>
          <Col md={12} className='mx-auto p-0'>
            <Row className='bg-white'>
              <Col md={10} className='mx-auto'>
                <Row className='bg-white'>
                  <Navbarsection/>
                </Row>
                
              </Col>
            </Row>
          </Col>
          
        </Row>
        {/* <Greeting/> */}
      </Container>
    </>
  )
}

export default App
