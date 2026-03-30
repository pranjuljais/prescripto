import { useState, useEffect, useContext } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const { token, setToken,userData } = useContext(AppContext);
  const [profile, setProfile] = useState(false);

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
    
  };

  useEffect(() => {
    const closeDropdown = () => setProfile(false);
    window.addEventListener("click", closeDropdown);

    return () => window.removeEventListener("click", closeDropdown);
  }, []);
  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400">
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt=""
        className="w-44 cursor-pointer"
      />
      <ul className="hidden md:flex items-start gap-5 font-medium">
        <NavLink to="/">
          <li className="py-1">Home</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden " />
        </NavLink>
        <NavLink to="/doctors">
          <li className="py-1">Doctors</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden " />
        </NavLink>
        <NavLink to="about">
          <li className="py-1">About</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden  " />
        </NavLink>
        <NavLink to="contact">
          <li className="py-1">Contact</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden " />
        </NavLink>
      </ul>
      <div className="flex items-center gap-4">
        {token ? (
          <div
            className="relative group flex items-center gap-2 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              if (window.innerWidth < 768) {
                setProfile((prev) => !prev);
              }
            }}
          >
            <img
              onClick={() => setProfile(true)}
              src={userData.image}
              alt=""
              className="w-8 rounded-full"
            />
            <img src={assets.dropdown_icon} alt="" className="w-2.5 " />
            <div
              className={`
    absolute top-full right-0 
    z-20 min-w-48 bg-stone-100 rounded shadow-md
    text-base font-medium text-gray-600
    p-4 flex flex-col gap-4
    
    ${profile ? "flex" : "hidden"}
    md:hidden
    md:group-hover:flex
  `}
            >
              <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                <p
                  className="hover:text-black cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/myprofile");
                    setProfile(false);
                  }}
                >
                  My Profile
                </p>
                <p
                  className="hover:text-black cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("my-appointments");
                    setProfile(false);
                  }}
                >
                  My Appointment
                </p>
                <p
                  className="hover:text-black cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    logout();
                    setProfile(false);
                  }}
                >
                  Logout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block "
          >
            Create Account
          </button>
        )}
        <img
          className="w-6 md:hidden"
          src={assets.menu_icon}
          alt=""
          onClick={() => setShowMenu(true)}
        />
        {/*---Mobile view */}
        <div
          className={`${showMenu ? "fixed w-full" : "h-0 w-0"} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}
        >
          <div className="flex items-center justify-between px-5 py-6">
            <img className="w-36" src={assets.logo} alt="" />
            <img
              className="w-7"
              src={assets.cross_icon}
              onClick={() => setShowMenu(false)}
              alt=""
            />
          </div>
          <ul className="flex flex-col gap-2 items-center font-medium mt-5 px-5 text-lg">
            <NavLink onClick={() => setShowMenu(false)} to="/">
              <p className="px-4 py-2 rounded inline-block">Home</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/doctors">
              <p className="px-4 py-2 rounded inline-block">All Doctors</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/about">
              <p className="px-4 py-2 rounded inline-block">About</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/contact">
              <p className="px-4 py-2 rounded inline-block">Contact</p>
            </NavLink>
          </ul>
        </div>
      </div>
    </div>
  );
};
