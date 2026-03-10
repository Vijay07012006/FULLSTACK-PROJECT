import React from "react";

const MentorsSection = () => {
  return (
    <div className="row mt-3 bg-light">
      <div className="col-sm-8 mx-auto heading text-center pb-2">
        <h4 className="text-center">
          <b className="text-maroon">OUR </b>
          <b>MENTORS</b>
        </h4>
        <p className="head"></p>
      </div>
      <div className="row">
        <div className="col-sm-8 mx-auto">
          <div className="row">
            <div className="col-sm-3 mx-auto py-3">
              <div className="card mentor-card pt-4">
                <div className="card-body text-center">
                  <img src="/images/4.jpeg" className="img-fluid" alt="mentor1" />
                  <p className="card-text text-maroon fw-semibold pt-3">
                    Shri Arif Mohammed Khan
                  </p>
                  <p className="card-text">
                    Hon&apos;ble Governor
                    <br />
                    Bihar
                  </p>
                </div>
              </div>
            </div>

            <div className="col-sm-3 mx-auto py-3">
              <div className="card mentor-card pt-4">
                <div className="card-body text-center">
                  <img src="/images/nitish.jpg" className="img-fluid" alt="mentor2" />
                  <p className="card-text text-maroon fw-semibold pt-3">
                    Shri Nitish Kumar
                  </p>
                  <p className="card-text">
                    Hon&apos;ble Chief Minister
                    <br />
                    Bihar
                  </p>
                </div>
              </div>
            </div>

            <div className="col-sm-3 mx-auto py-3">
              <div className="card mentor-card pt-4">
                <div className="card-body text-center">
                  <img
                    src="/images/mungervc.jpg"
                    className="img-fluid"
                    alt="mentor3"
                  />
                  <p className="card-text text-maroon fw-semibold pt-3">
                    Prof. (Dr.) Sanjoy Kumar
                  </p>
                  <p className="card-text">
                    Hon&apos;ble Vice Chancellor
                    <br />
                    Munger University
                  </p>
                </div>
              </div>
            </div>

            <div className="col-sm-3 mx-auto py-3">
              <div className="card mentor-card pt-4">
                <div className="card-body text-center">
                  <img
                    src="/images/principal.png"
                    className="img-fluid"
                    alt="mentor4"
                  />
                  <p className="card-text text-maroon fw-semibold pt-3">
                    Dr. Ashutosh Kumar
                  </p>
                  <p className="card-text">
                    Principal
                    <br />
                    BNM College
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>  
    </div>
  );
};

export default MentorsSection;
