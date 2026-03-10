import React from "react";

const HeaderSection = () => {
  return (
    <>
      <div className="row mt-3">
        <div className="col-sm-3 text-end">
          <img src="/images/logo1.png" alt="logo" className="img-fluid" />
        </div>
        <div className="col-sm-4">
          <h4 className="text-maroon">
            Badri Narayan Mukteshwar College, Barhiya
          </h4>
          <h4 className="text-maroon">बद्री नारायण मुक्तेश्वर कॉलेज, बड़हिया</h4>
          <h6>(A Constituent Unit of Munger University, Munger)</h6>
        </div>
        <div className="col-sm-5 text-center">
          <a href="college Automation.html" className="btn mt-4 btn-maroon">
            <i className="fa fa-solid fa-gear"></i>
            {" "}
            College Automation System
          </a>
        </div>
      </div>
      <div className="row"></div>
    </>
  );
};

export default HeaderSection;
