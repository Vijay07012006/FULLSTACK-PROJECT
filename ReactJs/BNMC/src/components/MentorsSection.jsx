// src/components/MentorsSection.jsx
import React from "react";
import mentor1 from "../assets/images/4.jpeg";
import mentor2 from "../assets/images/nitish.jpg";
import mentor3 from "../assets/images/mungervc.jpg";
import mentor4 from "../assets/images/principal.png";

const MentorsSection = () => {
  // yaha ek array bana liya hai jo imported images use karega
  const mentors = [
    {
      img: mentor1,
      name: "Shri Arif Mohammed Khan",
      desc: "Hon'ble Governor\nBihar",
    },
    {
      img: mentor2,
      name: "Shri Nitish Kumar",
      desc: "Hon'ble Chief Minister\nBihar",
    },
    {
      img: mentor3,
      name: "Prof. (Dr.) Sanjoy Kumar",
      desc: "Hon'ble Vice Chancellor\nMunger University",
    },
    {
      img: mentor4,
      name: "Dr. Ashutosh Kumar",
      desc: "Principal\nBNM College",
    },
  ];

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
            {mentors.map((mentor, index) => (
              <div className="col-sm-3 mx-auto py-3" key={index}>
                <div className="card mentor-card ">
                  <div className="card-body text-center">
                    <img
                      src={mentor.img}
                      className="img-fluid"
                      alt={mentor.name}
                    />
                    <p className="card-text text-maroon fw-semibold pt-3">
                      {mentor.name}
                    </p>
                    <p className="card-text " style={{fontSize:"13px"}}>
                      {mentor.desc.split("\n").map((line, i) => (
                        <span key={i}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorsSection;
