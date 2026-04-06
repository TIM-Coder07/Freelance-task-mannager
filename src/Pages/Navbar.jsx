import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const navLinks = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <details>
          <summary>Services</summary>
          <ul className="p-2 bg-base-100 w-40 z-10">
            <li>
              <NavLink to="/web-design">Web Design</NavLink>
            </li>
            <li>
              <NavLink to="/development">Development</NavLink>
            </li>
          </ul>
        </details>
      </li>
      <li>
        <NavLink to="/about">About</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      {/* Left Side */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            {navLinks}
          </ul>
        </div>

        <NavLink to="/" className="btn btn-ghost text-xl">
          daisyUI
        </NavLink>
      </div>

      {/* Center Nav */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{navLinks}</ul>
      </div>

      {/* Right Side */}
      <div className="navbar-end gap-2">
        <NavLink to="/auth/loginPage" className="btn btn-outline btn-sm md:btn-md">
          Log In
        </NavLink>

        <NavLink to="/signup" className="btn btn-sm md:btn-md">
          Sign Up
        </NavLink>

        <NavLink
          to="/post-project"
          className="btn btn-secondary btn-sm md:btn-md hidden md:flex"
        >
          Post Projects
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
