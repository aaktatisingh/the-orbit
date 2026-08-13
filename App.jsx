import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Missions from './components/Missions.jsx'
import SatelliteSection from './components/SatelliteSection.jsx'
import Timeline from './components/Timeline.jsx'
import MissionControl from './components/MissionControl.jsx'
import Future2047 from './components/Future2047.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [controlOpen, setControlOpen] = useState(false)

  return (
    <div className="min-h-screen bg-space-950 text-white">
      <Navbar onOpenControl={() => setControlOpen(true)} />
      <main>
        <Hero onOpenControl={() => setControlOpen(true)} />
        <Missions />
        <SatelliteSection />
        <Timeline />
        <Future2047 />
        <FinalCTA />
      </main>
      <Footer />
      <MissionControl open={controlOpen} onClose={() => setControlOpen(false)} />
    </div>
  )
}
