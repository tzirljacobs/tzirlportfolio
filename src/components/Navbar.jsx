import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return <nav className="mast frame" aria-label="Main">
    <Link className="signature" to="/">Tzirl Jacobs</Link>
    <NavLink to="/projects">Work</NavLink>
    <NavLink to="/about">About</NavLink>
    <NavLink to="/contact">Contact</NavLink>
  </nav>;
}
