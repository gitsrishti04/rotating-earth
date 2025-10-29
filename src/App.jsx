import { useState, useEffect } from 'react'
import { Button } from "./components/ui/button"
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { gData } from './lib/utils'
import Globe from 'react-globe.gl';
function App() {
    const [count, setCount] = useState(0)
    const World = () => {
    const [countries, setCountries] = useState({ features: []});

    useEffect(() => {
      // load data
      fetch('https://cdn.jsdelivr.net/npm/three-globe@2.44.1/example/country-polygons/ne_110m_admin_0_countries.geojson').then(res => res.json()).then(setCountries);
    }, []);
    
    const [hoveredPolygon, setHoveredPolygon] = useState(null);
    console.log(countries)
    return <Globe
      globeImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/earth-day.jpg"

      showGlobe={false}
      showAtmosphere={false}
      hexPolygonsData={countries.features}
      hexPolygonResolution={3}
      hexPolygonDotResolution={6}
      hexPolygonMargin={0.2}
      // hexPolygonUseDots={true}
      hexAltitude={0}
      hexPolygonColor={({ properties: d }) =>
              hoveredPolygon === d
                ? "#ff4040"
                : "#00bcd4"
            }
      hexPolygonLabel={({ properties: d }) => <div>
        <div><b>{d.ADMIN}</b></div>
      </div>}
      onHexPolygonHover={(polygon) => setHoveredPolygon(polygon?.properties || null)}
    />;
  };


  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <World/>
    </div>
  )
}

export default App
