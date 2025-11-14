import React from "react";
import IndiaGlobe from "./IndiaGlobe";
import Navbar from "./Navbar";
import "./App.css";
export default function App() {
  return (
    <div style={{ background: "#020d1a", minHeight: "100vh" ,  padding: 0 }}>
    <div style={{ background: "#020d1a", minHeight: "100vh" ,minWidth: "100vw", padding: 10 }}>
      <Navbar/>
      
      <IndiaGlobe topoUrl="../public/india_states.json" />

    </div></div>
  );
}
