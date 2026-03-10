import React from 'react'
import Navbar from './Navbar'
import RecipeReviewCard from './RecipeReviewCard'
function About() {
  return (
    <div>
        <Navbar />
        <h1>About</h1>
        <RecipeReviewCard  name="Vijay"/>
    </div>
  )
}

export default About