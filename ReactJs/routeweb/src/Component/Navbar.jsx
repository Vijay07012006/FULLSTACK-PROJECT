import React from 'react'
import Row from 'react-bootstrap/esm/Row'
import { Link } from 'react-router-dom'

function About() {
  return (
   <Row>
    <Link to='/'>Home</Link>
    <Link to='/about'>About</Link>
   </Row>
  )
}

export default About