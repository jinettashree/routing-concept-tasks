import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Projects from './website/projects';
import Home from './website/home';
import Articles from './website/articles';
import Contacts from './website/contacts';
function App() {

  return (
    <>
    <Router>
       <Routes>
         <Route path="/" element={<Home />} /> 
         <Route path="/home" element={<Home />} />
         <Route path="/projects" element={<Projects />} />
         <Route path="/articles" element={<Articles />} />
         <Route path="/contacts" element={<Contacts />} />
       </Routes>
     </Router>
    </>
  )
}

export default App
