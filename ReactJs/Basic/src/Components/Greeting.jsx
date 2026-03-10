import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const Greeting = (p) => {
    return (
        <>
            <Navbar />
            <br />
            <br />
            <div>Hello From React</div>
            <h1>My name is {p.name} You can call me on {p.mobile} number</h1>
            <br />
            <br />
            <Footer />
        </>
    )
}

export default Greeting