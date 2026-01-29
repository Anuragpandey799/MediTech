import React, { useState } from "react";
import { assets } from "../assets/assets_frontend/assets";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);
  const [token, setToken] = useState(true);

  return (
    <div className="flex items-center justify-between text-sm p-4 border-b border-b-gray-400 ">
      <img src={assets.logo} alt="logo" className="w-40 cursor-pointer" />
      <ul className="flex gap-10">
        <NavLink to="/">
          <li>Home</li>
          <hr className="hidden h-1.5 " />
        </NavLink>
        <NavLink to="/doctor">
          <li>All Doctors</li>
          <hr className="hidden h-1.5 " />
        </NavLink>
        <NavLink to="/about">
          <li>About</li>
          <hr className="hidden h-1.5 " />
        </NavLink>
        <NavLink to="/contact">
          <li>Contact</li>
          <hr className="hidden h-1.5 " />
        </NavLink>
      </ul>
      <div>
        {token ? (
          <div className="flex gap-2 group relative cursor-pointer">
            <img className="w-10 rounded-full" src={assets.profile_pic} alt="profile" />
            <img src={assets.dropdown_icon} alt="" />
            <div className="absolute hidden group-hover:block z-10 top-0 right-0 text-base">
                <div className="border-2 py-5 px-2 rounded-2xl">
                    <p onClick={()=>{navigate('/my-profile')}}>My Profile</p>
                    <p onClick={()=>{navigate('/my-appointments')}}>My Appointments</p>
                    <p onClick={()=>{setToken(false)}}>Logout</p>
                </div>
            </div>
          </div>
        ) : (
          <button
            className=""
            onClick={() => {
              navigate("/login");
            }}
          >
            Create Account
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
