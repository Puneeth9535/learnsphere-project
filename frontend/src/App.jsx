import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LearnSphere from './pages/LearnSphere'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<LearnSphere />} />
      </Routes>
    </BrowserRouter>
  )
}