import React from 'react'
import img1 from '../assets/Images/ISPL.png';
import img2 from '../assets/Images/MassJatharva.jpeg';
import img3 from '../assets/Images/nikitaBoy.jpg';
const SliderV = () => {
  return (
    <div className="row">
      <div id="carouselExampleIndicators" className="carousel slide carousel-fade" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={img1} className="d-block w-100" alt="First Slide" style={{height:"700px"}}/>
            <div className="carousel-caption bg-transparent d-none d-md-block">
              <h2>Award Winning</h2>
              <p style={{fontSize:"20px"}}>Brisbane's Best Authentic Japanese Restaurant</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src={img2} className="d-block w-100" alt="Second Slide" style={{height:"700px"}} />
            <div className="carousel-caption bg-transparent d-none d-md-block">
              <h2>Irasshaimasse
                <span>(Welcome)</span>
              </h2>
              <p style={{color:"goldenrod" , fontSize:"20px"}}>Relax and experience the essence of Japan with spectacular dishes made with the finest, freshest seasonal ingredients.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src={img3} className="d-block w-100" alt="Third Slide" style={{height:"700px"}} />
            <div className="carousel-caption bg-transparent d-none d-md-block">
              <h1>Tradition, Untouched</h1>
            </div>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  )
}

export default SliderV