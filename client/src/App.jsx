import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import LandingPage from "./components/LandingPage"
import PersonaChatbot from "./components/PersonaChatbot"
import "./App.css"

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-zinc-950">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/chat" element={<PersonaChatbot />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
