import React from 'react'
import logo from '../assets/Images/logo.png'
import googleGemini from '../assets/Images/GOOGLE GEMINI WC 26 LAUNCH RAVI DWEB BILLBOARD 1920 X 820_113821-ba38bc7a-663b-4d54-9478-37a94387285b.jpg'
import googleGemini2 from '../assets/Images/GOOGLE_GEMINI_BRAND_LOGO_120_X_120_113723-9c9149ef-5ef2-4551-b1e3-e151c7398dce.jpg'
const Header = () => {
  return (
    <>
    <div className="row py-3">
        <div className="col-sm-11">
            <div className="row">
                <div className="col-sm-1">
                    <img src={logo} alt="" className=' ms-3 mt-4 ' style={{height:"40px" , width:"40px"}} />
                </div>
                <div className="col-sm-4">
                    <img src={googleGemini} className='img-fluid rounded-2' alt=""  />
                </div>
                <div className="col-sm-7" style={{backgroundColor:"#15171e"}}>
                    <div className="row">
                        
                       <div className="col-sm-1">
                         <img src={googleGemini2} alt="" className='img-fluid rounded-2 mt-3' style={{height:"50px" , width:"50px"}} />
                       </div>
                       <div className="col-sm-8 mt-3">
                         <span className='px-2 rounded-1 ms-2' style={{color:"chocolate" , backgroundColor:"#ffcc75"}}>Ad</span>
                        <span className='text-white fw-bold ms-1'>Google Gemini</span>
                        <br />
                        <span className='text-white ps-2' style={{opacity:"0.4"}}>Craziest Fan Kaun</span>
                       </div>
                       <div className="row">
                        <span className='text-white'>Google Gemini:Bring Your imagination to life</span>
                       </div>
                       <div className="mt-5cd">
                        <button className='text-white  rounded-3 px-4 py-1 fw-bold' style={{backgroundColor:"#252833"}}>Try Now</button>
                       </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Header