import { useState } from 'react'
import './App.css'
import ResponsiveAutoExample from './Component/ResponsiveExample'
import Container from 'react-bootstrap/Container';
import { BrowserRouter, Route, Routes} from 'react-router-dom';
import Home from './Component/Home'
import About from './Component/About';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ResponsiveAutoExample />
      <Container fluid>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </BrowserRouter>
        <h1>footer</h1>
      </Container>
    </>
  )
}

export default App
