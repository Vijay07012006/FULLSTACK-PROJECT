// src/components/PrincipalMessage.jsx
import React from "react";
import principalImg from "../assets/images/principal.png";


const PrincipalMessage = () => {
    return (
        <div className="row">
            <div className="col-sm-12 mx-auto heading text-center pb-5 py-3 bg-light">
                <h4 className="text-center">
                    <b className="text-maroon">PRINCIPAL'S </b>
                    <b>MESSAGE</b>
                </h4>
                <p className="head pt-2"></p>
            </div>
            <div className="col-sm-12 backg">
                <div className="row">
                    <div className="col-sm-3 py-4">
                        <img
                            src={principalImg}
                            alt="Principal"
                            className="img-fluid"
                        />

                    </div>
                    <div className="col-sm-9 py-4">
                        <p className="text-white">
                            It’s a pleasure to be a professor in charge and Principal of an
                            educational institute of a ver remote sensitive area{" "}
                            <b>BADRI NARAYAN MUKTESHWAR COLLEGE BARHIYA.</b> A dream come true
                            of the visionary Late Badri Narayan to enhance the quality of
                            higher education of the rural society, particularly of the
                            traditional girls/women of this remote area. One of the oldest
                            higher educational institutions of old Munger District.
                        </p>
                        <p className="text-white">
                            Any young person taking admission in this premier institution must
                            not only have the required marks, but must aim at excellence in
                            whatever he or she attempts, all the time keeping in mind and in
                            practice, a disciplined and a diligent attitude. I welcome the
                            prospective students of B.N.M College to its campus, to benefit
                            from its rich academic tradition so that they may step out into
                            the world as worthy citizens of our country.
                        </p>
                        <h5 className="text-white">Dr. Ashutosh Kumar</h5>
                        <p className="text-white">Principal, BNM College</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrincipalMessage;
