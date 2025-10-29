import React from "react";
import { Notebook } from "lucide-react";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <div className="w-full h-[45px] flex justify-center items-center gap-x-50 p-4 bg-[#011630dc]">
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-cyan-400 font-semibold text-xl"
            : "text-white font-medium text-xl"
        }
      >
        Home
      </NavLink>
      <Notebook size={30} className="text-white" />

      <NavLink
        to="/pastes"
        className={({ isActive }) =>
          isActive
            ? "text-cyan-400 font-semibold text-xl"
            : "text-white font-medium text-xl"
        }
      >
        Pastes
      </NavLink>
    </div>
  );
};
export default Navbar;
