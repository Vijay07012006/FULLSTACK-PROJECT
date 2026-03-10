import React from "react";

const AboutSection = () => {
  return (
    <div className="row my-3 bg-light">
      <div className="col-sm-8 mx-auto heading text-center pb-2">
        <h4 className="text-center">
          <b className="text-maroon"> WELCOME </b>
          <b>TO BADRI NARAYAN MUKTESHWAR COLLEGE</b>
        </h4>
        <p className="head"></p>
      </div>

      <div className="col-sm-8 mx-auto">
        <div className="row">
          <div className="col-sm-8">
            <p className="about-text">
              <b>Badri Narayan Mukteshwar College, Barhiya</b> is the oldest
              institute of higher learning in the Lakhisarai district. Late Badri
              Narayan Mukteshwar had a dream to open a higher learning institute
              for the students of rural area. B.N.M College, Barhiya believes in
              providing quality education and information about courses to students
              &amp; their parents to match their needs in collaboration of Search
              Education Portal.
            </p>
            <p className="about-text">
              The College ensures publicity and transparency in the admission
              process. It is very particular to cater to the needs of differently
              abled students. The college is primitive to gender sensitivity,
              inclusive education and environment friendly ethos among students.
              The Purpose of the B.N.M.College, Barhiya is to stimulate and
              coordinate the institutional resources of the College and to
              challenge faculties and students.
            </p>
          </div>
          <div className="col-sm-4">
            <img
              src="/images/college1.png"
              alt="college"
              className="img-fluid"
              style={{ height: "100%" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
