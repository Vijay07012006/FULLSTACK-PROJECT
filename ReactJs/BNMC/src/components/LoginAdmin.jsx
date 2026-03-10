import React from 'react'
import logo1 from '../assets/images/logo1.png'

export const LoginAdmin = () => {

  const handleSubmit = (e) => {
    e.preventDefault()
    // yaha apna login logic likhna
    console.log("Form Submitted")
  }

  return (
    <>
      {/* login form start */}
      <div className="row my-5">
        <div className="col-sm-5 mx-auto border border-2 border-primary rounded-3 p-4 py-5 mt-5" id="login-form">

          <div className="row text-center">
            <div className="col-sm-4 mx-auto">
              <img src={logo1} alt="logo" className="img-fluid rounded-3 h-100 w-100" />
            </div>

            <i className="fs-6 pb-4 fw-bold">admin panel</i>

            <h5 className="fw-semibold">Welcome to Admin Panel! 👋</h5>
            <p style={{ fontSize: "13px" }}>Please sign-in to your account !</p>
          </div>

          <div className="row">
            <div className="col-sm-12">

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="exampleInputEmail1" className="form-label">EMAIL</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    id="exampleInputEmail1" 
                    placeholder="Enter your email"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="exampleInputPassword1" className="form-label">PASSWORD</label>
                  <input 
                    type="password" 
                    className="form-control" 
                    id="exampleInputPassword1" 
                    placeholder="*********" 
                  />
                </div>

                <button type="submit" className="btn btn-custom text-light btn-primary float-end me-5 px-4">
                  Submit
                </button>

                <div className="row">
                  <div className="col-sm-12 mt-2 text-center">
                    <a href="/home" className="text-primary text-decoration-none">Back to home</a>
                  </div>
                </div>

              </form>

            </div>
          </div>
        </div>
      </div>
      {/* login form end */}
    </>
  )
}
