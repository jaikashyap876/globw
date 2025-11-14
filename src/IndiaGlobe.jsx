import { useEffect, useState } from "react";
import Globe from "react-globe.gl";

export default function IndiaGlobe() {
  const [indiaData, setIndiaData] = useState([]);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/johan/world.geo.json/master/countries/IND.geo.json")
      .then(res => res.json())
      .then(data => {
        setIndiaData(data.features); // VERY IMPORTANT
      });
  }, []);

  return (
    <Globe
      polygonsData={indiaData}
      polygonAltitude={0.04}
      polygonCapColor={() => "rgba(0, 150, 255, 0.6)"}
      polygonSideColor={() => "rgba(0, 100, 255, 0.3)"}
      polygonStrokeColor={() => "black"}
    />
  );
}
