// src/components/StudentInfoSystem.jsx
import React from "react";

const StudentInfoSystem = () => {
  return (
    <div className="row backg1 p-5">
      <div className="col-sm-12 mx-auto text-center pb-3 py-3">
        <h4 className="text-center">
          <b className="text-ligh">STUDENT INFORMATION SYSTEM</b>
        </h4>
        <p className="head pt-2"></p>
        <i>
          This section will deal with all the information pertaining to a student
          such as personal, academic as well as digital documents and student
          report.
        </i>
        <div className="linkin bg-maroon mx-auto mt-3 text-center pt-1 rounded-pill mb-3">
          <a href="sign_in.html" className="text-decoration-none text-light">
            SIGN-IN
          </a>
        </div>
      </div>
    </div>
  );
};

export default StudentInfoSystem;
