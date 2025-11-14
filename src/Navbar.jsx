import { useState } from "react";
import img from "../public/image-removebg-preview.png"
export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <div className="nav-logo"><img style={{width:"100px", borderRadius:"50%"}} src={img} alt="Logo" /></div>

        {/* Desktop Menu */}
        <ul className={`nav-links ${open ? "nav-active" : ""}`}>
          <li><a href="#">Home</a></li>
          <li><a href="#">Dashboard</a></li>
        </ul>

        {/* Hamburger */}
        <div className="nav-toggle" onClick={() => setOpen(!open)}>
          <div className={open ? "bar rotate1" : "bar"}></div>
          <div className={open ? "bar hide" : "bar"}></div>
          <div className={open ? "bar rotate2" : "bar"}></div>
        </div>
      </div>
    </nav>
  );
}
