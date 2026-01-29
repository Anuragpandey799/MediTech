import React from "react";
import { assets } from "../assets/assets_frontend/assets";
import { FaArrowCircleRight } from "react-icons/fa";



const Header = () => {
  return (
    <div className="flex bg-amber-200 p-5 ">
      {/* left side  */}
      <div className="items-center flex flex-col justify-center">
        <p>
          Book appointment <br /> with trusted doctors
        </p>
        <div className="flex justify-center flex-col items-center text-left">
          <img src={assets.group_profiles} alt="" />
          <p>
            simply browse through out extension list of trusted doctors, <br />
            schedule appointments
          </p>
        </div>
        <a href="">
          book appointments <FaArrowCircleRight/>
        </a>
      </div>

      {/* right side */}
      <div>
        <img src={assets.header_img} alt="" />
      </div>
    </div>
  );
};

export default Header;
