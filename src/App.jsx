import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Tool from './pages/Tool'
import Success from './pages/Success'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/tool" element={<Tool />} />
      <Route path="/success" element={<Success />} />
    </Routes>
  )
}
