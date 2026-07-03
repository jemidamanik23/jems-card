import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages'
import Vocab from './pages/Vocab'
import Idioms from './pages/Idioms'
import Speaking from './pages/Speaking'
import Writing from './pages/Writing'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="vocab" element={<Vocab />} />
          <Route path="idioms" element={<Idioms />} />
          <Route path="speaking" element={<Speaking />} />
          <Route path="writing" element={<Writing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
