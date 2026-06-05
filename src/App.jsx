import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import SignUp from './pages/SignUp'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<SignUp/>} />
        <Route path="/signin" element={<div style={{color:'white'}}>Sign in page coming soon</div>} />
        <Route path="/app" element={<div style={{color:'white'}}>Watchlist coming soon</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App