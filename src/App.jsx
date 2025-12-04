import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import Agences from "./pages/Agences"


function App() {

  return (
   <div className="text-6xl">
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/project" element={<Projects />}/>
      <Route path="/agence" element={<Agences />}/>
    </Routes>
   </div>
  )
}

export default App
