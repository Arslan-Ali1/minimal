import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './assets/commponents/Navbar'
import Hero from './assets/commponents/Hero'
import Hero1 from './assets/commponents/Hero1'
import LandingPage from './assets/commponents/LandingPage'
import Footer from './assets/commponents/Footer'
import "./global.css"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Hero/>
    <Hero1/>
    <LandingPage/>
    <Footer/>
</>
  )
}
export default App;
